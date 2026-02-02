import { studentAuth } from '@/context/StudentContext'
import React from 'react'
import { Navigate } from 'react-router-dom'

const StudentProtectedWrapper = ({children}) => {
    const {student,Loading,IsStudent} = studentAuth()
console.log(student,IsStudent)
    if(Loading){
    return <h1>Loading</h1>
  }
  if(!student){
     return (
        <>
        
        {console.log("You are not login")}
         <Navigate to="/student-login" />
        </>
     )
     
  } 
  return children

}

export default StudentProtectedWrapper