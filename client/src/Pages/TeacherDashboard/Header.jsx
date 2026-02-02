import React from 'react'
import { auth } from '../../context/AuthContext'

const Header = () => {
  const {user} = auth()
  console.log(user.data)
  return (
    <div className=' h-20'>

    <div className=' shadow-md fixed  p-2 flex w-[79%] z-20  px-5 bg-white  justify-between items-center'>
        <h1 className='text-4xl font-semibold'>Welcome {user.data.firstName} {user.data.lastName}</h1>
        <div className='w-22 h-22 border overflow-hidden rounded-full flex justify-center items-center'>
            <img className='w-full h-full' src={user.data.avatar} alt="avatar" />
        </div>
    </div>
    </div>
  )
}

export default Header