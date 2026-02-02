import React, { useEffect, useState } from 'react'
import {motion, useScroll} from 'motion/react'
import { Link } from 'react-router-dom'
import { studentAuth } from '@/context/StudentContext'
const Navbar = () => {
  const [scroll, setscroll] = useState(false)
const scrollYProgress = useScroll().scrollYProgress
const {IsStudent,Loading} = studentAuth()
  useEffect(() => {
   const handlescroll = ()=>{
    setscroll(window.scrollY>50)
   }
   window.addEventListener('scroll',handlescroll)
  }, [])
  
  return (
    <>
{Loading ? "Loading": <motion.div 
  className='w-full relative -ml-2  '>
 <div className='flex justify-between p-2 px-10  shadow-md'>
<h1 className='brand md:text-2xl text-xl text-orange-400 '>LearnAxis</h1>
<div className='flex gap-2 justify-center items-center'>
  <Link to={"/instructor-login"} className='text-sm font-mono mr-4'>Teach on LearnAxis</Link>
{IsStudent?<Link to={"/student/profile"}>Profile</Link>:<div>
<div className='flex gap-2'>
  <Link
to={"/student-login"}
  className="border-2 border-orange-400 flex justify-center items-center w-22 cursor-pointer bg-orange-400 md:py-2 md:text-base text-black text-sm px-2 py-1 rounded-lg font-semibold"
>
Log in
</Link>

    <Link to={"/student-signup"} className='flex justify-center items-center cursor-pointer bg-white border-2 border-orange-400  md:py-2 md:text-base text-orange-400 text-sm px-2 py-1 rounded-lg font-semibold w-22'>Sign up</Link>

</div>
</div>}
</div>
    </div>
 </motion.div>}
    </>
  )
}

export default Navbar