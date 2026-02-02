import StudentLogin from "@/Pages/AuthPages/StudentLogin"
import axios from "axios"
import React, { createContext, useContext, useEffect, useState } from "react"

const StudentAuthProvider = createContext()
export const StudentContext = ({children})=>{
const [Loading, setLoading] = useState(true)
const [student, setstudent] = useState(null)
const [IsStudent, setIsStudent] = useState(false)
const fetchStudent = async()=>{
try {
       const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/student/current-student`,{},{withCredentials:true})
        setstudent(response.data)
        setIsStudent(true)

} catch (error) {
    setstudent(null)
setIsStudent(false)
}

}
const Studentlogin =async(data)=>{
    await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/v1/student/login`,
        {email:data.email,
        password:data.password
        },
        { withCredentials: true }
      );
      await fetchStudent()
}
useEffect(() => {
  fetchStudent().finally(()=>setLoading(false))
}, [])
    return(
        <StudentAuthProvider.Provider value={{setstudent,student,Studentlogin,Loading,IsStudent}}>
            {children}
        </StudentAuthProvider.Provider>
    )
}
export const studentAuth = ()=>useContext(StudentAuthProvider)