import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {useParams} from "react-router-dom";
import { useState,useEffect } from "react";
import { API_URL } from "../../config/api";
import { useUsers } from "../../user/userContext";
import { ArrowLeft,Save } from "lucide-react";

function EditTask() {
  const { taskId } = useParams();
const [error, setError] = useState("");
const token = localStorage.getItem("token");
const userId=localStorage.getItem("userId");
const {logInUser,userError,userLoading}=useUsers();
const [users,setUsers]=useState([]);

const navigate=useNavigate();

  const [loading, setLoading] = useState(true);

  const [task, setTask] = useState({
    title: "",
    description: "",
    project: "",
    assignedTo: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  const fetchTask = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/tasks/${taskId}`,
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
      setTask({
  ...data.task,
  assignedTo: data.task.assignedTo?._id || "",
});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
   


useEffect(() => {
  fetchTask();
}, [taskId]);


const fetchTeams = async (id) => {
  console.log(id);
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/teams/project/${id}`,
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
      setUsers(data.teams[0].members);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

useEffect(()=>{
  if(!task.project?._id) return;
fetchTeams(task.project?._id);
},[task.project?._id]);

const  handleChange=(e)=>{
  const {name,value}=e.target;
 setTask((prev)=>({
  ...prev,[name]:value
 })) 
} 

const handleSubmit=async (e)=>{
  e.preventDefault();

  const updatedTask={
   title:task.title,
    description:task.description,
    project: task.project._id,
    assignedTo:task.assignedTo,
    priority:task.priority,
    status: task.status,
    dueDate: task.dueDate, 
  }
  console.log(updatedTask);
  try{
    const res=await fetch(`${API_URL}/tasks/${taskId}`,{
    method:"PUT",
    headers:{
      "Content-Type":"Application/json",
      Authorization:`Bearer ${token}`,
    },
    body:JSON.stringify(updatedTask)
  });
  const data=res.json();
  if(res.ok){
    navigate(-1);
  }
  }catch(err){

    console.log(err);
  }
}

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

console.log(users);

  return (
    <section className="min-h-screen bg-slate-100 py-10">

      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Edit Task
            </h1>

            <p className="text-slate-500 mt-2">
              Update task details.
            </p>

          </div>

          <Link
            to="/admin/tasks"
            className="flex items-center gap-2 bg-white px-5 py-3 rounded-xl shadow hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
        >

          {/* Title */}

          <div>

            <label className="font-semibold">
              Task Title
            </label>

            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>

          {/* Description */}

          <div>

            <label className="font-semibold">
              Description
            </label>

            <textarea
              rows="5"
              name="description"
              value={task.description}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>

          {/* Project */}

          <div>

            <label className="font-semibold">
              Project
            </label>

            <input
              type="text"
              name="project"
             value={task.project?.name || ""}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />

          </div>

          {/* Assigned */}

          <div className="grid md:grid-cols-2 gap-3 mt-3">
                   <select
    name="assignedTo"
    value={task.assignedTo || ""}
    onChange={handleChange}
>
    {users.map((employee) => (
        <option
            key={employee._id}
            value={employee._id}
        >
            {employee.name}
        </option>
    ))}
</select>
              </div>

          {/* Dropdowns */}

          <div className="grid md:grid-cols-3 gap-6">

            <div>

              <label className="font-semibold">
                Priority
              </label>

              <select
                name="priority"
                value={task.priority}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl px-4 py-3"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>

            </div>

            <div>

              <label className="font-semibold">
                Status
              </label>

              <select
                name="status"
                value={task.status}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl px-4 py-3"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

            </div>

            <div>

              <label className="font-semibold">
                Due Date
              </label>

              <input
                type="date"
                name="dueDate"
                value={task.dueDate? task.dueDate.split("T")[0]:""}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl px-4 py-3"
              />

            </div>

          </div>

          {/* Button */}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl flex justify-center items-center gap-3 font-semibold transition"
          >
            <Save size={20} />
            Update Task
          </button>

        </form>

      </div>

    </section>
  );
}

export default EditTask;



