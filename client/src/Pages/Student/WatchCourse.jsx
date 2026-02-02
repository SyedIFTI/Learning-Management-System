import Accordian from '@/Components/Accordian'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const WatchCourse = () => {
    const [loading, setloading] = useState(false)
  const [showcourseDetails, setshowcourseDetails] = useState(null)
  const {courseId} = useParams()
  const [openVideo, setopenVideo] = useState(false)
  useEffect(() => {
    (async()=>{
        try {
      setloading(true)
        const response = await axios.post(
          `${import.meta.env.VITE_SERVER_URL}/api/v1/student/course/${courseId}`
        ,{},{withCredentials:true});
        // console.log(response.data.data)
        const data = response.data.data
        console.log(data)
        setshowcourseDetails(data)
    } catch (error) {
      console.log(error?.message)
    }finally{
      setloading(false)
    }})()
  },[setshowcourseDetails])
  return (
<>
<div className='w-full h-screen p-10 flex justify-center '>
<div className='w-1/2 h-full'>
    <Link to={"/student/profile"} className='inline-block text-center px-2 py-2  rounded-lg  bg-orange-300 w-20 mb-2'>Back</Link>
    <h3 className='text-4xl font-semibold'>Course Structure</h3>

{showcourseDetails?.subjects.map((subject, subjectIndex) => (
  <Accordion
    key={subject._id}
    type="single"
    collapsible
    className=" border border-zinc-700  px-2 rounded-lg  my-4"
  >
    <AccordionItem value={`subject-${subjectIndex}`}>
      <AccordionTrigger className="text-xl hover:no-underline cursor-pointer">
        {subject.title}
      </AccordionTrigger>

      <AccordionContent>
        {/* Chapters Accordion inside subject */}
        <Accordion type="single" collapsible className="ml-4 border-l-1 px-2 border-orange-200">
          {subject.chapters.length>0?subject.chapters.map((chapter, chapterIndex) => (
            <AccordionItem key={chapter._id} value={`chapter-${chapterIndex}`}>
              <AccordionTrigger className="text-lg hover:no-underline cursor-pointer">
                {chapter.chapterTitle}
              </AccordionTrigger>

              <AccordionContent className="ml-4 space-y-2">
                {/* Lectures inside chapter */}
                {chapter.lectures.length > 0 ? (
                  chapter.lectures.map((lecture) => (
                    <div key={lecture._id} className="p-2 border rounded bg-orange-50">
                   <div className='flex justify-between items-center'>
                       <h4 className="font-semibold">{lecture.lectureTitle}</h4>
                      {/* <p className="text-sm text-gray-600">{lecture.lectureDescription}</p> */}
                      {/* <video controls src={lecture.lectureVideo} className="w-full mt-2 rounded" /> */}
                      <div className='flex justify-center items-center gap-2'>
 <button onClick={()=>setopenVideo(lecture)} className='text-sm '>watch</button>
                      <p className="text-xs  text-gray-400">
                     {lecture.videoDuration} mins
                      </p>
                      </div>
                     
                   </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic">No lectures available</p>
                )}
              </AccordionContent>
            </AccordionItem>
          )):"No Chapters are available"}
        </Accordion>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
))}
</div>
<div className='w-1/2 h-full px-6'>
  {openVideo ? (
    <div className='w-full h-full'>
      <video
        src={openVideo.lectureVideo}
        controls
        className="w-full h-[70%] rounded-lg shadow-lg"
      />
      <h2 className="mt-2 text-xl font-semibold ">{openVideo.lectureTitle}</h2>
      <p className=" text-sm text-gray-600">{openVideo.lectureDescription}</p>
    </div>
  ) : (
    <div className="w-full h-full flex justify-center items-center text-gray-400 italic">
     <img
        src={showcourseDetails?.courseImage}
        alt="Course"
        className="w-full max-h-[80%] object-contain rounded-lg shadow-md"
      />
    </div>
  )}
</div>
 
</div>
</>
  )
}

export default WatchCourse