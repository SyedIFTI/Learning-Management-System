import React, { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import AddChaptersForm from '../../Components/TeacherDashboard/AddChaptersForm'
import { useEffect } from 'react'
import axios from 'axios'

const AddChapter = () => {
    const [popform, setpopform] = useState(false)
    const [chapterDetails, setchapterDetails] = useState(null)
    const [loading, setloading] = useState(false)
    const {subjectId} = useParams()
    const location = useLocation()
    const {subjectTitle } = location.state|| {}
   useEffect(() => {
      (async()=>{
   try {
    setloading(true)
         const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/get-chapter/${subjectId}`,{},{withCredentials:true})
   const data =response.data.data
         setchapterDetails(data)
   } catch (error) {
    console.log(error?.response?.message)
   }finally{
    setloading(false)
   }
      })()
    }, [setchapterDetails])
    
  return (
   <>
{loading?"Loading...":   <div className='w-full h-full '>
<div className='mt-2 flex justify-between items-center'>
    <h1 className='text-4xl font-semibold'>Subject: {subjectTitle}</h1>
<button onClick={()=>setpopform(true)} className='cursor-pointer px-4 py-1 bg-orange-400 text-white rounded hover:bg-orange-500'>
Add Chapter
</button>
</div>
{popform && (
    <div className='z-20 bg-white border absolute shadow-lg rounded-lg  w-[30%] h-[25%] translate-x-[75%] translate-y-[10%]'>
<AddChaptersForm subjectId={subjectId} setpopform={setpopform} />
</div>
)}
<div className='mt-3 w-full'>
{/* <h1 className='text-4xl font-semibold'>Subjects</h1> */}
<table className="w-full table-auto bg-white shadow rounded-lg mt-3">
  <thead>
    <tr className="bg-orange-200">
      <th className="p-2 text-left w-32">Id</th>
      <th  className="p-2 text-left w-72">Chapters</th>
      <th  className="p-2 text-left w-62">Lecutres</th>
      
      <th className="p-2 text-left w-10">Actions</th> 
    </tr>
  </thead>
  <tbody>
    {chapterDetails?.map((item) => (
      <tr key={item} className="border-t">
        <td className="p-2">1</td>

        {/* Subject columns */}
        <td className="p-2">{item.chapterTitle}</td>
        <td className="p-2">{item.lectureCount}</td>
        
        {/* Action column with narrow width */}
        <td className="p-2 w-32 whitespace-nowrap">
          <Link
            className="text-sm px-3 py-1 bg-orange-400 text-white rounded hover:bg-orange-500"
           state={{chapterTitle:item.chapterTitle}}
            to={`/dashboard/teacher/add-lecture/${item._id}`}
          >
            View Lectures
          </Link>
        </td>
      </tr>
    ))}
  </tbody>
</table>

</div>
   </div>}
   </>
  )
}

export default AddChapter