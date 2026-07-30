import { useState, useEffect } from "react";
import { Save, ArrowLeft, Users, UserPlus } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";
import { useUsers } from "../../user/userContext";
function EditTeam() {
 const { id } = useParams();
const {logInUser,users,ishide,userLoading,userError}=useUsers();
 console.log(users);
 const userId=localStorage.getItem("userId");
 const token=localStorage.getItem("token");
 const[loading,setLoading]=useState(false);
 const [employees,setEmployees]=useState([]);
 const [selectedMembers, setSelectedMembers] = useState([]);
const [projects, setProjects] = useState([]);
const [selectedProjects,setSelectedProjects]=useState([])
const navigate = useNavigate();

 const [team, setTeam] = useState({
    name: "",
    leader: "",
    description: "",
    status: "Active",
    members:[],
  });

    const fetchTeam = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${API_URL}/teams/${id}`,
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
        setTeam(data.team);
        setSelectedMembers(data.team.members.map((m) => m._id));
        setSelectedProjects(data.team.projects.map((p)=>p._id));
      } catch (err) {
        console.log(err);
      }finally{
        setLoading(false);
      }
    };
    
    
  const fetchProjects = async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch(`${API_URL}/projects`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await res.json();

    if (res.ok) {
      console.log(data.projects);
      setProjects(data.projects); 
    } else {
      console.error(data.message);
    }
  } catch (err) {
    console.error("Error fetching projects:", err);
  }
};


  useEffect(() => {
  fetchTeam();
  fetchProjects();
    }, [id]);

  useEffect(() => {
      if(!users) return;
         setEmployees(users);
    }, [users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeam((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const updatedTeam = {
      name: team.name,
      description: team.description,
      leader: team.leader,
      status: team.status,
      members: selectedMembers,
      projects: selectedProjects,
    };

    console.log(updatedTeam);
    const res = await fetch(`${API_URL}/teams/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedTeam),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to update team");
    }

    alert("Team updated successfully!");
    console.log(data);

    navigate("/admin/teams");
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};

   if (loading) {
      return (
        <div className="min-h-screen flex justify-center items-center">
          Loading Team Details...
        </div>
      );
    }
    else if(!team){
      return(
        <div className="w-full max-h-screen flex justify-center items-center">
           failed to Load TeamDetails
        </div>
      );
    }
   
  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Edit Team
            </h1>

            <p className="text-slate-500 mt-2">
              Update team information and members.
            </p>

          </div>

          <Link
            to="/admin/teams"
            className="flex items-center gap-2 bg-white px-5 py-3 rounded-xl shadow hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8 space-y-8"
        >

          {/* Team Name */}

          <div>

            <label className="font-semibold block mb-2">
              Team Name
            </label>

            <input
              type="text"
              name="name"
              value={team.name}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>


          {/* Description */}

          <div>

            <label className="font-semibold block mb-2">
              Description
            </label>

            <textarea
              rows={5}
              name="description"
              value={team.description}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>
{/* Project Assigned To */}
         
         <div>
           <label className="font-semibold block mb-2">
              Assigned Projects
            </label>
              {projects.map((project)=>(
                <label 
                key={project._id}
                className="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-50"
                >
                <input 
                type="checkbox" 
                checked={selectedProjects.includes(project._id)}
                 onChange={()=>{
                      if(selectedProjects.includes(project._id)){
                    setSelectedProjects(selectedProjects.filter((p)=>p !== project._id));
                  } 
                  else{
                    setSelectedProjects([...selectedProjects,project._id]);
                  }
                 } 
                 }             
                  />
                  {project.name};
              </label>

              ))}
         </div>

          {/* Status */}

          <div>

            <label className="font-semibold block mb-2">
              Team Status
            </label>

            <select
              name="status"
              value={team.status}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

          </div>

          {/* Members */}

           <div>
                <label className="font-semibold">
                  Team Leader
                </label>

                <select
                  name="leader"
                  value={team.leader}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                >
                  

                  {team?.members?.map((employee) => (
                    <option key={employee._id} value={employee._id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div>

              <label className="font-semibold">
                Team Members
              </label>

              <div className="grid md:grid-cols-2 gap-3 mt-3">

                {employees?.map((employee) => (

                  <label
                    key={employee._id}
                    className="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-50"
                  >

                    <input
                      type="checkbox"
                      checked={selectedMembers.includes(employee._id)}
                      onChange={() =>{if (selectedMembers.includes(employee._id)) {
      setSelectedMembers(selectedMembers.filter((m)=>m!==employee._id));
    }else {
     setSelectedMembers([...selectedMembers, employee._id]);
     }}}
                    />

                    {employee.name}

                  </label>

                ))}

              </div>



          {/* Buttons */}

          <div className="flex gap-4">

            <button
              type="submit"
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700"
            >
              <Save size={18} />
              Save Changes
            </button>

          </div>

        </form>

      </div>
    </section>
  );
}

export default EditTeam;