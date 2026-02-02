import { v2 as cloudinary } from 'cloudinary';
import {ApiError} from '../utils/ApiError.js'
import fs from 'fs'
  // Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME, 
        api_key: process.env.CLOUD_API_KEY, 
        api_secret: process.env.CLOUD_API_SECERET // Click 'View API Keys' above to copy your API secret
    });
  const UploadFile = async (LocalFilePath)=>{
try {
            if(!LocalFilePath) return null
     const uploadResult = await cloudinary.uploader
           .upload(
               LocalFilePath, {
                   resource_type:"auto"
               }
           )
        //    console.log("File Uploaded on Cloudinary Seccessfuly ",uploadResult.url)
        fs.unlinkSync(LocalFilePath)   
        return uploadResult
    }
catch (error) {

    fs.unlinkSync(LocalFilePath) 
    throw new ApiError(400,error?.message||"Something went wrong in Cloudinary")

}
}
export {UploadFile}

   