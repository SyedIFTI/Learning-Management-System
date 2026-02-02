import { asyncHandler } from "../../utils/asyncHandler.js";
import { ApiError } from "../../utils/ApiError.js";
import { Student} from "../../models/student.model.js";
import { UploadFile } from "../../utils/Cloudinary.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { options } from "../../constants.js";
import { Course } from "../../models/course.model.js";
import { Teacher } from "../../models/teacher.model.js";
import mongoose from "mongoose";
import stripe from '../../config/stripe.js'
const generateAccessRefreshtoken = async(userID)=>{
  const student= await Student.findById(userID)
const accessToken = student.generateaccesstoken()
const refreshToken = student.generaterefresehtoken()
student.refreshToken = refreshToken
await student.save({validateBeforeSave:false})
return {accessToken,refreshToken}
}
const studentRegister = asyncHandler(async (req, res) => {
  //todo
  // firstname , lastname , email , password , avatar -> req.body
  //validate
  // check if the user is already exists
  // get avatar  req.file
  // check if it is not empty
  // send to cloduinary and check if it is send successfuly
  //create student
  // get the register user without password and referesh token

  // return response
  const { firstName, lastName, email, password } = req.body;
  if (
    [firstName, lastName, email, password].some((filed) => filed?.trim() === "")
  )
    throw new ApiError(400, "All fields are required");
console.log(req.body.firstName)
const isStudentExists = await Student.findOne({email});
if (isStudentExists) throw new ApiError(405, "Account is already created");
console.log(isStudentExists||"no user found")
const avatar = req.file?.path
if (!avatar) throw new ApiError(404, "Avatar is required!!");
const sendTocloudinary = await UploadFile(avatar);
if (!sendTocloudinary) throw new ApiError(400, "Avatar not found");

const createUser = await Student.create({
  firstName,
  lastName,
  email,
  password,
  avatar: sendTocloudinary.url,
});
const RegisterdUser = await Student.findById(createUser._id).select(
    "-password -refreshToken");
if (!RegisterdUser)
  throw new ApiError(400, "Registerd user not found")

return res
  .status(200)
  .json(new ApiResponse({ RegisterdUser },200, "Login Successfuly"));
});
const studentLogin  = asyncHandler(async(req,res)=>{
  
//get email and password from user
// check if the email is avalailabe 
//check password
//generateToken
//return respose
const{email,password}=req.body

if(!email)throw new ApiError(400,"Email is required!")
const findStudent = await Student.findOne({email})
if(!findStudent) throw new ApiError(400,"Email not found")
const isPassword = await findStudent.isPasswordCompared(password)
if(!isPassword) throw new ApiError(400,"Invalid creditentials")
  const {accessToken, refreshToken} = await generateAccessRefreshtoken(findStudent._id)
if(!(accessToken,refreshToken)) throw new ApiError(400,"AccessToken and RefreshToken is required!!")
 const LoggedInStudnet = await Student.findById(findStudent._id).select("-password -refreshToken")
if(!LoggedInStudnet) throw new ApiError(400,"LoggedIn user not found")
  return res.status(200)
.cookie("accessToken",accessToken,options)
.cookie("refreshToken",refreshToken,options)
.json(new ApiResponse({student:LoggedInStudnet,accessToken,refreshToken},200,"Student loggedIn successfuly "))

})
const studentlogout  = asyncHandler(async(req,res)=>{
  const {_id} = req.user
  
  const student = await Student.findOneAndUpdate({_id},{$set:{refreshToken:undefined}},{new:true})
if(!student) throw new ApiError(400,"Student not found")

  return res.status(200)
  .clearCookie("accessToken",options)
  .clearCookie("refreshToken",options)
  .json(new ApiResponse({},200,"Logout successfuly"))

})
const currentStudent = asyncHandler(async(req,res)=>{
  console.log("requrest comming on student")
  const student = await Student.findById(req.user._id).select("-password -refreshToken")
  if(!student) throw new ApiError(400,"Student not found")
return res.status(200)
.json(new ApiResponse(student,200))  
})
const makeReview = asyncHandler(async(req,res)=>{
//get the courseId from paramas
//get the review data form the student
//get the logggedIn user from body
//check if the course id is available in the enrolledstudent array
//if not give message you cannot review this course
//check if it is already make a review or not by loking the ref if student if availabe in review
// if yes then throw error
//else create a new one
if(!req.user) throw new ApiError(400,"Studnet not found")
const  {courseId} = req.params
const {rating,comment} =  req.body
const {_id}  =  req.user

const student  = await Student.findById(_id)
const isCourseIdAvailable = student.enrolledCourses.find((courseid)=>courseid._id.toString()===courseId)
if(!isCourseIdAvailable) throw new ApiError(400,"You have to enrolled in this course to review")
  const course  = await Course.findById(courseId)
const alreadyReview = course.reviews.find((review)=>review.student.toString()===student._id.toString())
if(alreadyReview)throw new ApiError (400,"you have already made a feedback")
course.reviews.push({
  student:student._id,
  rating,
  comment
})
await course.save()
return res.status(200)
.json(course,200,"Thank you for your feedback :)")
})  
const courseData = asyncHandler(async(req,res)=>{
 const result = await Course.aggregate([
  // 1. Lookup teacher details
  {
    $lookup: {
      from: "teachers",
      localField: "teacher",
      foreignField: "_id",
      as: "teacher"
    }
  },
  // 2. Unwind teacher array
  {
    $unwind: "$teacher"
  },
  {
$lookup:{
  from :"subjects",
localField:"_id",
foreignField:"courseId",
as:"subjects"
}
  },

  {
    $addFields: {
      firstName: "$teacher.firstName",
      lastName :"$teacher.lastName",

      totalEnrolled: {
        $size: { $ifNull: ["$enrolledStudents", []] }
      },
      avgRating: {
        $avg: "$reviews.rating" // Adjust if your structure is different
      },
      subjectCount :{$size:{$ifNull: ["$subjects", []] }}
    }
  },
  // 4. Final projection
  {
    $project: {
      _id: 1,
      firstName: 1,
      lastName:1,
      courseTitle: 1,
      courseImage: 1,
      price: 1,
      courseCategory: 1,
      totalEnrolled: 1,
      subjectCount:1,
      avgRating: { $ifNull: ["$avgRating", 0] }
    }
  }
]);

  res.status(200).json(new ApiResponse(result,200))
})


const courseDetails = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const result = await Course.aggregate([
    {
      $match: { _id: new mongoose.Types.ObjectId(courseId) }
    },

    // 1. Lookup teacher
    {
      $lookup: {
        from: "teachers",
        localField: "teacher",
        foreignField: "_id",
        as: "teacher"
      }
    },
    { $unwind: "$teacher" },

    // 2. Lookup subjects of course
    {
      $lookup: {
        from: "subjects",
        localField: "_id",
        foreignField: "courseId",
        as: "subjects"
      }
    },

    // 3. Unwind subjects to lookup chapters per subject
    { $unwind: { path: "$subjects", preserveNullAndEmptyArrays: true } },

    // 4. Lookup chapters per subject
    {
      $lookup: {
        from: "chapters",
        localField: "subjects._id",
        foreignField: "subjectId",
        as: "subjects.chapters"
      }
    },

    // 5. Unwind chapters to get lectures
    {
      $unwind: {
        path: "$subjects.chapters",
        preserveNullAndEmptyArrays: true
      }
    },

    // 6. Lookup lectures per chapter
    {
      $lookup: {
        from: "lectures",
        localField: "subjects.chapters._id",
        foreignField: "chapterId",
        as: "subjects.chapters.lectures"
      }
    },

    // 7. Regroup chapters back into subjects
    {
      $group: {
        _id: {
          courseId: "$_id",
          subjectId: "$subjects._id"
        },
        course: { $first: "$$ROOT" },
        subjectId: { $first: "$subjects._id" },
        subjectTitle: { $first: "$subjects.subjectTitle" },
        subjectDesc: { $first: "$subjects.description" },
        chapters: {
          $push: "$subjects.chapters"
        }
      }
    },

    // 8. Regroup subjects back into the course
    {
      $group: {
        _id: "$_id.courseId",
        course: { $first: "$course" },
        subjects: {
          $push: {
            _id: "$subjectId",
            title: "$subjectTitle",
            description: "$subjectDesc",
            chapters: "$chapters"
          }
        }
      }
    },

    // 9. Final projection
    {
      $project: {
        _id: "$course._id",
        courseTitle: "$course.courseTitle",
        courseDescription: "$course.courseDescription",
        price: "$course.price",
        courseImage: "$course.courseImage",
        language: "$course.language",

        enrolledStudent: {
          $size: { $ifNull: ["$course.enrolledStudents", 0] }
        },
        reviewsCount: {
          $size: { $ifNull: ["$course.reviews",0] }
        },
        avgRating: {
          $ifNull: [{ $avg: "$course.reviews.rating" }, 0]
        },

        // teacher info
        firstName: "$course.teacher.firstName",
        lastName: "$course.teacher.lastName",
        avatar: "$course.teacher.avatar",
        description: "$course.teacher.description",
        designation: "$course.teacher.designation",
        students: {
          $size: { $ifNull: ["$course.teacher.students", 0] }
        },
        coursesCreated: {
          $size: { $ifNull: ["$course.teacher.courses", 0] }
        },

        subjects: 1,
        subjectCount: { $size: "$subjects" }
      }
    }
  ]);

  res.status(200).json(new ApiResponse(result[0], 200));
});


const BuyCourse = asyncHandler(async(req,res)=>{
    const {_id} =  req.user
const { courseIds } = req.body; // can be one or multiple
console.log(courseIds)
  const courses = await Course.find({ _id: { $in: courseIds } });

  if (!courses.length) return res.status(400).json({ error: "No valid courses found" });

  const line_items = courses.map(course => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: course.courseTitle,
        description: course.courseDescription,
      },
      unit_amount: course.price * 100,
    },
    quantity: 1,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items,
    success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/cart`,
    metadata: {
      userId: req.user._id.toString(),
      courseIds: courseIds.toString(),
    },})
    console.log(session.url?session.url:"no url ")
  res.json({ url: session.url });
})
const stripeWebhook = async(req,res)=>{
   const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECERET);
  } catch (err) {
    console.log(err.message)
    return res.status(400).json(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata.userId;
    const courseIds = session.metadata.courseIds.split(',');

    await Student.findByIdAndUpdate(userId, {
      $addToSet: { enrolledCourses: { $each: courseIds } },
    });

    await Course.updateMany(
      { _id: { $in: courseIds } },
      { $addToSet: { enrolledStudents: userId } }
    );
  }

  res.json({ received: true });
}
const BuyCoursesDetials = asyncHandler(async(req,res)=>{
  const {_id} = req.user
  const student = await Student.findById(_id)
  .populate({path:'enrolledCourses',select:"-enrolledStudents -price -reviews"})
  // if(!Student) throw new ApiError("Student not found")
    res.status(200).json(new ApiResponse(student.enrolledCourses,200))


})

export {studentRegister,studentLogin,studentlogout,currentStudent,makeReview,courseData,courseDetails,BuyCourse,BuyCoursesDetials,stripeWebhook}