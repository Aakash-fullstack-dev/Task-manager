import React from 'react'

import { FileText, ArrowUpRight } from 'lucide-react'
const Taskcount = ({taskcount, completetask, deleteTask}) => {
  return (
    
<div>
    
    <div className='border  bg-white  mt-23  h-87 min-w-2/3 shrink-0 rounded-2xl ml-7 border-gray-300  '>
        <div className=' grid grid-cols-2 gap-2 mt-1 ml-1 mr-1  h-[60%] '>
            <div className='  h-29.5 rounded-2xl mb-1 bg-blue-50'>
             
             <div className='flex gap-2 ml-6 mt-2 '>
                <FileText size={20} className=' text-gray-400 w-7 rounded-md bg-white mt-0.5' />
                <p className='font-bold text-slate-600'>Total tasks</p>
             </div>
            
            <div className='flex mt-2  ml-5 gap-2'>
                <p className='text-2xl font-bold text-slate-700'>{taskcount}</p>
                <div className='flex mt-2   border border-gray-200 h-6 bg-blue-100 text-blue-600 rounded-md text-sm'>
                    <ArrowUpRight />
                    <p className='font-semibold '>20%</p>
                </div>
            
            </div>

            <p className='text-gray-400 mt-2 ml-5 '>this your total task</p>



            </div>

             <div className='  h-29.5  rounded-2xl mb-1 bg-lime-50 '>
                 <div className='flex gap-2 ml-6 mt-2 '>
                <FileText size={20} className=' text-gray-400 w-7 rounded-md bg-white mt-0.5' />
                <p className='font-bold text-slate-600'>Overdue Tasks</p>
             </div>
            
            <div className='flex mt-2  ml-5 gap-2'>
                <p className='text-2xl font-bold text-slate-700'>25</p>
                <div className='flex mt-2   border border-gray-200 h-6 bg-blue-100 text-blue-600 rounded-md text-sm'>
                    <ArrowUpRight />
                    <p className='font-semibold '>20%</p>
                </div>
            
            </div>

            <p className='text-gray-400 mt-2 ml-5 '>this your overdue tasks</p>


             </div>
              <div className='  rounded-2xl h-29.5  mb-1 bg-green-50 '>
                  <div className='flex gap-2 ml-6 mt-2 '>
                <FileText size={20} className=' text-gray-400 w-7 rounded-md bg-white mt-0.5' />
                <p className='font-bold text-slate-600'>Deleted tasks</p>
             </div>
            
            <div className='flex mt-2  ml-5 gap-2'>
                <p className='text-2xl font-bold text-slate-700'>{deleteTask}</p>
                <div className='flex mt-2   border border-gray-200 h-6 bg-blue-100 text-blue-600 rounded-md text-sm'>
                    <ArrowUpRight />
                    <p className='font-semibold '>20%</p>
                </div>
            
            </div>

            <p className='text-gray-400 mt-2 ml-5 '>this is your open tasks</p>

              </div>
               <div className='  rounded-2xl h-29.5 mb-1 bg-orange-50 '>
                <div className='flex gap-2 ml-6 mt-2 '>
                <FileText size={20} className=' text-gray-400 w-7 rounded-md bg-white mt-0.5' />
                <p className='font-bold text-slate-600'>Complete tasks</p>
             </div>
            
            <div className='flex mt-2  ml-5 gap-2'>
                <p className='text-2xl font-bold text-slate-700'>{completetask}</p>
                <div className='flex mt-2   border border-gray-200 h-6 bg-blue-100 text-blue-600 rounded-md text-sm'>
                    <ArrowUpRight />
                    <p className='font-semibold '>20%</p>
                </div>
            
            </div>

            <p className='text-gray-400 mt-2 ml-5 '>this is complete tasks</p>
               </div>
               
        </div>

        
    </div>
    </div>
  )
}

export default Taskcount