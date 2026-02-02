import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../Components/Navbar'
import {useForm} from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import axios from 'axios'
import * as z from "zod"
const TeacherSignup = () => {
    const [image, setimage] = useState(null)
    const navigate  = useNavigate()
const Options = [
  { id: 1, name: "Web Designer" },
  { id: 2, name: "Frontend Developer" },
  { id: 3, name: "Backend Developer" },
  { id: 4, name: "Full Stack Developer" },
  { id: 5, name: "UI/UX Designer" },
  { id: 6, name: "Software Engineer" },
  { id: 7, name: "Mobile App Developer" },
  { id: 8, name: "Data Analyst" },
  { id: 9, name: "Machine Learning Engineer" },
  { id: 10, name: "DevOps Engineer" },
  { id: 11, name: "Project Manager" },
  { id: 12, name: "Content Creator" },
  { id: 13, name: "Digital Marketer" },
  { id: 14, name: "Cybersecurity Specialist" },
  { id: 15, name: "Cloud Architect" },
];
const schema  = z.object({
    firstName:z.string().min(3,"FirstName must be at least 3 characters "),
    lastName:z.string().min(3,"LastName must be at least 3 characters "),
    description:z.string().min(400,"Description must be at least 400 characters"),
    designation:z.string(),
    email:z.string().email("Invalid email"),
    password:z.string().min(8,"Passowrd must be at least 8 characters"),
    avatar:z.any()
.refine((file) => file?.length === 1, "Image is required")
  .refine(
      (file) => file?.[0]?.size <= 2 * 1024 * 1024, // 2MB
      "Image must be less than 2MB"
    )
    .refine(
      (file) => ["image/jpeg", "image/png", "image/jpg"].includes(file?.[0]?.type),
      "Only JPG or PNG files are allowed"
    ),
})//zod validation
const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting},
  } = useForm({
    resolver:zodResolver(schema)
  });
const SubmitData  = async(data)=>{
    const formData = new FormData()
    formData.append("firstName",data.firstName)
    formData.append("lastName",data.lastName)
    formData.append("description",data.description)
    formData.append("designation",data.designation)
    formData.append("email",data.email)
    formData.append("password",data.password)
    formData.append("avatar",data.avatar[0])

       try {
         const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/register`,formData,{withCredentials:true})
     if(response.status===200){
        navigate("/dashboard/teacher/")
     }
       } catch (error) {
        console.log(error.response?.data.message)
       }
    }

  return (
 <>
     <div className='w-full h-full'>
<header>    
    <Navbar/>
</header>
<div className='w-full h-full flex gap-2  '>
<div className='w-1/2 h-full    flex justify-center items-center '>
<img src="/images/loginimage.jpg" alt="" />
</div>
<div  className='loginformdiv w-1/2 h-full  p-15   flex flex-col justify-center items-center'>
<form onSubmit={handleSubmit(SubmitData)} className=' w-full h-full    p-10'>
    <h1 className='text-4xl font-medium w-80'>Create Your Teacher Account</h1>
<div className='flex   gap-4'>
    <div className='mt-2'>
    <label  className='text-xl font-semibold ' >FirstName</label>
<br></br>
<input {...register("firstName",{required:true})} type="text" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your email'  />
    {errors.firstName && <p>{errors.firstName.message}</p>}
    </div>
    <div className='mt-2'>
    <label className='text-xl font-semibold ' >LastName</label>
<br></br>
<input {...register("lastName",{required:true})} type="text" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your email'  />
{errors.lastName && <p>{errors.lastName.message}</p>}
    </div>
{/* firstName lastName div */}
</div>
 <div className='mt-2'>
    <label className='text-xl font-semibold' >Description</label>
<br></br>
<textarea {...register("description",{required:true})}  cols={51} rows={5} className='border rounded-md p-2 text-sm'></textarea>
   {errors.description && <p>{errors.description.message}</p>}
    </div>
  
     <div className='mt-2'>
    <label className='text-xl font-semibold' >Designation</label>
<br></br>
<select {...register("designation",{required:true})} className='border rounded-md p-1 w-full mt-1 overflow-y-scroll'>
{Options.map((value)=>(
    <option id={value.id}>{value.name}</option>
))}
</select>
{errors.designation && <p>{errors.designation.message}</p>}
    </div>
  <div className='flex gap-4 mt-2'>
        <div className=''>
    <label className='text-xl font-semibold' >Email</label>
<br></br>
<input {...register("email",{required:true})} type="email" className='outline  p-1 rounded-md mt-2  w-full' placeholder='Enter your email'  />
   {errors.email && <p>{errors.email.message}</p>}
    </div>
     <div className=''>
    <label className='text-xl font-semibold' >Password</label>
<br></br>
<input {...register("password",{required:true})} type="password" className='outline  p-1 rounded-md mt-2  w-full' placeholder='Enter your password'  />
    {errors.password && <p>{errors.password.message}</p>}
    </div>
  </div>
     <div className='mt-2'>
    <label className='text-xl font-semibold' >Avatar</label>
<br></br>
<input {...register("avatar",{required:true})}   onChange={(e)=>setimage(e.target.files[0])} type="file" className='outline  p-1 rounded-md mt-2  w-full' placeholder='Enter your email'  />
     {errors.avatar && <p>{errors.avatar.message}</p>}
     {image&& <div className='w-40 border h-40  rounded-full  flex justify-center items-center mt-3 overflow-hidden'>
    <img src={URL.createObjectURL(image)} alt="" className='w-full h-full object-center' />
   </div> }    

    </div>
   {console.log(isSubmitting)}
    <button  type='submit' className='p-2 w-full bg-orange-400 mt-2 rounded-md'>{isSubmitting?"Submitting..":"Sign Up"}</button>
   
    </form>
     <div className='flex gap-1 items-center text-base'>
        <p>Already have an account?</p>
    <Link to={"/instructor-login"} className='text-base cursor-pointer text-orange-400 font-medium underline'>LogIn</Link>
    </div>
</div>

</div>

    </div>
 
 </>
  )
}

export default TeacherSignup