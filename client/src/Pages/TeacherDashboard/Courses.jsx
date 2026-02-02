import axios from 'axios'
import React, { useState } from 'react'
import { useEffect } from 'react'
import { BsPeople } from 'react-icons/bs'
import { CgNotes } from 'react-icons/cg'
import { Link } from 'react-router-dom'

const Courses = () => {
  const [courseData, setcourseData] = useState(null)
  const [loading, setloading] = useState(false)
  useEffect(() => {
    (async()=>{
   try {
    setloading(true)
       const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/course-details`,{},{withCredentials:true})
 console.log(response.data.data)
 const data = response.data.data
 setcourseData(data)
   } catch (error) {
    console.log(error?.message)
   }finally{
    setloading(false)
   }
    })()
  }, [setcourseData])
  

  return (
    <>
    <section>
   <div className='flex justify-between items-center mb-4 '>
     <h2 className="text-2xl font-semibold ">My Courses</h2>
     
   </div>
   {loading?"Loading...": <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {courseData?.map((course) => (
        <div key={course._id} className="bg-orange-100 p-1 rounded shadow">
              <div className="w-full h-42 overflow-hidden flex justify-center items-center">
                <img
                  src={course.courseImage}
                  alt=""
                  className='h-full'
                />
              </div>
              <div>
                
                <div className=" relative  flex items-center justify-between md:-mt-1  ">
              <div className=' flex px-2'>
                    <h1 className="text-xs font-bold mt-3 ">{course.courseCategory}</h1>
              </div>
                  <div className="rounded-full   absolute right-0 bottom-1 flex justify-center items-center  bg-orange-400 w-10 h-10">
                  <h1 className="text-xs font-semibold text-white">${course.price}</h1>
                </div>
                </div>
                <hr className="border border-orange-200 mt-1" />
                <div className="px-2">
                  <h1 className="text-base font-medium  mt-5  md:mt-1">
                    {course.courseTitle}
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">{course.avgReviews}</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      {course.subjectCount} Subjects
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      {course.studentCount}Students
                    </p>
                  </div>
                  
                </div>
               <div className='w-full flex justify-center items-center'>
                 <Link to={"/dashboard/teacher/add-subject"} className="text-center px-4 py-1 w-full bg-orange-400 text-white rounded hover:bg-orange-500">
            View Course
          </Link>
               </div>
              </div>
            </div>
      ))}
    </div>}
  </section>


    </>
  )
}

export default Courses