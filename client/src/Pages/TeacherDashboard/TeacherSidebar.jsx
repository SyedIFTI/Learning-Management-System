import React from 'react'
import { Link } from 'react-router-dom';

const TeacherSidebar = () => {
    const navItems = [
    { name: "Overview", path: "/dashboard/teacher/" },
    { name: "Courses", path: "/dashboard/teacher/courses" },
    { name: "Manage Courses", path: "/dashboard/teacher/manage-courses" },
    { name: "Earnings", path: "/dashboard/teacher/earnings" },
    { name: "Logout", path: "/dashboard/teacher/logout" },
  ];

  return (
<>
<div>
    <aside className="w-64 bg-orange-400 h-screen text-white p-6">
      <h1 className="text-2xl font-bold mb-10">LearnAxis</h1>
      <nav className="space-y-6">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className=
               'block px-3 py-2 rounded hover:bg-white hover:text-orange-400 transition'
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
    
</div>
    
</>
  )
}

export default TeacherSidebar