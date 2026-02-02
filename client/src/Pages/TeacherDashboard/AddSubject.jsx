import React, { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";

import AddSubjectForm from "../../Components/TeacherDashboard/AddSubjectForm";
import { useEffect } from "react";
import axios from "axios";
const AddSubject = () => {
  const [addsubjectform, setaddsubjectform] = useState(false)
   const [subjectDetails, setsubjectDetails] = useState(null)
    const [loading, setloading] = useState(false)
    const {courseId} = useParams()
    const location  = useLocation()
    const {courseTitle} = location.state||{}
    useEffect(() => {
      (async()=>{
   try {
    setloading(true)
         const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/get-subject/${courseId}`,{},{withCredentials:true})
   const data =response.data.data
   console.log(data)
         setsubjectDetails(data)
   } catch (error) {
    console.log(error?.response?.message)
   }finally{
    setloading(false)
   }
      })()
    }, [setsubjectDetails])
    console.log(subjectDetails)
  return (
    <>
   {loading?"Loading...":   <div className="w-full relative z-10 h-full">
        <div className="mt-3 w-full">
        <div className="flex justify-between items-center">
            <h1 className="text-4xl font-semibold">Course: {courseTitle}</h1>
          <button
          onClick={()=>setaddsubjectform(true)}
              className=" text-center px-1 py-1  bg-orange-400 text-white rounded hover:bg-orange-500"
            >
              Add Subject
            </button>
        </div>
          <table className="w-full table-auto bg-white shadow rounded-lg mt-3">
            <thead>
              <tr className="bg-orange-200">
                <th className="p-2 text-left w-32">Id</th>
                <th className="p-2 text-left w-82">Subjects</th>
                <th className="p-2 text-left w-52">Chapters</th>

                <th className="p-2 text-left w-32">Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjectDetails?subjectDetails.map((item) => (
                <tr key={item} className="border-t">
                  <td className="p-2">1</td>

                  {/* Subject columns */}
                  <td className="p-2">{item.subjectTitle}</td>
                  <td className="p-2">{item.chapterCount}</td>

                  {/* Action column with narrow width */}
                  <td className="p-2 w-32 whitespace-nowrap">
                    <Link
                      className="text-sm px-3 py-1 bg-orange-400 text-white rounded hover:bg-orange-500"
                      state={{subjectTitle:item.subjectTitle}}
                      to={`/dashboard/teacher/add-chapter/${item._id}`}
                    >
                      View Chapter
                    </Link>
                  </td>
                </tr>
              )):"No Subjects Found"}
            </tbody>
          </table>
        </div>
        {addsubjectform&&(
           <div className="absolute w-[45%] p-2 bg-white border border-orange-400  translate-x-[55%] -translate-y-[45%]  rounded-lg shadow-lg shadow-orange-200">
         <AddSubjectForm courseId={courseId} setaddsubjectform={setaddsubjectform}/>
        </div>

        )}
      </div>}
    </>
  );
};

export default AddSubject;
