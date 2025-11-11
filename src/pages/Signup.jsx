import React from "react";
import { useState } from "react";
import { Key, Mail, User } from "lucide-react";
import { createUserWithEmailAndPassword,signInWithPopup } from "firebase/auth";
import { db,auth, googleProvider } from "../firebase";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { Link } from "react-router-dom";



const Signup = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",

  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  const handleSubmit = async (e) => {

    e.preventDefault();

  try { 
      const userData = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );//create the user document with the specified email and password
      const user = userData.user;



      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: form.name,
        email: form.email,
        createdAt:serverTimestamp(),
      });//store additional user information in Firestore
      alert("User signed up successfully!");
      console.log("User signed up:", user); 
      
  }
  
    catch(error) {
      console.error("Error signing up:", error);
    }
  }

  const handleGoogle=async()=>{
   try{
    const data = await signInWithPopup(auth,googleProvider);

    console.log(data);
    const user = data.user;

    const ref = doc(db,"user",user.uid);

    const already = await getDoc(ref);

    if(!already.exists) 
      {
       await setDoc(ref,{
        name: user.displayName,
        email:user.email,
        uid:user.uid,
        createdAt:serverTimestamp()
       })
    }
    alert("google signup successful")
   }
   catch(err) 
   {
    console.log("Error happened",err.message);
   }
  }
  
  return (
    <div className="bg-gradient-to-br from-yellow-200 to-white min-h-screen px-6 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-4xl md:text-2xl text-gray-800 mb-6 font-bold text-center">
          Create Account </h2>



          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

            
            <div className="">
              <label className="md:text-sm md:text-md font-semibold">Name:</label>
              <div className="flex item-center  mt-2 border rounded-md focus-within:ring-2 ring-yellow-300">
                <User size={26} className="m-2"/>
                <input type="text" 
                className="px-3 py-2  outline-none w-full"
                placeholder="Enter your name"
                name="name"
                value={form.name}
                onChange={handleChange}
                />
              </div>
            </div><div className="">
              <label className="md:text-sm md:text-md font-semibold">Email:</label>
              <div className="flex gap-2 item-center  mt-2 border rounded-md focus-within:ring-2 ring-yellow-300">
                <Mail size={26} className="m-2"/>
                <input type="text" 
                className="px-4 py-2 bg-gray-50 outline-none w-full"
                placeholder="Enter your email "
                name="email"
                value={form.email}
                onChange={handleChange}
                />
              </div>
            </div><div className="">
              <label className="md:text-sm md:text-md font-semibold">Password:</label>
              <div className="flex gap-2 item-center  mt-2 border rounded-md focus-within:ring-2 ring-yellow-300">
                <Key size={26} className="m-2"/>
                <input type="text" 
                className="px-4 py-2 bg-gray-50 outline-none w-full"
                placeholder="Enter your password"
                name="password"
                value={form.password}
                onChange={handleChange}/>
              </div>
            </div>
            <button type="submit"
            className="px-4 py-2 bg-yellow-300 rounded-xl shadow-lg  font-semibold text-lg w-full mt-6 hover:bg-yellow-400">Signin</button>
          </form>
          <button type="submit"
            className="px-4 py-2 bg-red-300 rounded-xl shadow-lg  font-semibold text-lg w-full mt-6 hover:bg-red-400" onClick={handleGoogle}>SignUp with Google</button>
             <p className="text-center text-md mt-8">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-500 text-semibold hover:text-blue-500 ">Login</Link>
      </p>
      </div>
     
    </div>
  );
};

export default Signup;