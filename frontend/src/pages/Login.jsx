import React, { useContext, useState } from "react";
import AuthState from "../context/AuthState";
import AuthContext from "../context/AuthContext";

function Login() {
  const {login}=useContext(AuthContext)
  const [creds,setrCreds]=useState({
    email:"",
    password:"",
  });
  const handleChange=(e)=>{
    setrCreds({...creds,[e.target.name]:e.target.value})
  }
  const handleLogin=(e)=>{
    e.preventDefault();
    login(creds.email,creds.password);

  }
  return (
    <div>
      <div className="h-[50vh] min-h-[600px] border-8 border-[#003366]  sm:max-w-[500px] w-[100vw] min shadow-2xl mx-auto mt-[10vh] mb-20">
        <form action="" className="w-full h-[100%] flex flex-col items-center">
          <div className="mt-5 mb-20 font-bold text-2xl">SIGN IN</div>
          <input
            type="email"
            className="ml-5 my-5 h-[10%] p-2 w-[80%] bg-[#dddddd] border-1"
            placeholder="Email"
            name="email"
            id="email"
            onChange={handleChange}
          />
          <input
            type="password"
            className="ml-5 h-[10%] my-5 w-[80%] p-2 bg-[#dddddd] border-1"
            placeholder="Password"
            name="password"
            id="password"
            onChange={handleChange}
          />
          <button onClick={handleLogin} type="submit" className="ml-5 h-[10%] mt-10 w-[80%] p-2 bg-[#003366] transition-transform duration-300 hover:scale-105 hover:cursor-pointer border-1 text-white text-center">SIGN IN</button>
          <div className="mt-4">Not a member? <a href="/register" className="text-blue-800 underline">Become Member</a></div>
        </form>
      </div>
    </div>
  );
}

export default Login;
