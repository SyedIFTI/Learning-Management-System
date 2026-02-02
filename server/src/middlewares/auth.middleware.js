import { ApiError } from "../utils/ApiError.js"
import jwt from 'jsonwebtoken'
const verifyJWT = (req,_,next)=>{
 try {
       const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")
    //    console.log(token)
       if(!token) throw new ApiError(401,"Unauthorized Access")
       const decoded  =  jwt.verify(token,process.env.ACCESS_TOKEN_SECERET)
//    if(!decoded.isTeacher) throw new ApiError(401,"Unauthorized Access!!")
       req.user  = decoded
   
   next()
 } catch (error) {
    throw new ApiError(400,error?.message||"Something went wrong in verifyJWT")
 }
} 
const teacherActions  = (req,_,next)=>{
    const token  = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","")
    const decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECERET)
    if(decoded.isTeacher){
        req.user = decoded
    }
    else{
        throw new ApiError(401,"These actions are restricted")
    }
    next()
}
export {verifyJWT,teacherActions}