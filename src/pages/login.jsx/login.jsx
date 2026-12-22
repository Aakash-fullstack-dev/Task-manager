
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate()

  

 const handleSubmit = async (e) => {
   e.preventDefault();

   try{
   
    const response = await fetch("https://task-manager-zcqh.onrender.com/api/auth/login",
      {
      method: "POST", 
        headers: {
          "content-type": "application/json"
        },

        body: JSON.stringify({
          email: email,
          password: password
        })
      }
    );

    const data = await response.json();

    if (!response.ok){
      alert(data.message)
      return;
    }

    localStorage.setItem("token", data.token)
    
    alert("Login successful")

    navigate("/Task")

  } catch (error) {
    console.log(error)
    alert("cannot connect to backend")
  }
 } 


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 shadow-sm">

        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 underline">
            Welcome back
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Login to continue to your account
          </p>
        </div>

        
        <form onSubmit={handleSubmit} className="space-y-5">

        
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-12 px-4 border border-gray-300 rounded-lg outline-none text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

      
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>

              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-12 px-4 border border-gray-300 rounded-lg outline-none text-sm transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

      
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="remember"
              className="accent-blue-600"
            />

            <label htmlFor="remember" className="text-sm text-gray-600">
              Remember me
            </label>
          </div>

      
          <button
            type="submit"
            className="w-full h-12 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>

        </form>

      
        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 font-medium hover:underline">
            Signup  
          </a>
        </p>

      </div>
    </div>
  );
};

export default Login;
