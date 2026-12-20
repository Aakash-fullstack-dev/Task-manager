import { useNavigate } from "react-router-dom";



const Home = () => {
  const navigate = useNavigate();
  return (

  <>

    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-700 to-cyan-500 text-white">
       
      <div className="flex justify-center pt-20">
        <button
        onClick={()=> navigate("/Task")}
          className="
            w-60 h-24 rounded-3xl  border-2 border-white  bg-white/10 backdrop-blur-md text-2xl font-bold
            shadow-xl  transition-all duration-100 hover:bg-white hover:text-blue-700 hover:scale-105 hover:shadow-2xl
          ">
          Let's start
        </button>
      </div>

      <div className="flex justify-center mt-16 px-4">
        <p
          className="
            max-w-2xl rounded-2xl  border border-white/30  bg-white/10   p-6  text-lg  leading-relaxed shadow-2xl 
          "
        >
          Hello guys, in this project you can manage your task and it will
          remind you about your task. We all have some tasks in our daily
          life, but because of laziness we forget to do them. We should know
          that small tasks can affect your life in a positive way. Let's
          become productive from now on...
        </p>
      </div>
    
    </div>
</>
  );
};

export default Home;
