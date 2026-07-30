import { createContext,useContext,useEffect,useState,useCallback } from "react";

const userContext=createContext(null);
import { API_URL } from "../config/api";


export function UserProvider({children}){

const token=localStorage.getItem("token");
const workspace=localStorage.getItem("workspace");
const [logInUser,setLogInUser]=useState(null);
const [users,setUsers]=useState(null);
const[userLoading,setLoading]=useState(false);
const [userError,setError]=useState("");
const userId=localStorage.getItem("userId");


  const fetchUsers=async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/user/workspace/${workspace}`,
        {
          headers: {
            "Content-Type":"Application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      console.log(data.users);
      if (!res.ok) {
        throw new Error(data.message);
      }

      setUsers(data.users);
      setLogInUser(data.users.find(u=>u._id===userId))
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

useEffect(() => {
  fetchUsers();
}, [userId]);

const ishide=logInUser?.role==="owner";
const isOwner=logInUser?.role==="owner";
return(
    <userContext.Provider value={{logInUser,users,userLoading,userError,ishide,isOwner}}>
        {children}
    </userContext.Provider>
)
}

export const useUsers=()=>{
    return useContext(userContext);
}