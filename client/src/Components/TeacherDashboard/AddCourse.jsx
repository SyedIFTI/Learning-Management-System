import React from 'react'
import {useForm} from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod"
import axios from 'axios';
const AddCourse = ({setaddcourseform, addcourseform}) => {
  const addcourse  = z.object({
    courseTitle : z.string({required_error:"Course Title is required"}).min(5,"The title must be at least 5 characters"),
        language:z.enum(["English","Urdu","Sindhi"],{required_error:"Please select a langauge",invalid_type_error:"Language must be one of the predefined values"}),
courseCategory:z.string({required_error:"Please select a category of course"}),
coursedescription:z.string().min(1,"Description is required"),
price:z.number({required_error:"Price is required"}),
    courseImage:z.any().refine((file)=>file?.length===1,"Image is required")
    .refine((file)=>file?.[0]?.size <=  2 * 1024 * 1024,"Image is less then 2MB")
    .refine((file)=>["image/jpg" , "image/png" , "image/jpeg"].includes(file?.[0]?.type),"Only JPG or PNG files are allowed")
  })
const {register,
  handleSubmit,
  watch,
  formState:{errors,isSubmitting}
} = useForm({resolver:zodResolver(addcourse)})
  const categories = [
  {
    id: 1,
    name: "Web Development",
  },
  {
    id: 2,
    name: "Artificial Intelligence",
  },
  {
    id: 3,
    name: "Data Science",
  },
  {
    id: 4,
    name: "Mobile App Development",
  },
  {
    id: 5,
    name: "Cloud Computing",
  },
  {
    id: 6,
    name: "Cybersecurity",
  },
  {
    id: 7,
    name: "UI/UX Design",
  },
  {
    id: 8,
    name: "DevOps & Automation",
  },
  {
    id: 9,
    name: "Blockchain Development",
  },
  {
    id: 10,
    name: "Game Development",
  },
];
const language = [
    {
        id:1,
        name:"English"
    },
    {
        id:2,
        name:"Urdu"
    },
      {
        id:3,
        name:"Sindhi"
    },
]
const SubmitcourseData = async(data)=>{
const formData = new FormData()
formData.append("courseTitle",data.courseTitle),
formData.append("language",data.language)
formData.append("courseCategory",data.courseCategory)
formData.append("price",data.price)
formData.append("courseDescription",data.coursedescription)
formData.append("courseImage",data.courseImage[0])


try {
  const response  = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/create-course`,formData,{withCredentials:true})
if(response.status===200){
  console.log("course is created")
}
} catch (error) {
  console.log(error)
}}
  console.log("working",watch('courseTitle'))

  return (
   <>
   <div className='w-full h-full'>
    <div className='w-full flex justify-end items-center py-1 px-2'>
<div onClick={()=>setaddcourseform(!addcourseform)} className='w-4 h-4 rounded-lg border-none bg-orange-400'>
</div>
    </div>
    <form onSubmit={handleSubmit(SubmitcourseData)} className='px-2 ' >
    <div className=''>
    <label className=' text-base font-semibold ' >Course Title</label>
<br></br>
<input {...register("courseTitle")} type="text" className='border border-orange-300 p-1 rounded-md mt-2 w-full' placeholder='Enter your course title'  />
   {errors.courseTitle && <p>{errors.courseTitle.message}</p>}

    </div>
     <div className='mt-2'>
    <label className='text-base font-semibold ' >Course Description</label>
<br></br>
<textarea {...register("coursedescription")} cols={10}  className='border border-orange-300 w-full rounded-lg'></textarea>
    {errors.coursedescription && <p>{errors.coursedescription.message}</p>}

    </div>

       <div className='mt-2 flex gap-10 items-center'>
        <div >
    <label className='text-base font-semibold' >Course Language</label>
  {errors.language && <p>{errors.language.message}</p>}
<br></br>
<select {...register("language")} className='border border-orange-300 w-[100%] p-2 rounded-lg'>
    {language.map((items)=>(
        <option key={items.id} value={items.name}>{items.name}</option>
    ))}

</select>
    </div>
        <div >
    <label className='text-base font-semibold ' >Course Category</label>
<br></br>
<select {...register("courseCategory")} className='border border-orange-300 w-full p-2 rounded-lg'>
  {errors.courseCategory && <p>{errors.courseCategory.message}</p>}
    {categories.map((items)=>(
        <option key={items.id}>{items.name}</option>
    ))}
</select>

    </div>
       </div>
       <div className='mt-2'>
    <label className='text-base font-semibold ' >Course Price</label>
<br></br>
<input required={true} {...register("price", { valueAsNumber: true })} type="text" className='border border-orange-300  p-1 rounded-md mt-2 w-full' placeholder='Enter your price'  />
    {errors.price && <p>{errors.price.message}</p>}

    </div>
     <div className='mt-2'>
    <label className='text-base font-semibold ' >Course Image</label>
<br></br>
<input  {...register("courseImage")} type="file" className='border border-orange-300  p-1 rounded-md mt-2 w-full'/>
     {errors.courseImage && <p>{errors.courseImage.message}</p>}

    </div>
      <button disabled={isSubmitting}  className="mb-1 text-center px-4 py-1 mt-4 text-base bg-orange-400 text-white rounded hover:bg-orange-500">
           {isSubmitting?"Submitting.....": "Add Course"}
          </button>
</form>
   </div>
   
   </>
  )
}

export default AddCourse