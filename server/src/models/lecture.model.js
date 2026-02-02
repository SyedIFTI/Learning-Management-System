import mongoose, {Schema} from 'mongoose'
const LectureSchema  = new Schema({
    lectureTitle:{
        type:String,
        required:true,
    },
    chapterId:{
        type:Schema.Types.ObjectId,
        ref:"Chapter"
    },
    
    lectureVideo:{
        type:String,
        required:true,
    },
    isPreview:{
        type:Boolean,
        required:true,
        default:false
    },
    lectureDescription:{
        type:String,
        required:true,
    },
    videoDuration:{
        type:Number
    }
},{timestamps:true})
const Lecture = mongoose.model('Lecture',LectureSchema)
export {Lecture}