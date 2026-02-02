import React from 'react'

const Overview = () => {
  return (
    <>
    <section className="space-y-6">
    <h2 className="text-xl font-semibold">Overview</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-6 bg-orange-100 rounded shadow">Total Students: 124</div>
      <div className="p-6 bg-orange-100 rounded shadow">Courses Created: 8</div>
      <div className="p-6 bg-orange-100 rounded shadow">Overall Rating: 4.6</div>
    </div>
  </section>
    </>
  )
}

export default Overview