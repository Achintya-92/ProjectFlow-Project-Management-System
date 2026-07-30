import { useState,useEffect } from "react";
import { Save, Upload } from "lucide-react";
import { API_URL } from "../../config/api";
import {useParams,useNavigate} from "react-router-dom";

function AddTeam() {
   const workspace=localStorage.getItem("workspace");
   const projectId=localStorage.getItem("projectId");
  const [preview, setPreview] = useState(null);

  console.log(workspace,projectId);
  const [team, setTeam] = useState({
    name: "",
    leader: "",
    workspace,
    department: "",
    description: "",
    members: [],
    projectId,
    avatar: null,
  });
  const navigate=useNavigate();
const [employees, setEmployees] = useState([]);


  const fetchUsers = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/user/workspace/${workspace}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (res.ok) {
      setEmployees(data.users);
    }
  };

useEffect(() => {
fetchUsers();
}, []);

  const handleChange = (e) => {
    setTeam({
      ...team,
      [e.target.name]: e.target.value,
    });
  };

  const handleMemberChange = (member) => {
    if (team.members.includes(member)) {
      setTeam({
        ...team,
        members: team.members.filter((m) => m !== member),
      });
    }else {
      setTeam({
        ...team,
        members: [...team.members, member],
      });
     }
    };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setTeam({
      ...team,
      avatar: file,
    });

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/teams`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(team),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create team");
    }

    alert("✅ Team created successfully!");

    console.log(data.team);

    // Reset Form
    setTeam({
      name: "",
      description: "",
      workspace: "",
      members: [],
      leader: "",
    });

    // Optional
    navigate("/admin/teams");
  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};



  return (
    <section className="min-h-screen bg-slate-100 py-5">
      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <h1 className="text-4xl font-bold">
            Create Team
          </h1>

          <p className="text-slate-500 mt-2">
            Create a new team and assign members.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-8 mt-8"
          >

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold">
                  Team Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={team.name}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label className="font-semibold">
                  Department
                </label>

                <select
                  name="department"
                  value={team.department}
                  onChange={handleChange}
                  className="w-full mt-2 border rounded-xl px-4 py-3"
                >
                  <option value="">Select Department</option>
                  <option>Development</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>HR</option>
                  <option>Sales</option>
                </select>
              </div>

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
                  <option value="">Select Team Lead</option>

                  {employees?.map((employee) => (
                    <option key={employee._id} value={employee._id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            <div>

              <label className="font-semibold">
                Description
              </label>

              <textarea
                rows="5"
                name="description"
                value={team.description}
                onChange={handleChange}
                className="w-full mt-2 border rounded-xl px-4 py-3 resize-none"
              />

            </div>

            <div>

              <label className="font-semibold">
                Team Members
              </label>

              <div className="grid md:grid-cols-2 gap-3 mt-3">

                {employees.map((employee) => (

                  <label
                    key={employee._id}
                    className="flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer hover:bg-slate-50"
                  >

                    <input
                      type="checkbox"
                      checked={team.members.includes(employee)}
                      onChange={() => handleMemberChange(employee)}
                    />

                    {employee.name}

                  </label>

                ))}

              </div>

            </div>

            <div>

              <label className="font-semibold">
                Team Avatar
              </label>

              <label className="mt-3 border-2 border-dashed rounded-2xl h-56 flex justify-center items-center cursor-pointer">

                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                ) : (
                  <div className="text-center">
                    <Upload
                      size={40}
                      className="mx-auto text-indigo-600"
                    />
                    <p className="mt-3 text-gray-500">
                      Upload Team Image
                    </p>
                  </div>
                )}

                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={handleImage}
                />

              </label>

            </div>

            <button
              className="w-full bg-indigo-600 text-white py-4 rounded-xl flex justify-center items-center gap-3 hover:bg-indigo-700 transition"
            >
              <Save size={20} />
              Create Team
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default AddTeam;