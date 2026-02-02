import React from 'react'

const Earnings = () => {
  return (
  <>
   <section className="space-y-6">
    <h2 className="text-xl font-semibold">Earnings Summary</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 bg-orange-100 rounded shadow">Total Income: $1,250</div>
      <div className="p-6 bg-orange-100 rounded shadow">Last Month: $320</div>
    </div>
  </section>
  </>
  )
}

export default Earnings