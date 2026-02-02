import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod";
 import * as z from "zod"
import { useForm } from 'react-hook-form';
import axios from 'axios';
const AddSubjectForm = ({setaddsubjectform,courseId}) => {
    const addsubject = z.object({
        subjectTitle : z.string().min(5,"Title must be at least 5 characters"),
        description:z.string().min(50,"Subject description must be at least 50 characters ")
    })
    const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({resolver:zodResolver(addsubject)})
 const AddSubjectData= async(data)=>{
    console.log(data)
try {
  const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/create-subject/${courseId}`,{subjectTitle:data.subjectTitle,description:data.description},{withCredentials:true})
  console.log(response)
} catch (error) {
  console.log(error)
}
}
 return (
<>
 <div className="w-full flex justify-end items-center">
            <div className="w-4 h-4 bg-orange-400 rounded" onClick={()=>setaddsubjectform(false)}></div>
          </div>
          <form onSubmit={handleSubmit(AddSubjectData)}>
            <div className="mt-2">
              <label className="text-xl font-semibold ">Subject Title</label>
              <br></br>
              {errors.subjectTitle && <p>{errors.subjectTitle.message}</p>}
              <input
                type="text"
                className="outline  p-1 rounded-md mt-2 w-full"
                placeholder="Enter Subject Title"
                {...register("subjectTitle")}
              />


            </div>

            <div className="mt-2">
              <label className="text-xl font-semibold">Description</label>
              <br></br>
              {errors.description && <p>{errors.description.message}</p>}
              <textarea
                cols={51}
                rows={5}
                className="border rounded-md p-2 text-sm"
                {...register("description")}
              ></textarea>

            </div>
            <button disabled={isSubmitting}
              className="text-center px-4 py-1  bg-orange-400 text-white rounded hover:bg-orange-500"
            >
             {isSubmitting?"Submitting": "Add Subject"}
            </button>
          </form>
</>
  )
}

export default AddSubjectForm