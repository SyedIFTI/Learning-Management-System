import axios from "axios"
import React , {useState,useEffect,useContext, createContext} from "react"
 const Teachercontext = createContext()
export const AuthContext = ({children})=>{
    const [user, setuser] = useState(null)
    const [loading, setloading] = useState(true)
    const fetchUser = async()=>{
try {
    const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/current-teacher`,{},{withCredentials:true})
        setuser(response.data)

} catch (error) {
   setuser(null)
} 
}
const login  = async(data)=>{
  await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/api/v1/teacher/login`,
        {email:data.email,
        password:data.password
        },
        { withCredentials: true }
      );
      await fetchUser()
}
useEffect(() => {
 fetchUser().finally(()=>setloading(false)) 
}, [])
return(
    <Teachercontext.Provider value={{user,setuser,loading,login}}>
        {children}
    </Teachercontext.Provider>
)

}
export const auth  = ()=>useContext(Teachercontext)