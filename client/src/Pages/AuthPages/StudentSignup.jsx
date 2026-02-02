import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../Components/Navbar'
import Footer from '@/Components/Footer'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'

const StudentSignup = () => {
    const [image, setimage] = useState(null)
    const schema = z.object({
      firstName:z.string().nonempty("FirstName is required").min(3,"FirstName must be at least 3 characters "),
         lastName:z.string().nonempty("lastName is required").min(3,"LastName must be at least 3 characters "),
         email:z.string().nonempty("Email is required").email("Invalid email"),
         password:z.string().nonempty("Password is required").min(8,"Passowrd must be at least 8 characters"),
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
     const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(schema)})
    const SubmitData  = async(data)=>{
    const formData = new FormData()
    formData.append("firstName",data.firstName)
    formData.append("lastName",data.lastName)
    formData.append("email",data.email)
    formData.append("password",data.password)
    formData.append("avatar",data.avatar[0])
       try {
         const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/student/register`,formData,{withCredentials:true})
     if(response.status===200){
        navigate("/student-login")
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
<div className='w-1/2 h-full flex '>
<img src="/images/registerimage.jpg" alt="" className='w-full h-full mt-20' />
</div>
<div  className='loginformdiv w-1/2 h-full  p-15   flex flex-col justify-center items-center'>
<form  onSubmit={handleSubmit(SubmitData)} className=' w-full h-full    p-10'>
    <h1 className='text-4xl font-medium w-80'>Create Your Learning Account</h1>
<div className='flex   gap-4'>
    <div className='mt-2'>
    <label className='text-xl font-semibold ' >FirstName</label>
    {errors.firstName && <p className='-mb-4 text-xs text-red-500 font-medium'>{errors.firstName.message}</p>}

<br></br>
<input {...register("firstName")} type="text" className='outline  p-1 rounded-md mt0 w-full' placeholder='Enter your email'  />
    
    </div>
    <div className='mt-2'>
    <label className='text-xl font-semibold ' >LastName</label>
    {errors.lastName && <p className='-mb-4 text-xs text-red-500 font-medium'>{errors.lastName.message}</p>}

<br></br>
<input {...register("lastName")} type="text" className='outline  p-1 rounded-md  w-full' placeholder='Enter your email'  />

    </div>
{/* firstName lastName div */}
</div>  
 
    <div className=''>
    <label className='text-xl font-semibold' >Email</label>
    {errors.email && <p className='-mb-4 text-xs text-red-500 font-medium'>{errors.email.message}</p>}

<br></br>
<input {...register("email")} type="email" className='outline  p-1 rounded-md   w-full' placeholder='Enter your email'  />
    </div>
     <div className=''>
    <label className='text-xl font-semibold' >Password</label>
    {errors.password && <p className='-mb-4 text-xs text-red-500 font-medium'>{errors.password.message}</p>}

<br></br>
<input {...register("password")} type="password" className='outline  p-1 rounded-md mt-2  w-full' placeholder='Enter your password'  />
    </div>
     <div className='mt-2'>
    <label className='text-xl font-semibold' >Avatar</label>
    {errors.avatar && <p className='-mb-4 text-xs text-red-500 font-medium'>{errors.avatar.message}</p>}

<br></br>
<input  {...register("avatar")}  onChange={(e)=>setimage(e.target.files[0])} type="file" className='outline  p-1 rounded-md mt-2  w-full' placeholder='Enter your email'  />
     {image&& <div className='w-40 border h-40  rounded-full  flex justify-center items-center mt-3 overflow-hidden'>
    <img src={URL.createObjectURL(image)} alt="" className='w-full h-full ' />
   </div> }    

    </div>
    <button disabled={isSubmitting} type='submit' className='p-2 w-full bg-orange-400 mt-2 rounded-md'>{isSubmitting?"Submitting...":"SignUp"}</button>
    <div className=' mt-2 flex gap-1 items-center text-base'>
        <p>Already have an account?</p>
    <Link to={"/student-login"} className='text-base cursor-pointer text-orange-400 font-medium underline'>LogIn</Link>
    </div>
    </form>
</div>

</div>

    </div>
    <Footer/>
    </>
  )
}

export default StudentSignup