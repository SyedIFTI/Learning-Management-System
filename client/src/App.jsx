import React from 'react'

import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Buycourse from './Pages/Buycourse'
import TeacherLogin from './Pages/AuthPages/TeacherLogin'
import TeacherSignup from './Pages/AuthPages/TeacherSignup'
import StudentLogin from './Pages/AuthPages/StudentLogin'
import StudentSignup from './Pages/AuthPages/StudentSignup'
import TeacherDashboard from './Pages/TeacherDashboard/TeacherDashboard'
import ProtectedRouteWrapper from './Components/TeacherDashboard/ProtectedRouteWrapper'
import StudentProtectedWrapper from './Components/Student/StudentProtectedWrapper'
import StudentRoutes from './Pages/Student/StudentRoutes'
import PaymentSuccess from './Pages/PaymentSuccess'
const App = () => {
  return (
    <>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/course/buy/:courseId' element={<Buycourse/>}/>
<Route path='/instructor-login' element={<TeacherLogin/>}/>
<Route path='/instructor-signup' element={<TeacherSignup/>}/>
<Route path='/student-login' element={<StudentLogin/>}/>
<Route path='/student-signup' element={<StudentSignup/>}/>
<Route path="/payment-success" element={<PaymentSuccess />} />

<Route path='/dashboard/teacher/*' element={<ProtectedRouteWrapper> <TeacherDashboard/></ProtectedRouteWrapper>}/>
<Route path='/student/*' element={<StudentProtectedWrapper><StudentRoutes/></StudentProtectedWrapper>}/>




</Routes>
    </>
  )
}

export default App