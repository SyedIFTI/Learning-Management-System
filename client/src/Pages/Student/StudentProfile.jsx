import { studentAuth } from '@/context/StudentContext'
import React, { useEffect, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GiHamburgerMenu } from "react-icons/gi";
import { FaBell }  from "react-icons/fa";
import axios from 'axios';
import { Link } from 'react-router-dom';

const StudentProfile = () => {
    const {student,Loading} = studentAuth()
    const studentData = student.data
    const [course, setcourse] = useState(null)
  
    useEffect(() => {
 (async()=>{
try {
  const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/student/buy-courses-details`,{},{withCredentials:true})
setcourse(response.data.data)
} catch (error) {
  console.log(error?.message)
}
 })()
    }, [])
    
  
  return (
  <div className=' w-full h-full'>
    <header className=' bg-orange-300  px-20 border py-1 flex justify-between items-center'>
      <h3 className='text-3xl text-orange-600 font-semibold'>LearnxAxis</h3>
<div className='flex justify-center items-center  gap-3'>
    <Avatar className={"w-10 h-10"}>
  <AvatarImage   src={studentData.avatar} />
  <AvatarFallback>AN</AvatarFallback>
</Avatar>
<p className='text-base font-semibold text-zinc-800'>Ali Syed</p>
<span><FaBell size={20} className='text-zinc-500 ml-5' /></span>
<span><GiHamburgerMenu size={20} className='text-zinc-500 ml-2' /></span>

</div>
   </header>
   <div className='w-full'>
   </div>
   <div className='w-full '>
<h3 className='text-6xl ml-10 mt-5 mb-5 font-semibold  '>My Enrolments</h3>
<div className='w-full px-10'>
<table className="min-w-full border border-gray-300 divide-y divide-gray-200">
  <thead className="bg-gray-100">
    <tr>
      <th className="text-left p-3 font-semibold text-gray-700">Image</th>
      <th className="text-left p-3 font-semibold text-gray-700">Title</th>
      <th className="text-left p-3 font-semibold text-gray-700">Progress</th>
      <th className="text-left p-3 font-semibold text-gray-700">Actions</th>
    </tr>
  </thead>
  <tbody className="bg-white divide-y divide-gray-100">
    {course?.map((courses) => (
      <tr key={courses._id} className="hover:bg-gray-50">
        {/* Course Image */}
        <td className="p-3">
          <div className="w-28 h-20 overflow-hidden rounded">
            <img
              src={courses.courseImage}
              alt={courses.courseTitle}
              className="w-full h-full object-cover"
            />
          </div>
        </td>

        {/* Course Title */}
        <td className="p-3 text-sm font-medium text-gray-800">
          <h1 className="text-base font-semibold">{courses.courseTitle}</h1>
          <p className="text-xs text-gray-500">{courses.courseCategory}</p>
        </td>

        {/* Progress Bar */}
        <td className="p-3 w-64">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{ width: `${courses.progress || 0}%` }}
            />
          </div>
          <p className="text-xs mt-1 text-gray-600">{courses.progress || 0}% completed</p>
        </td>

        {/* Action Buttons */}
        <td className="p-3 flex flex-col gap-2 w-40">
          <Link
            to={`/student/profile/${courses._id}`}
            className="bg-green-500 hover:bg-green-600 text-white text-xs px-4 py-2 rounded text-center"
          >
            Play Now
          </Link>
          <Link
            to="/dashboard/teacher/add-subject"
            className="bg-red-600 hover:bg-red-700 text-white text-xs px-4 py-2 rounded text-center"
          >
            Drop Course
          </Link>
        </td>
      </tr>
    ))}
  </tbody>
</table>

</div>




   </div>
  </div>
  )
}

export default StudentProfile