import mongoose, {Schema} from 'mongoose'
const SubjectSchema  = new Schema({
    subjectTitle:{
        type:String,
        required:true,
    },
    courseId:{
type:Schema.Types.ObjectId,
ref:"Course"
    },
    // chapters:[{
    //     type:Schema.Types.ObjectId,
    //     ref:"Chapter"
    // }],
    description:{ 
        type:String,
        required:true,
    },
   
},{timestamps:true})
const Subject = mongoose.model('Subject',SubjectSchema)
export {Subject}