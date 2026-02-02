import React, { useState } from "react";
import Navbar from "../Components/Navbar";
import Video from "../assets/videos/playchess.mp4";
import { BsPeople } from "react-icons/bs";
import { BiUpvote } from "react-icons/bi";
import { CgNotes } from "react-icons/cg";
import { RiSpeakAiLine } from "react-icons/ri";
import { BiDownvote } from "react-icons/bi";
import { RiStarSLine } from "react-icons/ri";
import { MdOutlineReviews } from "react-icons/md";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Accordian from "@/Components/Accordian";
import Footer from "@/Components/Footer";

const Buycourse = () => {
  const [isOpen, setIsOpen] = useState(null);
  //   setIsOpen(isOpen === id ? null : id);
  // };
  const [loading, setloading] = useState(false)
  const [showcourseDetails, setshowcourseDetails] = useState(null)
  const {courseId} = useParams()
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
  const course = showcourseDetails
  // console.log(course)
  const handlebuycourse = async()=>{
    const {data} = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/student/buy-course`,{courseIds:courseId},{withCredentials:true})
  window.location.href = data.url
  }
  return (
    <>
      <Navbar />
     {loading?"Loading....":<div>
       <div className="w-full h-full flex justify-center gap-4 p-15 ">
        <div className="w-full">
          <div className="w-full">
            
            <h1 className="text-4xl font-bold">
     
             {course?.courseTitle}
            </h1>
            {/* <p className="text-lg  mt-2">
              {course?.courseDescription}
            </p> */}
          </div>
          <div className="flex gap-3 mt-4">
            <div className="w-10 h-10 justify-center flex items-center rounded-full overflow-hidden">
              <img
                className="object-center h-10 "
                src={course?.avatar}
                alt="avatar"
              />
            </div>
            <div>
              <p className="text-zinc-500 text-sm"> Designed by</p>
              <h1 className="text-xl">{course?.firstName} {course?.lastName}</h1>
            </div>
          </div>
          <div className="mt-2">
            <video
              src={Video}
              controls
              className="w-full rounded-lg"
              poster={course?.courseImage}
            ></video>
          </div>
        </div>
        {/* CHECKOUT */}
        <div className="w-[50%] relative">
          <div className="w-[30%]   fixed  rounded-lg shadow-2xl border border-zinc-300 px-2 py-4">
            {/* PRICE div */}
            <div>
              <h3 className="text-3xl font-bold">${course?.price}</h3>
            </div>
            {/* details div */}
            <div>
              {/* Students */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <BsPeople />
                  </p>
                  <h1 className="text-xl font-semibold">Students</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">{course?.enrolledStudent}</p>
              </div>
              {/* Sections */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <BiUpvote />
                  </p>
                  <h1 className="text-xl font-semibold">Rating</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">{course?.avgRating}</p>
              </div>
              {/* Sections */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <BiDownvote />
                  </p>
                  <h1 className="text-xl font-semibold">Reviews</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">{course?.reviewsCount}</p>
              </div>
              {/* Lecture */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <CgNotes />
                  </p>
                  <h1 className="text-xl font-semibold">Subject</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">{course?.subjectCount}</p>
              </div>
              {/*Language*/}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <RiSpeakAiLine />
                  </p>
                  <h1 className="text-xl font-semibold">Language</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">{course?.language}</p>
              </div>
            </div>
            <div className="mt-4">
              <button className="w-full mt-3 py-3 bg-emerald-800 text-white text-xl font-semibold">
                Add to Cart
              </button>
              <button onClick={handlebuycourse} className="w-full mt-3 py-3 bg-emerald-200 text-green-700 text-xl font-semibold">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[65%]  h-full px-5">
        <h1 className="text-4xl font-bold ">Course Content</h1>
<Accordian course= {course}/>
        <div className="w-full mt-5 ">
          <h1 className="text-3xl font-bold">Discription</h1>
          <p className="text-base text-gray-500 mt-3">
       {course?.courseDescription}
          </p>
        </div>
        <hr  className="mt-4 border border-zinc-200"/>
        {/* INSTRUCTOR */}
        <div className="w-full">
          <h1 className="text-3xl font-bold mt-3">Instructor</h1>
          <h1 className="text-xl font-bold text-green-700 py-2">{course?.firstName} {course?.lastName}, {course?.designation}</h1>
          <div className="flex gap-2">
            <div className="w-25 h-25 bg-red-600 overflow-hidden flex justify-center items-center rounded-full">
              <img
                className=""
                src={course?.avatar}
                alt="avatar"
              />
            </div>
            <div className="">
              <div className="flex gap-4 items-center">
                <p className="text-xl">{<RiStarSLine />}</p>
                <h1>4.7 Instructor Rating</h1>
              </div>
              <div className="flex gap-4 items-center mt-1">
                <p className="text-xl">{<MdOutlineReviews />}</p>
                <h1>948,517 Reviews</h1>
              </div>
              <div className="flex gap-4 items-center mt-1">
                <p className="text-xl">{<BsPeople />}</p>
                <h1>{course?.students} Students</h1>
              </div>
              <div className="flex gap-4 items-center mt-1">
                <p className="text-xl">{<MdOutlineSlowMotionVideo />}</p>
                <h1>{course?.coursesCreated} Courses</h1>
              </div>
            </div>
          </div>
          <p className="mt-3">
           {course?.description}
          </p>
        </div>
      </div>
      </div>}
      <Footer/>
    </>
  );
};

export default Buycourse;
