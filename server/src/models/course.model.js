import mongoose, {Schema} from 'mongoose'
const CourseSchema  = new Schema({
    courseTitle:{
        type:String,
    required:true,
        trim:true,
        index:true    
    },
    // subjects:[{
    //     type:Schema.Types.ObjectId,
    //     ref:"Subject"
    // }],
    enrolledStudents:[{
        type:Schema.Types.ObjectId,
        ref:"Student"
    }],
    
    teacher:{
        type:Schema.Types.ObjectId,
        ref:"Teacher"
    },
    courseImage:{
        type:String,
        required:true
    },
    language:{
        type:String,
        enum:['English','Urdu','Sindhi'],
        default : "English",
        required:true
    },
    courseCategory:{
        type:String,
    },
    courseDescription:{
        type:String
    },
    reviews:[{
        student:{
       type:Schema.Types.ObjectId,
       ref:"Student"
        },
        rating:{
            type:Number,
        },
        comment:{
            type:String
        },
        createdAt : {
            type:Date
        }
    }],
    avgRating:{
        type:Number
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true})
const Course = mongoose.model('Course',CourseSchema)
export {Course}