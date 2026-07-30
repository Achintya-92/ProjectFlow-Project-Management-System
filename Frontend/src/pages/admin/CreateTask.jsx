import { Save } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../../config/api";

function CreateTask() {
const {projectId,id}=useParams();
console.log(projectId,id);
const navigate = useNavigate();
const [team, setTeam] = useState([]);
const [members,setMembers]=useState([]);
const [leader,setLeader]=useState(null);
const [loading, setLoading] = useState(false);
const [message, setMessage] = useState("");
const token = localStorage.getItem("token");

const [task, setTask] = useState({
  title: "",
  description: "",
  project:projectId,
  team:id,
  assignedTo: "",
  priority: "Medium",
  status: "Todo",
  dueDate: "",
  estimatedHours: "",
  labels: "",
});


useEffect(() => {
  const fetchData = async () => {
    try {
  
      const res =await fetch(
        `${API_URL}/teams/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      const teamData = await res.json();

      console.log(teamData);
      if (res.ok) {
        setTeam(teamData.team);
      }

    } catch (err) {
      console.log(err);
    }
  };
  fetchData();
}, []);

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    setLoading(true);
     console.log(task);
    const response = await fetch(`${API_URL}/tasks`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(task),
    });

    const data = await response.json();
    console.log(data);
    if (!response.ok) {
      throw new Error(data.message);
    }

    setMessage("Task created successfully.");
    console.log(data.project);
    navigate(`/admin/project/${data.project}/tasks`);

  } catch (err) {
    setMessage(err.message);
  } finally {
    setLoading(false);
  }
};


  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };
  
useEffect(() => {
  if (team?.members) {

    setMembers(team.members.filter((member)=>member.role!="owner"));
    setLeader(team.leader);
  }
}, [team]);

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-4xl font-bold">
            Create New Task
          </h1>

          <p className="text-slate-500 mt-2">
            Add a new task to your project.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-8"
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
                placeholder="Enter task title"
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
                value={task.description}
                onChange={handleChange}
                placeholder="Task description..."
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-indigo-500"
              />

            </div>

            {/* Grid */}

            <div className="grid md:grid-cols-1 gap-6">
              <div>

                <label className="font-semibold">
                  Assign To
                </label>

                <select
                  name="assignedTo"
                  value={task.assignedTo}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                >
                  <option value="">Select Member</option>

{members?.map((member,index) => (
  <option
    key={index}
    value={member._id}
  >
    {member.name}    <p className="px-16">{member.role != "member"?member.role:" "}</p>
  </option>
))}
         </select>

              </div>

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
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>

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
                  <option>Todo</option>
                  <option>In Progress</option>
                  <option>Review</option>
                  <option>Completed</option>

                </select>

              </div>
            </div>

            

            {/* Button */}
<button
    disabled={loading}
    type="submit"
    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl flex justify-center items-center gap-3 font-semibold"
>
    <Save size={20} />

    {loading ? "Creating..." : "Create Task"}
</button>
{message && (
    <p className="text-center mt-4 text-indigo-600">
        {message}
    </p>
)}
          </form>

        </div>

      </div>
    </section>
  );
}

export default CreateTask;