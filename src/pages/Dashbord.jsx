import React from 'react'
import { useState } from 'react'

const Dashbord = () => {
  
  const  [show, setshow] = useState(true);
  const [projectshow, setprojectshow] = useState(true)


  return (
    <div className='fixed left-1 top-1 h-screen'>
        <div className=' fixed   border border-t bg-white  border-gray-200 shadow-[0_0_8px_rgba(0,0,0,0.1)]  h-171.5 w-45 rounded-l-2xl  '>
        <div className='flex justify-between'>
        
          <button className='text-white mr-4 cursor-pointer'>+</button> 
          </div>
          {show && (
             <div className='text-green-100 mt-5'>
            <ul className='flex flex-col gap-2 font-[inter] text-[14.5px] mb-3 '>
                <li className='hover:bg-gray-200 rounded-sm transition-all duration-200 ml-2 w-40 pl-2 text-gray-600'> 😀  Dashbord</li>
                <li className='hover:bg-gray-200 rounded-sm transition-all duration-200  ml-2 w-40 pl-2 text-gray-600'>😀 My Task</li>
                <li className='hover:bg-gray-200 rounded-sm transition-all duration-200  ml-2 w-40 pl-2 text-gray-600'>😀 Index</li>
                <li className='hover:bg-gray-200 rounded-sm transition-all duration-200  ml-2 w-40 pl-2 text-gray-600'>😀 Calender</li>
                <li className='hover:bg-gray-200 rounded-sm transition-all duration-200  ml-2 w-40 pl-2 text-gray-600'>😀 Report</li>
                <li  className='hover:bg-gray-200 rounded-sm transition-all duration-200  ml-2 w-40 pl-2 text-gray-600'>😀 Portfolio</li>
            </ul>
            </div>
          )}
          <div>
           
            <div className='flex justify-between'>
                <button className=' cursor-pointer text-[15px] text-slate-500 ml-2 pr-25 ' 
                   onClick={()=>{
                    setprojectshow(true)
                    console.log("project component is working fine")
                    {projectshow && (
                      setprojectshow(false)
                    )}
                   }}>Project</button>
                <button className='text-white mr-4'>+</button>
            </div>

            {projectshow && (
                <div className='text-white'>
              <ul className='flex flex-col gap-3 font-[inter] text-[13.5] mb-3 mt-5'>
               <li className='hover:bg-gray-200 rounded-sm transition-all duration-150 ml-2 w-40 pl-2 text-gray-700'>Product Management </li>
               <li className='hover:bg-gray-200 rounded-sm transition-all duration-150 ml-2 w-40 pl-2 text-gray-700'>Project Manager</li>
               <li className='hover:bg-gray-200 rounded-sm transition-all duration-150 ml-2 w-40 pl-2 text-gray-700'>Netflix RE website</li>
              </ul>
            </div>
            )}

            <div className='flex justify-between'>
              <button className='cursor-pointer text-[15px] text-slate-500 ml-2 pr-25'>Team</button>
              <button className='text-white mr-4'>+</button>
            </div>

              <div className='text-white'>
              <ul className='flex flex-col gap-3 font-[inter] text-[13.5] mb-8 mt-5'>
               <li className='hover:bg-gray-200 rounded-sm transition-all duration-150 ml-2 w-40 pl-2 text-gray-600'>All Team </li>
               <li className='hover:bg-gray-200 rounded-sm transition-all duration-150 ml-2 w-40 pl-2 text-gray-600'>product team</li>
               </ul>
            </div>

            <div className=' fixed flex flex-col items-start font-sans text-sm font-medium  gap-2  text-white mt-15'>
              <button className=' pr-20 ml-2 pl-2 rounded-md hover:bg-gray-200 text-gray-600'>Invite team</button>
              <button className=' pr-25.5 ml-2 pl-2 rounded-md hover:bg-gray-200 text-gray-600'>Support</button>
              <button className=' pr-25.5 ml-2 pl-2 rounded-md hover:bg-gray-200 text-gray-600'>Settings</button>
            </div>


            </div>  
        </div>
    </div>
  )
}

export default Dashbord