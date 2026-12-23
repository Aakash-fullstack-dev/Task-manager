import { useState, useEffect } from "react"; 
import Dashbord from "./Dashbord"; 
import Navbar from "./Navbar";
import Taskcount from "./Leftdashbord/Taskcount"; 
import Taskadd from "./Taskadd"; 
import Yourtask from "./Showtasks/Yourtask"; 
import { ReceiptEuroIcon } from "lucide-react";
import TimeTracker from "./Timer/TimerTraker";
 
const Task = () => { 
  
  const [taskinput, settaskinput] = useState([])
  const [deleteTask, setdeleteTask] = useState(0)
  
  const completetask=(taskinput.filter((item)=> item.status === "completed").length)

  console.log("complete task",completetask)
  
   const taskcount = taskinput.length 
    
  useEffect (() =>{
    const getTasks = async () => {
      
    const token = localStorage.getItem("token")

    const response = await fetch("https://task-manager-zcqh.onrender.com/api/tasks",{
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();

    if(!response.ok){
      console.log("Error fetching data", data.message);
      ReceiptEuroIcon
    }

      console.log("Task from mongodb", data)

      settaskinput(Array.isArray(data) ? data : []);
      
    }
    getTasks()
  }, [])
   
 
  return ( 
    <> 
    <div className="min-h-screen h-full w-full bg-slate-100" > 
    
    <div className=" ml-46"> 
     
    <div className=" fixed right-1 left-0  rounded-t-lg bg-slate-100  "> 
    <Navbar /> 
    </div> 
 
<div className="bg-white"> 
    <Dashbord  />  
    </div> 
 
    <div className="min-h-[170px]"> 
      <Taskadd taskinput={taskinput} settaskinput={settaskinput} /> 
    </div> 
 
 <div className="flex gap-4 items-start ">
<div className="flex w-full gap-4 items-start">

  <div className="w-1/2 min-w-0">
    <Taskcount
      taskcount={taskcount}
      completetask={completetask}
      deleteTask={deleteTask}
    />
  </div>

  <div className="w-1/2 min-h-0 ">
    <TimeTracker />
  </div>

</div>

</div>
       </div> 
      
       <div className="mb-1 ml-46"> 
         <Yourtask taskinput={taskinput} setdeleteTask={setdeleteTask} settaskinput={settaskinput}  /></div> 
         
      </div> 
 
       
 
    </> 
  ); 
}; 
 
export default Task; 
 