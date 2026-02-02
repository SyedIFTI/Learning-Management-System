import mongoose, {Schema} from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const TeacherSchema  = new Schema({
   firstName:{
    type:String,
    required:true,
    index:true,
   },
   lastName:{
    type:String,
    required:true,
    index:true
   },
   email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true
   },
   password:{
    type:String,
    required:true
   },
   description:{
    type:String,
    required:true
   },
   designation:{
type:String,
required:true,
default:'Web Designer'
   },
avatar:{
    type:String,
    required:true
},
courses:[{
    type:Schema.Types.ObjectId,
    ref:"Course"
}],
students:[{
    type:Schema.Types.ObjectId,
    ref:"Student"
}],
refreshToken :{
        type:String
    },
     isTeacher:{
        type:Boolean,
        default:true
    } 
},{timestamps:true})
TeacherSchema.pre('save',async function(next){
if(!this.isModified('password')) return next()
  this.password =   await bcrypt.hash(this.password,10)
   next()
})
TeacherSchema.methods.isPasswordCompared =async function(password){
return  await bcrypt.compare(password,this.password)
}
TeacherSchema.methods.generateaccesstoken  = function(){
   return jwt.sign({_id:this._id, email:this.email,firstName:this.firstName,isTeacher:this.isTeacher},process.env.ACCESS_TOKEN_SECERET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY}) 
}
TeacherSchema.methods.generaterefresehtoken  = function(){
   return jwt.sign(
    {_id:this._id}
    ,process.env.REFERESH_TOKEN_SECERET,{
        expiresIn:process.env.REFERESH_TOKEN_EXPIRY
    }) 
}

const Teacher = mongoose.model('Teacher',TeacherSchema)
export {Teacher}