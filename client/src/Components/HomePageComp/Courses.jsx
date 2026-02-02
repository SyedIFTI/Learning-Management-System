import React, { useRef } from "react";
import { CgNotes } from "react-icons/cg";
import { BsPeople } from "react-icons/bs";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import {Link} from "react-router-dom"
const Courses = () => {
  const scrollRef = useRef(null);
  const [courseData, setcourseData] = useState(null);
  const [loading, setloading] = useState(false);
  useEffect(() => {
    (async () => {
    try {
      setloading(true)
        const response = await axios.post(
          `${import.meta.env.VITE_SERVER_URL}/api/v1/student/course`
        ,{},{withCredentials:true});
        // console.log(response.data.data)
        const data = response.data.data
        console.log(data)
        setcourseData(data)
    } catch (error) {
      console.log(error?.message)
    }finally{
      setloading(false)
    }
    })();
  }, [setcourseData]);
console.log(courseData?.map((items)=>items.courseTitle))
  return (
    <>
      <div className="w-full px-2 md:p-10">
        <div className="md:flex">
          <div className="w-full">
            <h1 className="text-4xl md:text-5xl font-bold">Popular Courses</h1>
          </div>

          <div className="flex justify-center md:justify-end  items-center gap-5 md:text-lg  mt-3 md:mt-0 text-sm w-full">
            <button>All</button>
            <button>Development</button>
            <button>Business</button>
            <button>Educational</button>
            <button>Other</button>
          </div>
        </div>
        <hr className="mt-4" />
        {/* CARD */}
        {loading ? "Loading":<div className="md:grid md:grid-cols-3 md:gap-2">
        
       {courseData?.map((items)=>(
         <Link to={`/course/buy/${items._id}`} className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">

            <div className="w-full h-52 overflow-hidden">
              <img
                src={items.courseImage}
                alt=""
              />
            </div>
            <div>
              <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                <h1 className="text-lg font-semibold text-white">${items.price}</h1>
              </div>
              <div className=" flex items-center justify-start p-2 md:mt-1  ">
                <h1 className="text-sm font-bold ">{items.courseCategory}</h1>

                <p className="text-xs md:text-sm ">-{items.firstName} {items.lastName}</p>
              </div>
              <hr className="border border-slate-200" />
              <div className="px-2">
                <h1 className="text-xl font-bold mt-5  md:mt-1">
                  {items.courseTitle}
                </h1>
                <p className="md:mt-1 md:text-sm text-base">{items.avgRating}</p>
          
              </div>
              <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                <div className="text-base">
                  <p className="flex items-center md:gap-1">
                    <CgNotes />
                   {items.subjectCount} Subjects
                  </p>
                </div>
                <div className="text-base">
                  <p className="flex items-center md:gap-1">
                    <BsPeople />
                    {items.totalEnrolled} Students
                  </p>
                </div>
              </div>
            </div>
          </Link>
       ))}
   
          
        </div>}
      </div>
    </>
  );
};

export default Courses;
