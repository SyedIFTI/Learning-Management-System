import mongoose, {Schema} from 'mongoose'
const ChapterSchema  = new Schema({
    chapterTitle:{
        type:String,
        required:true,
    },
    subjectId:{
       type:Schema.Types.ObjectId,
       ref:"Subject"
 
    }
    // lectures:[{
    //     type:Schema.Types.ObjectId,
    //     ref:"Lecture"
    // }],
},{timestamps:true})
const Chapter = mongoose.model('chapter',ChapterSchema)
export {Chapter}