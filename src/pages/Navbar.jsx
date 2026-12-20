
import { Search, UserRoundPlus, CircleHelp, Settings, User } from "lucide-react";
import profile from "../assets/profile.jpg"
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
return (
< >
 
  <div className=" mt-1  h-12 ml-46   border border-t border-gray-200 shadow-[0_-2px_8px_-2px_rgba(0,0,0,0.1)] rounded-tr-2xl flex items-center justify-between px-4 bg-white ">

    <div className="flex items-center  gap-0.5 ml-4 border border-gray-300 w-50 rounded-lg pl-2.5 bg-white transition-all duration-300 focus-within:w-55 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">

      <Search
        size={16}
        strokeWidth={2}
        className="text-gray-500 shrink-0"
      />

      <input
        type="text"
        placeholder="Search"
        className="outline-none w-full"
      />

    </div>


  
  
  
 <div className="flex flex-row items-center mr-6">
  
  <div className=" p-2 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors duration-100 ">
    <UserRoundPlus
    size={20}
      className=" text-gray-600 "
      onClick={()=>navigate('/Information')}
    />
  </div>

  <div className="p-2 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors duration-100">
    <CircleHelp
      size={20}
      className="text-gray-600"
      onClick={()=>navigate('/About')}
    /> </div>


  <div className="p-2  rounded-lg hover:bg-gray-200 mr-6 active:bg-gray-300 transition-colors duration-100">
    <Settings
      size={20}
      className="text-gray-600"
      onClick={()=>navigate('/Settings')}
    />
  </div>
  
   <div className="shrink-0">
    <img src={profile} alt="profile" className=" h-8 w-8 rounded-full  border-3 border-yellow-300 hover:w-10 hover:h-10 hover:ml-5 hover:mb-0.5 active:w-9 active:h-9  transition-all duration-100  " />
   </div>
   </div>
</div>

</>

);
};


export default Navbar
