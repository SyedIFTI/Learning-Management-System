import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'
import { z } from 'zod'

const AddChaptersForm = ({setpopform,subjectId }) => {
    const addchapter = z.object({
        chapterTitle:z.string().min(5,"Chapter Title must be at least 5 characters")
    })
    
      const {register, handleSubmit, formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(addchapter)})
  const AddSubjectData= async(data)=>{
      console.log(data)

  const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/create-chapter/${subjectId}`,{chapterTitle:data.chapterTitle},{withCredentials:true})
  console.log(response)
  }
    return (
   <>
   <div onClick={()=>setpopform(false)} className='w-4 h-4 border bg-orange-400 absolute right-2 top-2  rounded-lg'>
</div>
<form onSubmit={handleSubmit(AddSubjectData)} className='p-2' >
    <div className='mt-2'>
    <label className='text-lg font-semibold ' >Chapter Title</label>
<br></br>
              {errors.chapterTitle && <p>{errors.chapterTitle.message}</p>}

<input {...register("chapterTitle")} type="text" className='outline  p-1 rounded-md mt-2 w-full' placeholder='Enter your chapter title'  />
    </div>
      <button disabled={isSubmitting}   className="text-center px-4 py-1 mt-4 text-sm bg-orange-400 text-white rounded hover:bg-orange-500">
            {isSubmitting?"Submitting":"Add Chapter"}
          </button>
</form>

   </>
  )
}

export default AddChaptersForm