import React, { useEffect, useState } from 'react'
import {motion, useScroll} from 'motion/react'
const Navbar = () => {
  const [scroll, setscroll] = useState(false)
const scrollYProgress = useScroll().scrollYProgress

  useEffect(() => {
   const handlescroll = ()=>{
    setscroll(window.scrollY>50)
   }
   window.addEventListener('scroll',handlescroll)
  }, [])
  
  return (
    <>
 <motion.div 
  className='w-full h-15 relative -ml-2 '>
 <div className={`flex p-2  fixed  h-20 z-[10] justify-between py-2 w-full  transition-colors duration-300 items-center ${scroll ? "-translate-y-100" : "bg-transparent"}`}>
<h1 className='brand md:text-2xl text-xl text-lime-400 '>LearnAxis</h1>
<div className='flex gap-1'>
<motion.button
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  className="cursor-pointer bg-lime-400 md:py-2 md:text-base text-emerald-900 text-sm px-2 py-1 rounded-lg font-semibold"
>
Create account
</motion.button>

    <button className='border-2 px-4  text-sm font-semibold cursor-pointer border-lime-400 rounded-lg text-lime-500 md:text-base md:w-28'>SignIn</button>
</div>
    </div>
 </motion.div>
    </>
  )
}

export default Navbar