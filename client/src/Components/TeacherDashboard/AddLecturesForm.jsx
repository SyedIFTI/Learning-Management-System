import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import { z } from 'zod'

const AddLecturesForm = ({setpopform}) => {
  const {chapterId} = useParams()
      const addlecture  = z.object({
        lectureTitle : z.string({required_error:"Course Title is required"}).min(5,"The title must be at least 5 characters"),
   description: z.string({
  required_error: "Description is required",
}).min(1, "Description is required"),       
 lectureVideo:z.any().refine((file)=>file?.length===1,"Video is required")
        // .refine((file)=>file?.[0]?.size <=  2 * 1024 * 1024,"Video is less then 2MB")
        .refine((file)=>["video/mp4", "video/x-matroska"].includes(file?.[0]?.type),"Only mp4 files are allowed")
      ,videoDuration:z.number().min(1,"Add duration")
    })
    const {register,
      handleSubmit,
      watch,
      formState:{errors,isSubmitting}
    } = useForm({resolver:zodResolver(addlecture)})

    // console.log("Watch",watch("description"))
    const addLectureDetails = async(data)=>{
        console.log(data)
        const formData = new FormData()
formData.append("lectureTitle",data.lectureTitle),
formData.append("lectureDescription",data.description)
formData.append("videoDuration",data.videoDuration)
formData.append("lectureVideo",data.lectureVideo[0])
try {
  const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/create-lecture/${chapterId}`,formData,{withCredentials:true})
if(response.status===200){
  console.log("Lecture is created")
}
} catch (error) {
  console.log(error)
}
    }
  return (
    <>
    <div onClick={()=>setpopform(false)} className='w-4 h-4 border bg-orange-400 absolute right-2 top-2  rounded-lg'>
</div>
<form onSubmit={handleSubmit(addLectureDetails)} className='p-2' >
    <div className='mt-2'>
    <label className='text-lg font-semibold ' >Lecture Title</label>
<br></br>
              {errors.lectureTitle && <p>{errors.lectureTitle.message}</p>}

<input {...register("lectureTitle")} type="text" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your chapter title'  />
    </div>
     <div className='mt-2'>
    <label className='text-lg font-semibold ' >Lecture Description</label>
<br></br>
              {errors.description && <p>{errors.description.message}</p>}

<textarea {...register("description")}cols={10} className='border w-full rounded-lg'></textarea>
    </div>
     <div className='mt-2'>
    <label className='text-lg font-semibold ' >Lecture Duration</label>
<br></br>
              {errors.videoDuration && <p>{errors.videoDuration.message}</p>}

<input {...register("videoDuration",{valueAsNumber:true})} type="text" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your lecture duration'  />
    </div>
     <div className='mt-2'>
    <label className='text-lg font-semibold ' >Lecture Video</label>
<br></br>
              {errors.lectureVideo && <p>{errors.lectureVideo.message}</p>}

<input {...register("lectureVideo")} type="file" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your chapter title'  />
    </div>
      <button  disabled={isSubmitting} className="text-center px-4 py-1 mt-4 text-base bg-orange-400 text-white rounded hover:bg-orange-500">
          {isSubmitting?"Submitting..":  "Add Lecture"}
          </button>
</form>

    </>
  )
}

export default AddLecturesForm