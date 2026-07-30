import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  User,
  Flag,
  CheckCircle2,
  Clock3,
  Pencil,
  Trash2,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {useParams} from "react-router-dom";
import { useState,useEffect } from "react";
import { API_URL } from "../../config/api";
import { useUsers } from "../../user/userContext";

function TaskDetails() {
const { id } = useParams();
const [loading, setLoading] = useState(true);
const [task,setTask]=useState(null);
const [error, setError] = useState("");
const token = localStorage.getItem("token");
const userId=localStorage.getItem("userId");
const navigate=useNavigate();
const {logInUser,userError,userLoading}=useUsers();
  

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/tasks/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
      console.log(data);
      setTask(data.task);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
   

  const handleDelete=async ()=>{
  try{
    const res=await fetch(`${API_URL}/tasks/${id}`,{
    method:"delete",
    headers:{
      "Content-Type":"Application/json",
      Authorization:`Bearer ${token}`,
    }
  });
  const data=res.json();
  if(res.ok){
    alert("Task Deleted.");
    navigate(-1);
  }
  }catch(err){
    setError(err);
    console.log(err);
  }
}


useEffect(() => {
  fetchTask();
}, [id]);


  if (loading) {
  return (
    <div className="min-h-screen flex justify-center items-center">
      Loading Task...
    </div>
  );
}

if (error) {
  return (
    <div className="min-h-screen flex justify-center items-center text-red-600">
      {error}
    </div>
  );
}

const ishide=logInUser._id===task.project.manager._id || logInUser.role==="owner"; 

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

     <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5 mb-4">
          <div>

            <button
              onClick={()=>navigate(-1)}
              className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700"
            >
              <ArrowLeft size={18} />
              Back to Tasks
            </button>

            <h1 className="text-4xl font-bold mt-4">
              {task.title}
            </h1>

            <p className="text-slate-500 mt-2">
              Task Details & Progress
            </p>

          </div>
  </div>

         {!ishide &&  (
           <div className="flex gap-8">
             <button 
            onClick={()=>navigate(`/admin/project/task/edit/${task._id}`)}
            className="border border-white rounded-lg bg-blue-500 text-black p-2"
            >
              Edit Task
            </button>
            <button 
            onClick={handleDelete}
            className="border border-white rounded-lg bg-red-500 text-black p-2"
            >
              Delete Task
            </button>
           </div>
         )
            }

          {/* <div className="flex gap-3">
            <Link
              to={`/tasks/edit/${task.id}`}
              className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700"
            >
              <Pencil size={18} />
              Edit
            </Link>

            <button className="bg-red-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-red-700">
              <Trash2 size={18} />
              Delete
            </button>

          </div> */}


        {/* Main */}

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* Left */}

          <div className="lg:col-span-2 space-y-8">

            {/* Description */}

            <div className="bg-white rounded-2xl shadow p-7">

              <h2 className="text-2xl font-bold mb-5">
                Description
              </h2>

              <p className="leading-8 text-slate-600">
                {task.description}
              </p>

            </div>

            {/* Progress */}

            <div className="bg-white rounded-2xl shadow p-7">

              <div className="flex justify-between mb-4">

                <h2 className="text-2xl font-bold">
                  Progress
                </h2>

                <span className="font-semibold">
                  {task.progress}%
                </span>

              </div>

              <div className="h-4 bg-slate-200 rounded-full overflow-hidden">

                <div
                  className="h-full bg-indigo-600 rounded-full"
                  style={{
                    width: `${task.progress}%`,
                  }}
                />

              </div>

            </div>


          </div>

          {/* Right */}

          <div className="space-y-6">

            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6">
                Task Info
              </h2>

              <div className="space-y-5">

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                      Status
                    </p>
                    <p className="font-semibold">
                      {task.status}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Flag className="text-red-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                      Priority
                    </p>
                    <p className="font-semibold">
                      {task.priority}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <CalendarDays className="text-indigo-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                      Due Date
                    </p>
                    <p className="font-semibold">
                      {task.dueDate?.split("T")[0] || "NA"}
                    </p>
                  </div>
                </div>
 
{task.createdBy &&   <div className="flex items-center gap-3">
                  <User className="text-blue-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                     Created By
                    </p>
                    <p className="font-semibold">
                      {task.createdBy?.name}
                    </p>
                      <p className="font-semibold">
                      {task.createdBy?.email}
                    </p>
                  </div>
                </div>
}
                <div className="flex items-center gap-3">
                  <User className="text-blue-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                      Assigned To
                    </p>
                    <p className="font-semibold">
                      {task.assignedTo.name}
                    </p>
                      <p className="font-semibold">
                      {task.assignedTo.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock3 className="text-orange-600" />
                  <div>
                    <p className="text-sm text-slate-500">
                      Created At
                    </p>
                    <p className="font-semibold">
                      {task.createdAt?.split("T")[0] || ""} <span>,On {task.createdAt?.split("T")[1].split(".")[0] || ""} O'Clock</span>
                      {/* Or const data=new Date(task.createAt);-> date.toLocalDateString(),date.toLocalTimeString() */}
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Project */}

            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-xl font-bold mb-4">
                Project  <span className="absolute inline-block font-semibold text-sm  mb-6 ml-4 border border-white rounded-lg bg-blue-300">{task.project.status}</span>
              </h2>

              <p className="text-slate-600">
                {task.project.name}
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default TaskDetails;