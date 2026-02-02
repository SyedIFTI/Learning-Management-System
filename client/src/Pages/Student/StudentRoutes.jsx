import React from 'react'
import { Route, Routes } from 'react-router-dom'
import StudentProfile from './StudentProfile'
import WatchCourse from './WatchCourse'

const StudentRoutes = () => {
  return (
   <>
   <Routes>
    <Route path="/profile" element={<StudentProfile/>} />
     <Route path="/profile/:courseId" element={<WatchCourse/>} />
   </Routes>
   </>
  )
}

export default StudentRoutes