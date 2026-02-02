import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AddCourse from '../../Components/TeacherDashboard/AddCourse'
import axios from 'axios'


const ManageCourses = () => {
    const [addcourseform, setaddcourseform] = useState(false)
    const [courseDetails, setcourseDetails] = useState([])
    const [loading, setloading] = useState(false)

    useEffect(() => {
      (async()=>{
   try {
    setloading(true)
         const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/get-course`,{},{withCredentials:true})
   const data =response.data.data
   console.log(data)
         setcourseDetails(data)
   } catch (error) {
    console.log(error?.response?.message)
   }finally{
    setloading(false)
   }
      })()
    }, [setcourseDetails])
  return (
    <>
     {loading? "Loading":<section>
      <div className='flex justify-between items-center mb-4 '>
     <h2 className="text-2xl font-semibold ">Manage Course</h2>
        <button onClick={()=>setaddcourseform(true)} className=" px-4 py-1 bg-orange-400 text-white rounded hover:bg-orange-500">
            Create Course
          </button>
   </div>
    <table className="w-full table-auto bg-white shadow rounded">
      <thead>
        <tr  className="bg-orange-200 text-center">
          <th className="p-2 ">Course</th>
          <th className="p-2 ">Subjects</th>
          <th className="p-2 ">Chapters</th>
          <th className="p-2 ">Lectures</th>
          <th className="p-2 ">Actions</th>
        </tr>
      </thead>
      <tbody>
        {courseDetails.length > 0?courseDetails.map((item) => (
          <tr key={item} className="border-t text-center">
            <td className="p-2">{item.courseTitle}</td>
            <td className="p-2">{item.subjectCount}</td>
            <td className="p-2">{item.chapterCount}</td>
            <td className="p-2">{item.lectureCount}</td>
            <td className="p-2 space-x-2">
              <Link  state={{courseTitle:item.courseTitle}} to={`/dashboard/teacher/add-subject/${item._id}`} className="px-3 py-1 bg-orange-400 text-white rounded">Add Content</Link>
              <button className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
            </td>
          </tr>
        )):"No Course found"}
      </tbody>
    </table>
      {addcourseform && (
    <div className='bg-orange-100 absolute shadow-orange-200 shadow-lg w-[35%]  rounded translate-x-[40%] -translate-y-[20%]'>
      <AddCourse setaddcourseform={setaddcourseform} addcourseform={addcourseform}/>
    </div>
  )}
  </section>}
    </>
  )}

export default ManageCourses