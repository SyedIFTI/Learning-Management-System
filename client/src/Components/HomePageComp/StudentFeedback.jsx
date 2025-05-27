import React from 'react'
import {motion }from 'motion/react'
import Girlbook from "../../assets/images/girlnotebook.jpg";
const StudentFeedback = () => {
  return (
    <div className="maindiv relative mt-10 px-2 w-full md:h-screen   md:flex md:justify-between   md:p-20 md:mt-0 ">
    <div className="textdiv md:w-[35%] ">
     <div className="flex items-center justify-start gap-1">
      <div className="md:w-15 border">
      </div>
      <p className="md:text-xl text-emerald-800 font-semibold">Student Feedback</p>

     </div>
      <h1 className="text-4xl font-bold md:text-6xl">
        Trusted by genius people.
      </h1>
      <p className="text-base text-gray-700 mt-3 md:mt-5 md:text-lg md:text-zinc-700">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex omnis
        veritatis saepe soluta quidem similique autem vitae, amet magnam
        illo
      </p>
      <div className="flex mt-3 justify-between items-center gap-4 md:gap-0">
        <h1 className="text-4xl font-bold md:text-5xl md:w-[30%]">95%</h1>

        <p className="text-base md:text-lg md:border-l-2 md:p-4  border-l-2 p-2 border-zinc-500  ">
          Students complete course sucessfuly
        </p>
      </div>
      <div className="flex mt-3 justify-between gap-2 md:gap-4 items-center  ">
        <h1 className="text-4xl font-bold md:text-5xl">1M+</h1>
        <p className="text-base md:border-l-2 md:p-4 md:text-lg border-l-2 p-2 border-zinc-500 ">
          Students complete course sucessfuly
        </p>
      </div>
      <div className="flex mt-3 justify-between items-center gap-6 md:gap-9">
        <h1 className="text-4xl font-bold md:text-5xl">10K</h1>
        <p className="text-base md:border-l-2 md:p-3 md:text-lg border-l-2 p-2   border-zinc-500">
          Trusted by thousands of learners and educator
        </p>
      </div>
    </div>
    <div className="imgdov  md:w-[40%] flex justify-center items-center rounded-xl  overflow-hidden mt-5 md:mt-0">
      <img className='translate-y-20' src={Girlbook} alt="" />
    </div>
    {/* COMMENT */}
    <motion.div initial={{opacity:0}}  viewport={{margin:"-100px"}} whileInView={{opacity:1,animation:"backwards"}} drag whileDrag={{scale:1.1,rotate:10}}  dragConstraints={{top:-300 , left:-800 , bottom:0,right:-100}} className="overflow-hidden md:w-88 md:h-48 md:right-10 bg-lime-300 rounded-xl md:bottom-10 z-10 shadow-lg md:absolute">
<div className="bg-white w-full h-full ml-3 md:p-4">
<p className="md:text-sm text-zinc-500 font-medium">"Learn Axis is an amazing platform! I loved how many instructors were available for each topic. I took a web development course and it was clear, engaging, and easy to follow. The variety and flexibility really make learning fun and effective. Highly recommended!"</p>
<div className="mt-2">
<h3 className="text-emerald-900 font-semibold md:text-sm">-Emiliya Cart</h3>
</div>
</div>
    </motion.div>
  </div>
  )
}

export default StudentFeedback