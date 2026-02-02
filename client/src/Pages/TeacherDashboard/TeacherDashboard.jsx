import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from  './Layout';
import Overview from './Overview';
import Courses from './Courses';
import Earnings from './Earnings';
import ManageCourses from './ManageCourses';
import AddSubject from './AddSubject';
import AddChapter from './AddChapter';
import AddLectures from './AddLectures';

const TeacherDashboard = () => {
  return (
  <>
<Layout>
    
<Routes>
<Route path='/' element={<Overview/>} />
<Route path='courses' element={<Courses/>} />
 <Route path="manage-courses" element={<ManageCourses />} />
<Route path="earnings" element={<Earnings />} />
<Route path="add-subject/:courseId" element={<AddSubject/>} />
<Route path="add-chapter/:subjectId" element={<AddChapter/>} />
<Route path="add-lecture/:chapterId" element={<AddLectures/>} />
{/* <Route path="logout" element={<Logout />} /> */}

  </Routes>
</Layout>
  
  </>
  )
}

export default TeacherDashboard