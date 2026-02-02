import React from 'react'
import TeacherSidebar from './TeacherSidebar'
import Header from './Header'

const Layout = ({children}) => {
  return (
    <>
    <div className="flex h-screen">
    <TeacherSidebar />
  <div className='w-full overflow-y-scroll h-full'>
    <Header/>
    <main className="flex-1 p-6 mt-3 bg-white min-h-screen text-black">{children}</main>
  </div>
  </div>
    </>
  )
}

export default Layout