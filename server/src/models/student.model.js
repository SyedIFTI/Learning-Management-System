import mongoose ,{mongo, Schema} from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const StudentSchema = new Schema({
firstName:{
    type:String,
    required:true,
    trim:true,
    // index: true
},
lastName:{
type:String,
required:true,
trim:true
},
googleId:{
    type:String
},

email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true,
},
password:{
    type:String,
    required:true    
},
avatar:{
    type:String,
    required:true
},
enrolledCourses:[
    {
     type:  Schema.Types.ObjectId,
     ref: "Course" 
    }
],
 refreshToken :{
        type:String
    } ,
    isTeacher:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

StudentSchema.pre('save',async function(next){
if(!this.isModified('password')) return next()
  this.password =   await bcrypt.hash(this.password,10)
   next()
})
StudentSchema.methods.isPasswordCompared =async function(password){
return  await bcrypt.compare(password,this.password)
}
StudentSchema.methods.generateaccesstoken  = function(){
   return jwt.sign({_id:this._id, email:this.email,firstName:this.firstName,isTeacher:this.isTeacher},process.env.ACCESS_TOKEN_SECERET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY}) 
}
StudentSchema.methods.generaterefresehtoken  = function(){
   return jwt.sign(
    {_id:this._id}
    ,process.env.REFERESH_TOKEN_SECERET,{
        expiresIn:process.env.REFERESH_TOKEN_EXPIRY
    }) 
}
const Student = mongoose.model('Student',StudentSchema)
export {Student}