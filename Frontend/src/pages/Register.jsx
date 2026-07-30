import { useState } from "react";
import { API_URL } from "../config/api";
import {useNavigate} from "react-router-dom"
import TextLoader from "../component/common/TextLoader";
import { Check, Heading4 } from "lucide-react";

function Register() {
   const [name,setUsername] =useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [message,setMessage]=useState("");
    const [loading,setLoading]=useState(false);
    const [check,setCheck]=useState(false);
    const [inviteCode,setInviteCode]=useState("");

 const navigate = useNavigate();
 const handleNavigate = ()=>{
  const fetchProject = async () => {
    try {
      setLoading(true);
      const token=localStorage.getItem("token");
      const res = await fetch(
        `${API_URL}/projects/inviteCode/${inviteCode}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      console.log(data);
      if (!res.ok) {
        throw new Error(data.message);
      }
    navigate(`/admin/projects/${data.project[0]._id}`)
    } catch (err) {
    console.log(err);
    } finally {
      setLoading(false);
    }
  };
  fetchProject();
  }

    const handleSubmit = async (e) =>{
           if(!navigator.onLine){
        setMessage("🌐 Please connect to the internet.");
        return;
      }
       e.preventDefault();
       setLoading(true);
       setMessage("wait");

      try{
      const response=await fetch(`${API_URL}/auth/register`,{
         method:"POST",
     headers: { "Content-Type": "application/json" },
        body: JSON.stringify({name, email, password ,inviteCode}),
      });

const data = await response.json();
console.log("Status:", response.status);
console.log("Response:", data);

if(response.ok){
  localStorage.setItem("token", data.token);
  localStorage.setItem("userId", data.user.id);
  setMessage("Registered successfully!");
  if(data.user.role==="owner"){
      navigate(`/admin/workspaceList`);
    }
    else{
      handleNavigate(data.user.inviteCode);
    }
} else {
  setMessage(data.message);
}
    } catch (err) {
     if(!navigator.onLine){
        setMessage("🌐 Please connect to the internet.");
      }
      else {
      setMessage("Something went wrong. Please try again.");
      }
            setLoading(false);
          setMessage(err);
      console.log(err);
    }
  };




    return (  
       <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold text-center mb-2">
            Create Account 
          </h1>
          <p className="text-center text-gray-500 mb-6">
               Sign up to get started
          </p>

       <form className="space-y-4"  onSubmit={handleSubmit}>
        <div>
          <label className="block mb-l font-medium">
            Full Name
          </label>
        </div>
        <input    className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
         type="text"
          name="name" 
          id="name"
           onChange={(e)=>{setUsername(e.target.value)}} required/>
         <div>
          <label className="block mb-l font-medium">
            Email
          </label>
         </div>
        <input 
         className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        type="email" name="email" id="email"  onChange={(e)=>{setEmail(e.target.value)}}  />
        <div>
          <label className="block mb-l font-medium">
           Create Password
          </label>
        </div>
        <input
         className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        type="password" name="password" id="password" onChange={(e)=>{setPassword(e.target.value)}}  />

         <input
        type="checkbox" onClick={(e)=>setCheck(true)}  /> <span className="ml-1">Member</span>

        {check && <div>
            <div>
        <label className="block mb-l font-medium">
          Invite Code
        </label>
        </div>
        <input
         className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500"
        type="text" name="inviteCode" id="inviteCode" onChange={(e)=>{setInviteCode(e.target.value)}} />
          </div>}
          <br />
           {loading?<TextLoader text={message}/>:message}
          <br />
           <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">Submit</button>
       </form>
         
        <p className="text-center mt-4 text-gray-600">
           Already have an account?
          <a href="/login" className="text-blue-500 ml-1 font-medium">
            Login
          </a>
        </p>
         </div>
       </div> 
    );
  }

export default Register;
