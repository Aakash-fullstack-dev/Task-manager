
import { FileText, Search, ChevronsUpDown } from 'lucide-react'         
import { useState } from 'react'

const Yourtask = ({ taskinput, settaskinput , setdeleteTask , } ) => {

  const [editingTask, seteditingTask] = useState(null)
  const [editform, seteditform] = useState({
    task: "",
    priority: "meadium",
    assignedTo: "",
    dueDate: "",
    status: "pending"
  })

  const [search, setsearch] = useState("")




const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `https://task-manager-zcqh.onrender.com/api/tasks/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to delete task");
      return;
    }

    settaskinput((prevTasks) =>
      prevTasks.filter((task) => task._id !== id)
    );

    setdeleteTask((prevCount) => prevCount + 1);

    console.log("Task deleted successfully", data);

  } catch (error) {
    console.error("Delete error:", error);
  }
};



  

  const openedit = (item) => {
   console.log("editing", item)

   seteditingTask(item)

   seteditform({
    task: item.task,
    priority: item.priority,
    assignedTo: item.assignedTo,
    dueDate: item.dueDate,
    status: item.status
   })

  }


const handleEdit = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `https://task-manager-zcqh.onrender.com/api/tasks/${editingTask._id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editform)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to update task");
      return;
    }

    // Update the task in React state
    settaskinput((prevTasks) =>
      prevTasks.map((task) =>
        task._id === data._id ? data : task
      )
    );

    seteditingTask(null);

    console.log("Updated task:", data);

  } catch (error) {
    console.error("Edit error:", error);
  }
};


console.log("All tasks:", taskinput);



  const filtertask = taskinput.filter((item)=> item.task.toLowerCase().includes(search.toLowerCase()))




  
  return (

    <div className='  items-end ml-7 mt-4 '>
    
      <div className='  border-gray-300  border-2 min-h-40 mr-1 rounded-2xl  max-w-336  '>
       
       <div className='flex justify-between'>
        <div>
          <div className='flex gap-1.5 ml-3 mt-3'>
            <div className='border p-0.5 rounded-md border-gray-300'> 
            <FileText size={20} className=' text-gray-600 w-7 rounded-md  bg-white mt-0.5' />
             </div>
            <p className='font-bold text-slate-600'>Task List</p></div>
        </div>

        <div className=' flex  items-center h-7 mt-3   gap-0.5  border border-gray-300 w-50 rounded-lg pl-2.5
         bg-white transition-all duration-300 focus-within:w-53 focus-within:border-red-600 focus-within:ring-2
          focus-within:ring-blue-100 mr-20'>
         <Search
        size={16}
        strokeWidth={2}
        className="text-gray-500 shrink-0 mt-1"
      />

      <input
        type="text"
        value={search}
        onChange={(e)=> setsearch(e.target.value)}
        placeholder="Search"
        className="outline-none w-full"
        
      />

      
      </div>
    
      </div>
      
      {/* category */}

   {/* Header */}
<div className="grid grid-cols-7 border-b border-gray-300 mt-5 h-8 px-3 ml-11 mr-11">
  <div className="flex items-center text-gray-500 font-serif text-sm">
    <p>Task Name</p>
    <ChevronsUpDown size={18} />
  </div>

  <p className="text-gray-500 font-serif text-sm">Priority</p>
  <p className="text-gray-500 font-serif text-sm">Started Date</p>
  <p className="text-gray-500 font-serif text-sm">Assigned To</p>
  <p className="text-gray-500 font-serif text-sm">Due Date</p>
  <p className="text-gray-500 font-serif text-sm">Status</p>
</div>


{/* Task rows  */}
 <div>

  {filtertask.length === 0 ? (
    <p className="text-center text-gray-500 p-4">No tasks found</p>
  ): (filtertask.map((item, index) => (
    <div
      key={index}
      className="grid grid-cols-7   border-b border-gray-300 text-md text-gray-700 min-h-10 items-center px-3 ml-11 mr-11"
    >
      <div className="flex items-center">
        <p className="truncate">{item.task}</p>
      </div>

      <p>{item.priority}</p>
      <p>{new Date(item.startedDate).toLocaleDateString()}</p>
      <p>{item.assignedTo}</p>
      <p>{item.dueDate ? new Date(item.dueDate).toLocaleDateString()  : "Not set"}</p>
      <p>{item.status}</p>

      <div className='flex  gap-16'>
        <button className='border rounded-md px-2 bg-blue-400 text-white cursor-pointer hover:bg-gray-500 active:bg-blue-500'
        onClick={()=>{openedit(item)}}
        >Edit</button>
        <button  className='border rounded-md px-2 bg-orange-400 text-white cursor-pointer hover:bg-yellow-500 active:bg-orange-500'
        onClick={()=>{
          handleDelete(item._id)
        
        
        }}
        >Delete</button>
      </div>

 


<button
  className="border rounded-md px-2 bg-green-500 text-white"
  
onClick={async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `https://task-manager-zcqh.onrender.com/api/tasks/${item._id}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to complete task");
      return;
    }

    // Update the task in React state
    settaskinput((prevTasks) =>
      prevTasks.map((task) =>
        task._id === data._id ? data : task
      )
    );

  } catch (error) {
    console.log("Could not complete task:", error);
  }
}}

>
  Complete
</button>


      
      
    </div>
     
)))}
  
  
</div>




{/* Edit Task Form */}
{editingTask && (
  <div className="border rounded-xl p-5 m-5 bg-gray-50">
    <h2 className="text-xl font-bold mb-4">
      Edit Task
    </h2>

    <input
      type="text"
      placeholder="Enter task name"
      className="border rounded p-2 w-full mb-3"
      value={editform.task}
      onChange={(e) =>
        seteditform({ ...editform, task: e.target.value })
      }
    />

    <select
      className="border rounded p-2 w-full mb-3"
      value={editform.priority}
      onChange={(e) =>
        seteditform({ ...editform, priority: e.target.value })
      }
    >
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </select>

    <input
      type="text"
      placeholder="Assigned to"
      className="border rounded p-2 w-full mb-3"
      value={editform.assignedTo}
      onChange={(e) =>
        seteditform({ ...editform, assignedTo: e.target.value })
      }
    />

    <input
      type="date"
      className="border rounded p-2 w-full mb-3"
      value={editform.dueDate ? String(editform.dueDate).slice(0, 10) : ""}
      onChange={(e) =>
        seteditform({ ...editform, dueDate: e.target.value })
      }
    />

    <select
      className="border rounded p-2 w-full mb-3"
      value={editform.status}
      onChange={(e) =>
        seteditform({ ...editform, status: e.target.value })
      }
    >
      <option value="pending">Pending</option>
      <option value="in progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>

    <button
      className="bg-blue-500 text-white rounded px-4 py-2 mr-2"
      onClick={()=>{handleEdit()}}
    >
      Save Changes
    </button>

    <button
      className="bg-gray-400 text-white rounded px-4 py-2"
      onClick={() => seteditingTask(null)}
    >
      Cancel
    </button>
  </div>
)}

   



      </div>
      
        </div>

        
    
  
  )
}


export default Yourtask