import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";

function EditProject() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [Loading, setLoading] = useState(false);

  // Dummy Project (Later fetch from API/Context)
const [project, setProject] = useState({
  title: "",
  description: "",
  status: "Planning",
  priority: "Medium",
  endDate: "",
  dueDate:"",
  technologies: "",
  members: [],
});

useEffect(() => {
  const fetchProject = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/projects/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setProject({
  ...data.project,
  startDate: data.project.startDate
    ? data.project.startDate.split("T")[0]
    : "",
  endDate: data.project.endDate
    ? data.project.endDate.split("T")[0]
    : "",
  technologies: data.project.technologies?.join(", ") || "",
});

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  fetchProject();
}, [id]);

 const handleChange = (e) => {
  setProject((prev) => ({
    ...prev,
    [e.target.name]: e.target.value,
  }));
};

 const handleSubmit = async (e) => {
  e.preventDefault();
const payload = {
  ...project,
  technologies: project.technologies
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean),
};
  try {
    const token = localStorage.getItem("token");
    const res = await fetch(`${API_URL}/projects/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(project),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    alert("Project Updated Successfully");

    navigate("/admin/projects");
    
  } catch (err) {
    console.log(err);
  }
};

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold">
              Edit Project
            </h1>

            <p className="text-slate-500 mt-2">
              Update project information.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 bg-white px-5 py-3 rounded-xl shadow hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-8 space-y-7"
        >

          {/* Project Name */}

          <div>

            <label className="font-semibold">
              Project Title
            </label>

            <input
              type="text"
              name="title"
              value={project.title}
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
              value={project.description}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
            />

          </div>

          {/* Grid */}

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="font-semibold">
                Status
              </label>

              <select
                name="status"
                value={project.status}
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
                value={project.priority}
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
    Due Date
  </label>

  <input
    type="date"
    name="dueDate"
    value={project.dueDate}
    onChange={handleChange}
    className="w-full mt-2 border rounded-xl px-4 py-3"
  />
</div>

<div>
  <label className="font-semibold">
    End Date
  </label>

  <input
    type="date"
    name="endDate"
    value={project.endDate}
    onChange={handleChange}
    className="w-full mt-2 border rounded-xl px-4 py-3"
  />
</div>

<div>
  <label className="font-semibold">
    Technologies
  </label>

  <input
    type="text"
    name="technologies"
    value={project.technologies}
    onChange={handleChange}
    placeholder="React, Node.js, MongoDB"
    className="w-full mt-2 border rounded-xl px-4 py-3"
  />
</div>

          </div>

          <br />
              {Loading ? <TextLoader text={message} /> : message}
              <br />

          {/* Button */}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl flex justify-center items-center gap-3 font-semibold transition"
          >
            <Save size={20} />
            Update Project
          </button>

        </form>

      </div>
    </section>
  );
}

export default EditProject;