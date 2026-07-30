import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  FolderKanban,
  ListTodo,
  Users,
  Pencil,
  Trash2,
  Plus,
  Eye,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {useParams} from "react-router-dom";
import { useState,useEffect } from "react";
import { API_URL } from "../../config/api";
import { useUsers } from "../../user/userContext";

function ProjectDetails() {
const { id } = useParams();
const [project, setProject] = useState(null);
const [loading, setLoading] = useState(true);
const [tasks,setTasks]=useState(null);
const [teams,setTeams]=useState(null);
const [error, setError] = useState("");
const token = localStorage.getItem("token");
const userId=localStorage.getItem("userId");
const navigate=useNavigate();
const {logInUser,isOwner,userError,userLoading}=useUsers();
  
 useEffect(() => {
  
  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/projects/${id}`,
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

      setProject(data.projects);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchProject();
}, [id]);



const fetchTeams = async () => {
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
      console.log(data);
      setTeams(data.teams);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/tasks/project/${id}`,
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
      setTasks(data.tasks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
   

  const handleDelete=async ()=>{
  try{
    const res=await fetch(`${API_URL}/projects/${id}`,{
    method:"delete",
    headers:{
      "Content-Type":"Application/json",
      Authorization:`Bearer ${token}`,
    }
  });
  const data=res.json();
  if(res.ok){
    alert("Project Deleted.");
    navigate(-1);
  }
  }catch(err){
    setError(err);
    console.log(err);
  }
  }


useEffect(() => {
  if (!project) return;

  fetchTasks(project._id);
  fetchTeams(project._id);
  localStorage.setItem("workspace", project.workspace._id);
  localStorage.setItem("projectId", project._id);

}, [project]);


  if (loading) {
  return (
    <div className="min-h-screen flex justify-center items-center">
      Loading Project...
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

if (userLoading) {
  return (
    <div className="min-h-screen flex justify-center items-center">
      Loading Users...
    </div>
  );
}

if (userError) {
  return (
    <div className="min-h-screen flex justify-center items-center text-red-600">
      {userError}
    </div>
  );
};


if (!project) return null;

console.log(project.manager.name);

const activities = project?.activities || [];

const ishide = logInUser?._id===project.manager._id ||logInUser?.role=="owner" ? false : true;

  return (
    <section className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

        <div className="gap-6">

          <h1 className="text-4xl font-bold">
            {project.name}
          </h1>

          <p className="text-slate-500 mt-3 max-w-3xl">
            {project.description}
          </p>
          <div className="flex items-center gap-3 bg-slate-100 rounded-xl p-4">
    <div className="h-10 w-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
        {project.manager?.name?.charAt(0).toUpperCase()}
    </div>

    <div>
        <p className="text-xs text-slate-500">
            Project Manager
        </p>

        <h3 className="font-semibold">
            {project.manager?.name?.charAt(0).toUpperCase() + project.manager?.name.slice(1)}
        </h3>
    </div>
</div>
        </div>
{isOwner  && 

        <div className="flex gap-3">
          <Link
            to={`/admin/projects/edit/${project._id}`}
            className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700"
          >
            <Pencil size={18} />
            Edit
          </Link>

          <button  onClick={handleDelete} className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl flex items-center gap-2">
            <Trash2 size={18} />
            Delete
          </button>
        </div>
}

      </div>

      {/* Statistics */}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

        <div className="bg-white rounded-2xl shadow p-6">

          <FolderKanban className="text-indigo-600" />

          <h2 className="text-3xl font-bold mt-4">
            {project.progress}%
          </h2>

          <p className="text-slate-500">
            Project Progress
          </p>

        </div>


        <div className="bg-white rounded-2xl shadow p-6">

          <Users className="text-green-600" />

          <h2 className="text-3xl font-bold mt-4">
          {teams?.length}
          </h2>

          <p className="text-slate-500">
             Teams
          </p>
                     </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <ListTodo className="text-orange-600" />

          <h2 className="text-3xl font-bold mt-4">
            {tasks?.length}
          </h2>

          <p className="text-slate-500">
            Total Tasks
          </p>

        </div>

        <div className="bg-white rounded-2xl shadow p-6">

          <CalendarDays className="text-red-500" />

          <h2 className="text-xl font-bold mt-4">
            {project.endDate}
          </h2>

          <p className="text-slate-500">
            Deadline
          </p>

        </div>

      </div>

      {/* Progress */}

      <div className="bg-white rounded-2xl shadow p-6 mt-8">

        <div className="flex justify-between">

          <h2 className="text-2xl font-bold">
            Progress
          </h2>

          <span className="font-semibold">
            {project.progress}%
          </span>

        </div>

        <div className="w-full bg-slate-200 rounded-full h-4 mt-6">

          <div
            className="bg-indigo-600 h-4 rounded-full"
            style={{ width: `${project.progress}%` }}
          />

        </div>

      </div>

      {/* Main */}

    
   <div className="grid xl:grid-cols-3 gap-8 mt-8">

        {/* Tasks */}

        <div className="xl:col-span-2 bg-white rounded-2xl shadow">

          <div className="flex justify-between items-center p-6 border-b">

            <h2 className="text-2xl font-bold">
              Project Tasks
            </h2>

{ !ishide    &&     <Link
              to={`/admin/project/task/create`}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Plus size={18} />
              Task
            </Link>
}
          </div>

          <div className="divide-y">

            {tasks?.map((task, index) => (

              <div
                key={index}
                onClick={()=>navigate(`/admin/tasks/${task._id}`)}
                className="p-6 flex justify-between items-center hover:bg-slate-50"
              >

                <div>

                  <h3 className="font-semibold text-lg">
                    {task.title}
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Priority : {task.priority}
                  </p>

                </div>

                <span
                  className={`px-4 py-2 rounded-full text-sm ${
                    task.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : task.status === "In Progress"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {task.status}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Sidebar */}

   <div className="space-y-8">

          {/* Team */}

 <div className="xl:col-span-2 bg-white rounded-2xl shadow">

          <div className="flex justify-between items-center p-6 border-b">

            <h2 className="text-2xl font-bold">
             Teams
            </h2>
 {!ishide &&         
              <Link
              to={`/admin/project/team/create`}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Plus size={18} />
              Team
            </Link>
        }

          </div>
            <div className="space-y-4">

              {teams?.map((team, index) => (

                <div
                  key={index}
                  onClick={()=>navigate(`/admin/teams/${team._id}`)}
                  className="w-full flex items-center justify-between mb-2"
                >
<div className="flex gap-2 p-2 ">
                  <div className="h-11 w-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">

                    {team.name.charAt(0)}

                  </div>

                  <div>

                    <h3 className="font-medium">
                      {team.name}
                    </h3>

                    <p className="text-sm text-slate-500">
                     {team.members.length} Team Member
                    </p>

                  </div>
</div>

{!ishide && <Link
              to={`/admin/project/${project._id}/${team._id}`}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 mr-6"
            >
              <Plus size={18} />
              Task
            </Link>}
                </div>
                

              ))}

            </div>

          </div> 

        </div>

      </div>

       {/* Activity */}

 {activities.length>0 &&       <div className="bg-white rounded-2xl shadow p-6 mt-4">

            <h2 className="text-2xl font-bold mb-5">
              Recent Activity
            </h2>

            <div className="space-y-5">

              {activities.map((activity, index) => (

                <div
                  key={index}
                  className="flex gap-3"
                >

                  <Clock3
                    size={18}
                    className="text-indigo-600 mt-1"
                  />

                  <p className="text-slate-600">
                    {activity}
                  </p>

                </div>

              ))}

            </div>

            </div>
}

    </section>
  );
}

export default ProjectDetails;