
import React, { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await fetch(
      "https://task-manager-zcqh.onrender.com/api/auth/signup",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email: email,
          password: password
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert(data.message);

    setEmail("");
    setPassword("");

  } catch (error) {

    console.log(error);
    alert("Cannot connect to backend");

  }

};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">

      <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 shadow-sm">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 underline">
            Welcome 
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Sign up to create your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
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

          {/* Password */}
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">
                Password
              </label>

            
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

          {/* Remember me */}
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

          {/* Submit */}
          <button
            type="submit"
            
            className="w-full h-12 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition duration-200"
          >
            Sign up
          </button>

        </form>

        {/* Signup */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Don't have an account?{" "}
          <a href="/" className="text-blue-600 font-medium hover:underline">
            Login account
          </a>
        </p>

      </div>
    </div>
  );
};

export default Signup;
