import React from 'react'

const PreviewVideo = ({setpreviewvideo,previewvideo,lecutretitle,videourl}) => {
  console.log(videourl)
  return (
   <>
   <div className='w-[70%]  rounded border bg-white'>
    <div className='px-2 py-4 flex justify-between items-center'>
        <h1 className='text-3xl font-semibold mb-1'>Lecture:{lecutretitle}</h1>
        <div onClick={()=>setpreviewvideo(!previewvideo)} className='w-4 h-4 rounded bg-orange-400'>

        </div>
    </div>
{videourl?<video   src={videourl}></video>:<h3>loading...</h3>}
   </div>
   </>
  )
}

export default PreviewVideo