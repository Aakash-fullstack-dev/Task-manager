import React from 'react'
import { useState } from 'react';
import Yourtask from './Showtasks/Yourtask';
import Dashbord from './Dashbord';
const Taskadd = ({ taskinput, settaskinput}) => {
     const [task, settask] = useState("");
    
     const [showinput, setshowinput] = useState(false);
    
     const [dueDate, setdueDate] = useState("")

  return (
    <div>
    
    
          <div className="  h-12 flex items-start  ml-8 justify-end pt-18  pr-3 ">
    
   <div className="flex  items-center  justify-between w-full gap-6">
     <div className="flex flex-col min-w-30  ">
    <h1 className="font-semibold text-xl text-slate-700">Dashboard</h1>
    <p className="text-gray-400 ">
      Traking ongoing activites and evaluating performance trends.</p>
     </div>
   
    <div className="flex gap-3 shrink-0 whitespace-nowrap   ">
    <button className="px-6  py-3 bg-gray-200 text-gray-400 font-semibold rounded-xl
                    hover:bg-gray-400 hover:text-gray-200  hover:shadow-lg
                 active:scale-95 transition-all duration-200 h-10 flex items-center">Share Tasks</button>
      
  
      <button
        onClick={() => {
          console.log("code is working fine");
          setshowinput(true);
        }}
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl
                    hover:bg-blue-700 hover:shadow-lg
                 active:scale-95 transition-all duration-200 h-10 flex items-center"
      >
        + Add Task
      </button> </div>
     </div>
    
      
      
      {showinput && (
        <div className=" fixed inset-0 bg-black/40 backdrop-blur-sm
                        flex items-center justify-center p-4">

          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl
                          p-7 animate-[fadeIn_0.2s_ease-out]">

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Create a Task
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Add something you need to get done.
              </p>
            </div>

            <input
              type="text"
              placeholder="Enter your task..."
              value={task}
              onChange={(e) => settask(e.target.value)}
              autoFocus
              className="w-full px-4 py-3 border border-slate-300 rounded-xl
                         outline-none text-slate-700
                         placeholder:text-slate-400
                         focus:border-blue-500 focus:ring-4
                         focus:ring-blue-100 transition"
            />

          <div className="mt-4">
  <label className="block text-sm font-semibold text-slate-700 mb-2">
    Due Date
  </label>

  <input
    type="date"
    value={dueDate}
    min={new Date().toLocaleDateString()}
    onChange={(e)=>setdueDate(e.target.value)}
    
  
    className="w-full px-4 py-3 border border-slate-300 rounded-xl
               outline-none text-slate-700
               focus:border-blue-500 focus:ring-4
               focus:ring-blue-100 transition"
  />
</div>

            <div className=" flex gap-3 mt-6">

              <button
                onClick={ async () => {
                  if (task.trim() === "") return;
                  try {
                 const token = localStorage.getItem("token");

                const response = await fetch("https://task-manager-zcqh.onrender.com/api/tasks", {
                 method: "POST",
                 headers: {
                 "Content-Type": "application/json",
                 Authorization: `Bearer ${token}`
                 },
                body: JSON.stringify({
                task: task,
                priority: "medium",
                dueDate: dueDate || null
                })
                   });

                  const data = await response.json();
                  
                console.log("backend response", data)
              
                

                  if(!response.ok){
                    throw new Error( "something is wrong with the response in taskadd");
                    
                  }

                  settaskinput([...taskinput, data])
                  
                  
                  
                  settask("");
              
                  setshowinput(false)

                  } catch(error){
                    console.log("error saving task", error);
                  }
                  
                }}
                className="flex-1 px-4 py-3 bg-blue-600 text-white
                           font-semibold rounded-xl
                           hover:bg-blue-700
                           active:scale-95 transition"
              >
                Add Task
              </button>

            

              <button
                onClick={() => {
                  settask("");
                  setdueDate("")
                  setshowinput(false);
                }}
                className="flex-1 px-4 py-3 bg-slate-100 text-slate-700
                           font-semibold rounded-xl
                           hover:bg-slate-200
                           active:scale-95 transition"
              >
                Cancel
              </button>

              

            </div>
          </div>
        </div>
      )}

    </div>

    </div>
  )
}

export default Taskadd