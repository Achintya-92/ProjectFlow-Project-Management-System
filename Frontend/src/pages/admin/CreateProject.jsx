import { useState ,useEffect} from "react";
import { Upload, Save } from "lucide-react";
import { API_URL } from "../../config/api";
import {useSearchParams} from "react-router-dom";

function CreateProject() {
  const [searchParams]=useSearchParams();
  const [preview, setPreview] = useState(null);
  const [message,setMessage]=useState("");
  const [Loading,setLoading] = useState(false);
  const workspaceId=searchParams.get("workspace");
  const token=localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    workspaceId:workspaceId,
    manager:"",
    status: "Planning",
    priority: "Medium",
    endDate: "",
    members: [],
    technologies: ""
  });

const [member, setMembers] = useState([]);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/user/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setMembers(data.users);
    }
  };

useEffect(() => {
fetchUsers();
}, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
            setLoading(true);
            setMessage("wait");      
    try{
    const response =await fetch(`${API_URL}/projects/`,{
        method:'POST',
        headers:{
          "Content-Type": "application/json",
            Authorization:`Bearer ${token}`,
        },
        body:JSON.stringify(formData),
    });
      const data = await response.json();
                 if (response.ok) {
                    setLoading(false);
                    alert("✅ Project created successfully!");
                    navigate("/admin");
                 } else {
                   setMessage(`❌ ${data.message}`);
                 }
               } catch (err) {
                     if(!navigator.onLine){
        setMessage("🌐 Please connect to the internet.");
      }
                 console.log(err);
                  setLoading(false);
                  setMessage(err.message);
               }
            }
  return (
    <section className="min-h-screen bg-slate-100 py-4">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h1 className="text-4xl font-bold mb-2">
            Create New Project
          </h1>

          <p className="text-slate-500 mb-10">
            Create a project and assign your team.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* Project Name */}

            <div>

              <label className="font-semibold">
                Project Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="ProjectFlow"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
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
                value={formData.description}
                onChange={handleChange}
                placeholder="Write project description..."
                className="w-full mt-2 border rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>


            {/* Status & Priority */}

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="font-semibold">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

              </div>

              <div>

                <label className="font-semibold">
                  Priority
                </label>

                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>

              </div>

            </div>

            {/* Dates */}

            <div className="grid md:grid-cols-1 gap-6">

              <div>

                <label className="font-semibold">
                  End Date
                </label>

                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                />

              </div>
            </div>

            {/* Team & Technologies */}

            <div className="grid md:grid-cols-2 gap-6">
 <div>
              <select
    name="manager"
    value={formData.manager}
    onChange={handleChange}
    className="w-full mt-2 border rounded-xl px-4 py-3"
>
    <option value="">Select Manager</option>

    {member.map((user) => (
        <option key={user._id} value={user._id}>
            {user.name}
        </option>
    ))}
</select>

            </div>
            </div>


              <div>

                <label className="font-semibold">
                  Technologies
                </label>

                <input
                  type="text"
                  name="technologies"
                  value={formData.technologies}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                />

              </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl flex justify-center items-center gap-3 font-semibold transition"
            >
              Create Project
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default CreateProject;