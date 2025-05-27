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

const Buycourse = () => {
  const [isOpen, setIsOpen] = useState(null);
  const handeltoggle = (id) => {
    setIsOpen(isOpen === id ? null : id);
  };
  return (
    <>
      <Navbar />
      <div className="w-full h-full flex justify-center gap-4 p-15 ">
        <div className="w-full">
          <div className="w-full">
            <h1 className="text-4xl font-bold">
              Complete Website Responsive Design:from Figma to Webflow to
              Website Design
            </h1>
            <p className="text-lg  mt-2">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Assumenda quos repudiandae facere? Fuga, odio alias.
            </p>
          </div>
          <div className="flex gap-3 mt-4">
            <div className="w-10 h-10 justify-center flex items-center rounded-full overflow-hidden">
              <img
                className="object-center h-10 "
                src="https://imgs.search.brave.com/OgV5GXIzmbW8GduckHBjbftmB2W-d0k7DEJGLR7QYvo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZWFj/aGluZ3N0cmF0ZWdp/ZXMuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIwLzA3L0Js/b2dfR09MRF9Gb3Jt/YXRpdmVfQXNzZXNz/bWVudF9DT1ZJRDE5/QDJ4LTEwMjR4Njgz/LndlYnA"
                alt=""
              />
            </div>
            <div>
              <p className="text-zinc-500 text-sm"> Designed by</p>
              <h1 className="text-xl">Harry Brooks</h1>
            </div>
          </div>
          <div className="mt-2">
            <video
              src={Video}
              controls
              className="w-full rounded-lg"
              poster="https://imgs.search.brave.com/cjOeIB1NFDTIoTcTJsmKz6bL5b8d9CXWzs8QEFaFKbk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQ0/MzYyNzk0Mi9waG90/by90ZWFjaGVyLWdy/ZWV0aW5nLXN0dWRl/bnQtaW4tY2xhc3Ny/b29tLmpwZz9zPTYx/Mng2MTImdz0wJms9/MjAmYz1pRE9GOC1U/SnNGbWNyUlB1TUVl/REl0ZkhmbFJfUmRG/RGlwOC01QUZTLXFz/PQ"
            ></video>
          </div>
        </div>
        {/* CHECKOUT */}
        <div className="w-[50%] relative">
          <div className="w-[30%]   fixed  rounded-lg shadow-2xl border border-zinc-300 px-2 py-4">
            {/* PRICE div */}
            <div>
              <h3 className="text-3xl font-bold">$20.00</h3>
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
                <p className="text-lg text-gray-500 font-medium">1800</p>
              </div>
              {/* Sections */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <BiUpvote />
                  </p>
                  <h1 className="text-xl font-semibold">Upvotes</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">1800</p>
              </div>
              {/* Sections */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <BiDownvote />
                  </p>
                  <h1 className="text-xl font-semibold">Downvotes</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">1800</p>
              </div>
              {/* Lecture */}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <CgNotes />
                  </p>
                  <h1 className="text-xl font-semibold">Lecture</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">1800</p>
              </div>
              {/*Language*/}
              <div className="flex justify-between mt-5">
                <div className="flex gap-2 items-center">
                  <p className="text-xl">
                    <RiSpeakAiLine />
                  </p>
                  <h1 className="text-xl font-semibold">Language</h1>
                </div>
                <p className="text-lg text-gray-500 font-medium">English</p>
              </div>
            </div>
            <div className="mt-4">
              <button className="w-full mt-3 py-3 bg-emerald-800 text-white text-xl font-semibold">
                Add to Cart
              </button>
              <button className="w-full mt-3 py-3 bg-emerald-200 text-green-700 text-xl font-semibold">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[65%]  h-full px-5">
        <h1 className="text-4xl font-bold ">Course Content</h1>
        <div
          onClick={() => handeltoggle(1)}
          className="w-full cursor-pointer border bg-slate-50 border-slate-300 mt-4 rounded-lg px-2 py-2"
        >
          <h1 className="text-xl font-semibold">
            Chapter 1 Fundamentals of JavaScript
          </h1>
        </div>
        {isOpen === 1 ? (
          <div className="border border-zinc-400 w-full px-2 py-2">
            <ol className="list-decimal list-inside mt-2">
              <li className="text-lg font-semibold py-2  rounded-lg px-2">
                Introduction to JavaScript
              </li>
              <li className="text-lg font-semibold py-2 rounded-lg px-2 mt-2">
                Variables & Data Types
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2 mt-2">
                Operators & Expressions
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2">
                Introduction to JavaScript
              </li>
              <li className="text-lg font-semibold py-2 rounded-lg px-2 mt-2">
                Variables & Data Types
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2 mt-2">
                Operators & Expressions
              </li>
            </ol>
          </div>
        ) : (
          ""
        )}
        <div
          onClick={() => handeltoggle(2)}
          className="w-full  border border-zinc-400 mt-4 px-2 py-2"
        >
          <h1 className="text-xl font-semibold">
            Chapter 2 How to create an Array
          </h1>
        </div>
        {isOpen === 2 ? (
          <div className="border border-zinc-400 w-full px-2 py-2">
            <ol className="list-decimal list-inside mt-2">
              <li className="text-lg font-semibold py-2  rounded-lg px-2">
                Introduction to JavaScript
              </li>
              <li className="text-lg font-semibold py-2 rounded-lg px-2 mt-2">
                Variables & Data Types
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2 mt-2">
                Operators & Expressions
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2">
                Introduction to JavaScript
              </li>
              <li className="text-lg font-semibold py-2 rounded-lg px-2 mt-2">
                Variables & Data Types
              </li>
              <li className="text-lg font-semibold py-2  rounded-lg px-2 mt-2">
                Operators & Expressions
              </li>
            </ol>
          </div>
        ) : (
          ""
        )}

        <div className="w-full mt-5 ">
          <h1 className="text-3xl font-bold">Discription</h1>
          <p className="text-base text-gray-500 mt-3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam
            asperiores minima magni similique quae, autem perferendis corporis
            ex provident quibusdam. Totam dolorem velit nam culpa, deleniti,
            exercitationem hic aspernatur reiciendis veritatis, nihil excepturi
            doloribus tenetur asperiores temporibus ad animi architecto eos.
            Voluptate officiis cupiditate sed! Minus ratione ducimus saepe quod.
          </p>
        </div>
        <hr  className="mt-4 border border-zinc-200"/>
        {/* INSTRUCTOR */}
        <div className="w-full">
          <h1 className="text-3xl font-bold mt-3">Instructor</h1>
          <h1 className="text-xl font-bold text-green-700 py-2">Harry Brooks, Senior Web developer</h1>
          <div className="flex gap-2">
            <div className="w-25 h-25 bg-red-600 overflow-hidden rounded-full">
              <img
                className="object-center h-25"
                src="https://imgs.search.brave.com/b2p-ZI40aSIVNP17HprUU_O4tPeE3BbWx0u_QMS-5Kc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzU1LzY3LzUz/LzM2MF9GXzI1NTY3/NTMwMF8zcTBoeHZr/QW9VeUM2UHd0dDNN/UEVGTGpiUTd0TExJ/RS5qcGc"
                alt=""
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
                <h1>3,114,077 Students</h1>
              </div>
              <div className="flex gap-4 items-center mt-1">
                <p className="text-xl">{<MdOutlineSlowMotionVideo />}</p>
                <h1>7 Courses</h1>
              </div>
            </div>
          </div>
          <p className="mt-3">
            I'm Angela, I'm a developer with a passion for teaching. I'm the
            lead instructor at the London App Brewery, London's leading
            Programming Bootcamp. I've helped hundreds of thousands of students
            learn to code and change their lives by becoming a developer. I've
            been invited by companies such as Twitter, Facebook and Google to
            teach their employees. My first foray into programming was when I
            was just 12 years old, wanting to build my own Space Invader game.
            Since then, I've made hundred of websites, apps and games. But most
            importantly, I realised that my greatest passion is teaching. I
            spend most of my time researching how to make learning to code fun
            and make hard concepts easy to understand. I apply everything I
            discover into my bootcamp courses. In my courses, you'll find lots
            of geeky humour but also lots of explanations and animations to make
            sure everything is easy to understand.  I'll be there for you every
            step of the way.
          </p>
        </div>
      </div>
    </>
  );
};

export default Buycourse;
