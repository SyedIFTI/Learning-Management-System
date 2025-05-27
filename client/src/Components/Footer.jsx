import React from 'react'

const Footer = () => {
  return (
    <>
    <div className='w-full p-2 md:p-10 border bg-zinc-900 '>
<div className='md:grid md:grid-cols-2 md:gap-40 '>
<div className='h-full     relative '>
<h1 className='text-3xl font-semibold text-white md:text-4xl'>Learn Axis</h1>
<p className='text-zinc-500 mt-2 text-sm w-62 md:text-xl md:w-80'>We are providing high quality courses for about ten years</p>
<input type="text" placeholder='Enter your email' className='py-2  rounded-lg border border-zinc-700 mt-4 w-full text-gray-200 px-2 md:w-92' />
<div className='absolute h-9 w-9 top-19 right-1  bg-amber-200 text-emerald-900 rounded-full md:left-82 md:top-31'>

</div>
</div>
<div className='h-full w-full border mt-2  '>
<div className='grid grid-cols-3 py-2'>
<div className=''>
<h1 className='text-sm font-semibold text-slate-200 md:text-base'>Popular Courses</h1>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Business Finanace</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Advance Design</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Web development</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Data visualization</p>
</div>
<div className=''>
<h1 className='text-sm font-semibold text-slate-200 md:text-base'>Support</h1>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Help Center</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Account Information</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>About</p>
<p className='text-zinc-500 text-xs mt-2 md:text-sm'>Contact us</p>
</div>
<div className=''>
    <h1 className='text-sm font-semibold text-slate-200 md:text-base'>Need Help?</h1>
    <p className='text-zinc-500 text-xs mt-2 md:text-sm'>Call us directly?</p>
    <p className='text-zinc-500 text-xs mt-2 md:text-sm'>+1234567892</p>
    <p className='text-zinc-500 text-xs mt-2 md:text-sm'>Need Support?</p>
    <p className='text-zinc-500 text-xs mt-2 md:text-sm'>bruce@learnaxis.com</p>
</div>
</div>
</div>
</div>
<div>
<hr className='w-full border-zinc-500 mt-3' />
<div className='h-full w-full mt-2'>
<div className='flex justify-center items-center gap-4'>
    <p className='text-gray-300 font-semibold text-sm md:text-base'>Home</p>
    <p className='text-gray-300 font-semibold text-sm md:text-base'>Course</p>
    <p className='text-gray-300 font-semibold text-sm md:text-base'>Testimonial</p>
    <p className='text-gray-300 font-semibold text-sm md:text-base'>Blog</p>

</div>
</div>
</div>
    </div>
    </>
  )
}

export default Footer