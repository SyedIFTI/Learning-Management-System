import React from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
const Accordian = ({course}) => {
  return (
   <>
{course?.subjects.map((subject, subjectIndex) => (
  <Accordion
    key={subject._id}
    type="single"
    collapsible
    className="px-2 border-t border-b my-4"
  >
    <AccordionItem value={`subject-${subjectIndex}`}>
      <AccordionTrigger className="text-2xl hover:no-underline cursor-pointer">
        {subject.title}
      </AccordionTrigger>

      <AccordionContent>
        {/* Chapters Accordion inside subject */}
        <Accordion type="single" collapsible className="ml-4 border-l-1 px-2 border-orange-200">
          {subject.chapters.length>0?subject.chapters.map((chapter, chapterIndex) => (
            <AccordionItem key={chapter._id} value={`chapter-${chapterIndex}`}>
              <AccordionTrigger className="text-xl hover:no-underline cursor-pointer">
                {chapter.chapterTitle}
              </AccordionTrigger>

              <AccordionContent className="ml-4 space-y-2">
                {/* Lectures inside chapter */}
                {chapter.lectures.length > 0 ? (
                  chapter.lectures.map((lecture) => (
                    <div key={lecture._id} className="p-2 border rounded bg-orange-50">
                   <div className='flex justify-between items-center'>
                       <h4 className="font-semibold">{lecture.lectureTitle}</h4>
                      {/* <p className="text-sm text-gray-600">{lecture.lectureDescription}</p> */}
                      {/* <video controls src={lecture.lectureVideo} className="w-full mt-2 rounded" /> */}
                      <p className="text-xs mt-1 text-gray-400">
                        Duration: {lecture.videoDuration} mins
                      </p>
                      {lecture.isPreview?"Preview video":""}
                   </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 italic">No lectures available</p>
                )}
              </AccordionContent>
            </AccordionItem>
          )):"No Chapters are available"}
        </Accordion>
      </AccordionContent>
    </AccordionItem>
  </Accordion>
))}
 
   </>
  )
}

export default Accordian