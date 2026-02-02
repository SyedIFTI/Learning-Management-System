import { asyncHandler } from "../../utils/asyncHandler.js";
import { Teacher } from "../../models/teacher.model.js";
import { options } from "../../constants.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { UploadFile } from "../../utils/Cloudinary.js";
import { Course } from "../../models/course.model.js";
import { Subject } from "../../models/subject.model.js";
import { Chapter } from "../../models/chapter.model.js";
import { Lecture } from "../../models/lecture.model.js";
import mongoose from "mongoose";
const generateAccessRefreshtoken = async (userID) => {
  const teacher = await Teacher.findById(userID);
  const accessToken = teacher.generateaccesstoken();
  const refreshToken = teacher.generaterefresehtoken();
  teacher.refreshToken = refreshToken;
  await teacher.save({ validateBeforeSave: false });
  return { accessToken, refreshToken };
};

const teacherRegister = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { firstName, lastName, email, password, description, designation } =
    req.body;
  if (
    [firstName, lastName, email, password, description, designation].some(
      (filed) => filed?.trim() === ""
    )
  )
    throw new ApiError(400, "All fields are required");
  console.log(req.body);
  const isTeacherExists = await Teacher.findOne({ email });
  if (isTeacherExists) throw new ApiError(405, "Account is already created");
  // console.log(isTeacherExists||"no teacher found")
  const avatar = req.file?.path;
  if (!avatar) throw new ApiError(404, "Avatar is required!!");
  const sendTocloudinary = await UploadFile(avatar);
  if (!sendTocloudinary) throw new ApiError(400, "Avatar not found");

  const createteacher = await Teacher.create({
    firstName,
    lastName,
    email,
    password,
    description,
    designation,
    avatar: sendTocloudinary.url,
  });
  const Registerdteacher = await Teacher.findById(createteacher._id).select(
    "-password -refreshToken"
  );
  if (!Registerdteacher) throw new ApiError(400, "Registerd teacher not found");

  return res
    .status(200)
    .json(new ApiResponse( Registerdteacher , 200, "Registered  Successfuly"));
});
const teacherLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
console.log(req.body)
  if (!email) throw new ApiError(400, "Email is required!");
  const findTeacher = await Teacher.findOne({ email });
  if (!findTeacher) throw new ApiError(400, "Email not found");
  const isPassword = await findTeacher.isPasswordCompared(password);
  if (!isPassword) throw new ApiError(400, "Invalid creditentials");
  const { accessToken, refreshToken } = await generateAccessRefreshtoken(
    findTeacher._id
  );
  if (!(accessToken, refreshToken))
    throw new ApiError(400, "AccessToken and RefreshToken is required!!");
  const LoggedInTeacher = await Teacher.findById(findTeacher._id).select(
    "-password -refreshToken"
  );
  if (!LoggedInTeacher) throw new ApiError(400, "LoggedIn user not found");
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        { teacher: LoggedInTeacher, accessToken, refreshToken },
        200,
        "teacher loggedIn successfuly "
      )
    );
});
const teacherLogout = asyncHandler(async (req, res) => {
  const { _id } = req.user;

  const teacher = await Teacher.findOneAndUpdate(
    { _id },
    { $set: { refreshToken: undefined } },
    { new: true }
  );
  if (!teacher) throw new ApiError(400, "teacher not found");

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse({}, 200, "Logout successfuly"));
});
const currentTeacher = asyncHandler(async (req, res) => {
  console.log("Request comes")
  const teacher = await Teacher.findById(req.user._id).select(
    "-password -refreshToken"
  );
  if (!teacher) throw new ApiError(400, "Teacher not found");
  return res.status(200).json(new ApiResponse(teacher, 200));
});
const createCourse = asyncHandler(async (req, res) => {
  const { courseTitle, language,  courseCategory , courseDescription, price } = req.body;
  // console.log(req.body)
  const { _id } = req.user;
  if ([courseTitle, language, courseCategory, courseDescription].some((filed) => filed.split === "")) {
    throw new ApiError(400, "All fields are required");
  }
  const localImagePath = req.file?.path;
  if (!localImagePath) throw new ApiError(400, "Path is not found!!");
  const courseImage = await UploadFile(localImagePath);
  if (!courseImage) throw new ApiError(400, "Upload to cloudinary is failed!!");
  const course = await Course.create({
    courseTitle,
    language,
    price,
    courseCategory,
    courseDescription,
    courseImage: courseImage.url,
  });
  // console.log(course)
if(!course) throw new ApiError(400,"Failure in creating course")
  course.teacher=_id
  await course.save();
  const teacher  =  await Teacher.findById(_id)
  teacher.courses.push(course._id)
  await teacher.save()
  return res
    .status(200)
    .json(new ApiResponse(course, 200, "Course is created successfuly"));
});

const createSubject = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { subjectTitle, description } = req.body;
  if ([subjectTitle, description].some((filed) => filed.split === "")) {
    throw new ApiError(400, "All fields are required");
  }
  const subject = await Subject.create({
    subjectTitle,
    description,
  });
 subject.courseId = courseId
 await subject.save()
  // await Course.findByIdAndUpdate(courseId, {
  //   $push: { subjects: (await subject)._id },
  // });

  return res
    .status(200)
    .json(new ApiResponse(subject, 200, "Su  is created created"));
});

const createChapter = asyncHandler(async (req, res) => {
  const { subjectId } = req.params;
  const { chapterTitle } = req.body;
  const chapter = await Chapter.create({
    chapterTitle,
  });
  chapter.subjectId = subjectId
  await chapter.save()
  return res
    .status(200)
    .json(new ApiResponse(chapter, 200, "Chapter is created"));
});
const createLecture = asyncHandler(async (req, res) => {
  console.log(req.body )
  const { chapterId } = req.params;
  console.log(chapterId)
  const { lectureTitle, lectureDescription, videoDuration } =
    req.body;
    if(!req.body) throw new ApiError(400,"no data in body")
  
  //     if ([lectureTitle,  lectureDiscription, ].some((filed) => filed.split === "")) {
  //   throw new ApiError(400, "All fields are required");
  // }
  const lectureVideo  = req.file?.path
  // console.log(lectureVideo)
if(!lectureVideo)  throw new ApiError(404,"Video not found")
  const video = await UploadFile(lectureVideo)
console.log(video)
if(!video) throw new ApiError (400,"Video not found in cloudinary")
  const lecture = await Lecture.create({
    lectureTitle,
    lectureDescription,
    videoDuration,
    lectureVideo:video.url
  });
 lecture.chapterId = chapterId
 await lecture.save()
  return res
    .status(200)
    .json(new ApiResponse(lecture, 200, "Lecture is created"));
});
const getCourse = asyncHandler(async(req,res)=>{
  const {_id} = req.user
  const result  =await  Course.aggregate([
    {$match:{teacher: new mongoose.Types.ObjectId(_id)}},
    {
      $lookup:{
        from :"subjects",
        localField:"_id",
        foreignField:"courseId",
        as:"subjects"
      },
  
    },
    {
      $lookup:{
        from:"chapters",
        localField:"subjects._id",
        foreignField:"subjectId",
        as:"chapters"
      }
    },
    {
      $lookup:{
        from :"lectures",
        localField:"chapters._id",
        foreignField:"chapterId",
        as:"lectures"
      }
    },
   {
    $addFields: {
      subjectCount: { $size: "$subjects" },
      chapterCount: { $size: "$chapters" },
      lectureCount: { $size: "$lectures" }
    }
  },{
          $project: {
            _id: 1,
            courseTitle: 1,
            subjectCount: 1,
            chapterCount: 1,
            lectureCount: 1,
          },
        },
  ])
  res.status(200).json({
        success: true,
        data: result,
      });

})
const getSubjectDetails = asyncHandler(async(req,res)=>{
  const {courseId} = req.params
  // console.log(courseId)
  const result  = await Subject.aggregate([
{
  $match:{courseId:new mongoose.Types.ObjectId(courseId)}
},
    {
  $lookup:{
    from:"chapters",
    localField:"_id",
    foreignField:"subjectId",
    as:"chapters"
  }
}    ,
{
  $addFields:{
    chapterCount:{$size:"$chapters"}
  }
},
{
  $project:{
    _id:1,
    subjectTitle:1,
    chapterCount:1
  }
}
  ])
  res.status(200).json(new ApiResponse(result,200,"Subject details fetch sucessfully"))
})
const getChapterDetails = asyncHandler(async(req,res)=>{
  const {subjectId} = req.params

const result  = await Chapter.aggregate([
  {
    $match:{subjectId : new mongoose.Types.ObjectId(subjectId)}
  },
  {
    $lookup:{
      from:"lectures",
      localField:"_id",
      foreignField:"chapterId",
      as:"lectures"
    }
  },
  {
    $addFields:{
      lectureCount:{$size:"$lectures"}
    }
  },
  {
    $project:{
      _id:1,
      chapterTitle:1,
      lectureCount:1
    }
  }
])
res.status(200).json(new ApiResponse(result,200,"Chapter details fetched successfuly"))

})
const getLectureDetails = asyncHandler(async(req,res)=>{
  const {chapterId} = req.params
  console.log(chapterId)
const findlecture  = await Lecture.find({chapterId:chapterId})
res.status(200).json(new ApiResponse(findlecture,200,"Lecture Fetch Successfuly"))
})
const courseDetail = asyncHandler(async(req,res)=>{{
  const {_id} = req.user
  const course  = await Course.find({teacher:_id})
  console.log(course)
  const result  =await Course.aggregate([
    {$match:{teacher:new mongoose.Types.ObjectId(_id)}},
    {
     $lookup:{
      from :"subjects",
      localField:"_id",
      foreignField:"courseId",
      as:"subjects"
     }
    },
    {
      $addFields:{
        subjectCount:{$size:"$subjects"},
        studentCount:{$size:"$enrolledStudents"},
        avgReviews:{$ifNull:[{ $avg:"$reviews.rating"},0]}
      }
    }
    ,{
      $project:{
        _id:1,
      courseTitle: 1,
      courseImage: 1,
      language: 1,
      courseCategory: 1,
      courseDescription: 1,
      price: 1,
      teacher: 1,
      studentCount: 1,
      subjectCount:1,
      avgReviews:1
      }
    }
  ])
  res.status(200).json(new ApiResponse(result , 200 ))
}})

export {
  teacherRegister,
  teacherLogin,
  currentTeacher,
  teacherLogout,
  createCourse,
  createSubject,
  createChapter,
  createLecture,
  getCourse,
  getSubjectDetails,
  getChapterDetails,
  getLectureDetails,
  courseDetail
};
