import { useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  CalendarDays,
  Users,
} from "lucide-react";
import { Link ,useNavigate} from "react-router-dom";
import { useEffect } from "react";
import { API_URL } from "../../config/api";
import { useUsers } from "../../user/userContext";

function Projects() {
  const {users,userError,userLoading}=useUsers();
  const [search, setSearch] = useState("");
  const [message,setMessage]=useState("");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [member, setMembers] = useState([]);
   
 useEffect(() => {
  const fetchProject = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/projects`,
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
      setProjects(data.projects);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchProject();
  setMembers(users);
}, []);



const filteredProjects =search.length>0 ? projects?.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  ): projects;

  const handelDelete=async ()=>{
    setLoading(true);
    setMessage("deleting goal.");
    try{
  const res = await  fetch(`${API_URL}/projects/project/delete/${goal._id}`,{
      method :"delete",
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
      const data = res.json();
      console.log(res);
   if (!res.ok) {
        throw new Error(data.message || "Failed to Delete.");
      }

       if(res.ok){
        setLoading(false);
        setMessage("goal Deleted successfully!")
        navigate("/creategoal");
      }

      setMessage(" ");
    } catch (err) {
      console.error(err);
      if (!navigator.onLine) {
        setLoading(false);
        setMessage("🌐 Please connect to the internet.");
      } else {
        setLoading(false);
        setMessage(err.message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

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
};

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
  return (
    <section className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Projects
          </h1>

          <p className="text-slate-500 mt-2">
            Manage all your ongoing projects.
          </p>

        </div>

        <Link
          to="/admin/projects/create"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <Plus size={20} />
          Create Project
        </Link>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow mt-8 p-5">

        <div className="relative">

          <Search
            size={20}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search Project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

      </div>

      {/* Projects Table */}

      <div className="bg-white rounded-2xl shadow mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="text-left p-5">Project</th>

              <th className="text-left p-5">Progress</th>


              <th className="text-left p-5">Due Date</th>

              <th className="text-left p-5">Priority</th>

              <th className="text-left p-5">Status</th>

            </tr>

          </thead>

          <tbody>

            {filteredProjects?.map((project) => (

              <tr
                key={project._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-5 font-semibold">
                  {project.name}
                </td>

                <td className="p-5">

                  <div className="w-44 bg-slate-200 rounded-full h-3">

                    <div
                      className="bg-indigo-600 h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />

                  </div>

                  <span className="text-sm text-slate-500">
                    {project.progress}%
                  </span>

                </td>

              
                <td className="p-5">

                  <div className="flex items-center gap-2">

                    <CalendarDays size={18} />

                    {project.dueDate ? project.dueDate : "N/A"}

                  </div>

                </td>

                <td className="p-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : project.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {project.priority}
                  </span>

                </td>

                <td className="p-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "Planning"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {project.status}
                  </span>

                </td>

                <td className="p-5">

                  <div className="flex justify-center gap-3">
                    <Link
                      to={`/admin/projects/${project._id}`}
                      className="bg-slate-100 p-2 rounded-lg hover:bg-slate-200"
                    >
                      <Eye size={18} />
                    </Link>
                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default Projects;