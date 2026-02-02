import React from 'react'
import { auth } from '../../context/AuthContext'
import { Navigate, useNavigate } from 'react-router-dom'

const ProtectedRouteWrapper = ({children}) => {
  const {user,loading }= auth()
  const navigate = useNavigate()
  if(loading){
    return <div>Loading....</div>
  }
  if(!user){
     return <Navigate to="/instructor-login" />;
  } 
  return children

}

export default ProtectedRouteWrapper