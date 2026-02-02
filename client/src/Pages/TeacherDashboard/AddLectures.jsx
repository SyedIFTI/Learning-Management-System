import React ,{useState} from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import PreviewVideo from '../../Components/TeacherDashboard/PreviewVideo'
import AddLecturesForm from '../../Components/TeacherDashboard/AddLecturesForm'
import { useEffect } from 'react'
import axios from 'axios'
const AddLectures = () => {
       const [popform, setpopform] = useState(false)
       const [previewvideo, setpreviewvideo] = useState(false)
         const [lectureDetails, setlectureDetails] = useState(null)
    const [loading, setloading] = useState(false)
    const {chapterId} = useParams()
    const location = useLocation()
    const {chapterTitle} = location.state|| {}
   useEffect(() => {
      (async()=>{
   try {
    setloading(true)
         const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/get-lecture/${chapterId}`,{},{withCredentials:true})
   const data =response.data.data
   console.log(data)
         setlectureDetails(data)
   } catch (error) {
    console.log(error)
    console.log(error?.response?.message)
   }finally{
    setloading(false)
   }
      })()
    }, [setlectureDetails])
    
 
  return (
   <>
{loading?"Loading...":   <div className='w-full h-full '>
<div className='mt-2 flex justify-between items-center'>
    <h1 className='text-4xl font-semibold'>Chapter: {chapterTitle} </h1>
<button onClick={()=>setpopform(true)} className='cursor-pointer px-4 py-1 bg-orange-400 text-white rounded hover:bg-orange-500'>
Add Lecture
</button>
</div>
{popform && (
    <div className='z-20 bg-white  border border-orange-300 absolute shadow-lg rounded-lg  w-[30%]  translate-x-[75%] translate-y-[2%]'>
<AddLecturesForm setpopform={setpopform} />
</div>
)}
<div className='mt-3 w-full'>
{/* <h1 className='text-4xl font-semibold'>Subjects</h1> */}
<table className="w-full table-auto bg-white shadow rounded-lg mt-3">
  <thead>
    <tr className="bg-orange-200">
      <th className="p-2 text-left w-32">Id</th>
      <th  className="p-2 text-left w-72">Lectures</th>
      <th  className="p-2 text-left w-62">Duration</th>
      
      <th className="p-2 text-left w-10">Actions</th> 
    </tr>
  </thead>
  <tbody>
    {lectureDetails?.map((item) => (
      <tr key={item} className="border-t">
        <td className="p-2">1</td>

        {/* Subject columns */}
        <td className="p-2">{item.lectureTitle}</td>
        <td className="p-2">{item.videoDuration}</td>
        <td className="p-2 w-32 whitespace-nowrap">
          <button
          onClick={()=>setpreviewvideo(true)}
            className="text-sm px-3 py-1 bg-orange-400 text-white rounded hover:bg-orange-500"
          >
            View Lecture
          </button>
          {previewvideo&&(
  <div  className='flex justify-center items-center absolute -translate-x-[90%] -translate-y-[35%] w-[70%]'>
    <PreviewVideo  lecutretitle = {item.lectureTitle} videourl = {item.lectureVideo} setpreviewvideo={setpreviewvideo} previewvideo= {previewvideo}/>
  </div>
)}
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

export default AddLectures