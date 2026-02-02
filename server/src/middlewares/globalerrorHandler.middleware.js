import { ApiError } from "../utils/ApiError.js"

const globalerrorHandler = (err,req,res,next)=>{
    //find the instance of occures error in the Api Error class 
    //if yes then return the err status code , message, data all the fields in the ApiError class
    //else return your custome error message
    if(err instanceof ApiError){
        return res.status(err.statusCode)
        .json({
success:err.success,
message:err.message,
errors:err.errors,
data:err.data
        })
    }

    return res.status(400).
    json({
        success:false,
        message: err.message ||"Something Went Worng",
        errors: [],
        data : null
    })
}
export default globalerrorHandler