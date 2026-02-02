import React from 'react'
import Navbar from '../../Components/Navbar'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { studentAuth } from '@/context/StudentContext'
import { zodResolver } from '@hookform/resolvers/zod'

const StudentLogin = () => {
    const {Studentlogin} = studentAuth()
        const navigate = useNavigate()
      const loginSchema = z.object({
        email: z.string().email("Invalid email").nonempty("Email is required"),
        password: z.string().min(6, "Password must be at least 6 characters"),
      });
      const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
      } = useForm({ resolver: zodResolver(loginSchema) });
    
      const handlestudentLogin = async (data) => {
        try {
         await Studentlogin(data)
            console.log("Login Successfuly");
            navigate("/student/profile");
        } catch (error) {
          console.log(error?.response?.data.message);
        }
      };
  return (
   <>
    <div className='w-full h-full'>
<header>
 <Navbar/>
</header>
<div className='w-full h-screen flex gap-2 justify-center items-center'>
<div className='w-1/2 h-full   flex justify-center items-center '>
<img src="/images/registerimage.jpg" alt="" />
</div>
<div  className='loginformdiv  w-1/2 h-full p-15 flex flex-col justify-center'>
<form className='w-92' onSubmit={handleSubmit(handlestudentLogin)}>
    <h1 className='text-4xl font-medium w-full'>LogIn To Continue Your Learning Journey</h1>
<div className='mt-4'>
    <label className='text-xl font-semibold ' >Email</label>
  {errors.email && <p className="text-red-500">{errors.email.message}</p>}
<br></br>
<input  {...register("email")} type="text" className='outline  p-1 rounded-md mt-1 w-full' placeholder='Enter your email'  />
    </div>
    <div className='mt-4'>
    <label className='text-xl font-semibold' >Password</label>
  {errors.password && <p className="text-red-500">{errors.password.message}</p>}
<br></br>
<input   {...register("password")} type="password" className='outline  p-1 rounded-md mt-1  w-full' placeholder='Enter your password'  />
    </div>
    <button disabled={isSubmitting} type='submit' className='p-2 w-full bg-orange-400 mt-3 rounded-md'>{isSubmitting?"Submitting...":"Log in"}</button>
    <div className=' mt-2 flex gap-1 items-center text-medium'>
        <p>Don't have any account?</p>
    <Link to={"/student-signup"} className='text-medium cursor-pointer text-orange-400 font-medium underline'>SignUp</Link>
    </div>
    </form>
</div>

</div>

    </div>
   
   </>
  )
}

export default StudentLogin