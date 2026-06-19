import React, { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";

function Register() {
  const {signup}=useContext(AuthContext);
  const [creds,setCreds]=useState({
    name:"",
    email:"",
    password:""
  })
  const handleChange=(e)=>{
    setCreds({...creds,[e.target.name]:e.target.value})
  }
  const handleRegister=(e)=>{
    e.preventDefault();
    signup(creds.name,creds.email,creds.password);
  }
  return (
    <div>
      <div className="h-[50vh] min-h-[650px] border-8 border-[#003366]  sm:max-w-[500px] w-[100vw] min shadow-2xl mx-auto mt-[10vh]">
        <form action="" className="w-full h-[100%] flex flex-col items-center">
          <div className="mt-5 mb-20 font-bold text-2xl">BECOME MEMBER</div>
          <input
            className="ml-5 my-5 h-[10%] p-2 w-[80%] bg-[#dddddd] border-1"
            placeholder="Name"
            name="name"
            id='name'
            onChange={handleChange}
          />
          <input
            type="email"
            className="ml-5 my-5 h-[10%] p-2 w-[80%] bg-[#dddddd] border-1"
            placeholder="Email"
            name="email"
            id='email'
            onChange={handleChange}
          />
          <input
            type="password"
            className="ml-5 h-[10%] my-5 w-[80%] p-2 bg-[#dddddd] border-1"
            placeholder="Password"
            name="password"
            id='password'
            onChange={handleChange}
          />
          <button type="submit" onClick={handleRegister} className="ml-5 h-[10%] mt-10 w-[80%] p-2 bg-[#003366] transition-transform duration-300 hover:scale-105 hover:cursor-pointer border-1 text-white text-center">SIGN IN</button>
          <div className="mt-4">Already a member? <a href="/login" className="text-blue-800 underline">Sign In</a></div>
        </form>
      </div>
    </div>
  );
}

export default Register;
