import React, { useRef } from 'react'
import { CgNotes } from "react-icons/cg";
import { BsPeople } from "react-icons/bs";
import {motion} from 'motion/react'
const Courses = () => {
    const scrollRef = useRef(null)
    return (
 <>
         <div className="w-full px-2 md:p-10">
          <div className="md:flex">
            <div className="w-full">
              <h1 className="text-4xl md:text-5xl font-bold">
                Popular Courses
              </h1>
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
          <div className="md:grid md:grid-cols-3 md:gap-2">
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full mt-4 border border-slate-200 md:w-92  rounded-lg overflow-hidden relative">
              <div className="w-full h-52 overflow-hidden">
                <img
                  src="https://imgs.search.brave.com/i5UorON-yCTjGW-q6rw01L_U-MMLtIFqCxXPWmbRcoo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTM1/ODg1MjkyNi9waG90/by9tYXRoLXRlYWNo/ZXItaW4tdGhlLWNs/YXNzcm9vbS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9dXJz/d2RieDNaMHp0LVg3/X3FNajZVajVpX1Yx/WVhQcFQyODJJU3Iy/V183ND0"
                  alt=""
                />
              </div>
              <div>
                <div className="rounded-full flex justify-center items-center absolute  bottom-35 right-0 bg-emerald-800 w-14 h-14">
                  <h1 className="text-lg font-semibold text-white">$20</h1>
                </div>
                <div className=" flex items-center justify-start p-2 md:mt-1  ">
                  <h1 className="text-sm font-bold ">Educational</h1>

                  <p className="text-xs md:text-sm ">-John Jones</p>
                </div>
                <hr className="border border-slate-200" />
                <div className="px-2">
                  <h1 className="text-xl font-bold mt-5  md:mt-1">
                    Probablity and Statistics:Bignner to Advance
                  </h1>
                  <p className="md:mt-1 md:text-sm text-base">4.9</p>
                </div>
                <div className="w-full  border-zinc-400 flex justify-between items-center px-2  mt-2 md:mt-0 py-3 md:p-2">
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <CgNotes />
                      14 Chapters
                    </p>
                  </div>
                  <div className="text-base">
                    <p className="flex items-center md:gap-1">
                      <BsPeople />
                      517 Students
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
 </>
  )
}

export default Courses