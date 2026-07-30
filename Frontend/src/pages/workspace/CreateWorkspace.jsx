import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import { API_URL } from "../../config/api";

function CreateWorkspace() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [workspace, setWorkspace] = useState({
    name: "",
    description: "",
    visibility: "private",
  });

  const handleChange = (e) => {
    setWorkspace((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/workspace`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(workspace),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      alert("Workspace Created Successfully");
      navigate(`/admin/workspaces/${data.workspace._id}`);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-100 py-10">

      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold">
              Create Workspace
            </h1>

            <p className="text-slate-500 mt-2">
              Create a workspace to manage projects and teams.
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

          {/* Workspace Name */}

          <div>

            <label className="font-semibold">
              Workspace Name
            </label>

            <input
              type="text"
              name="name"
              value={workspace.name}
              onChange={handleChange}
              placeholder="Project Management"
              required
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
              value={workspace.description}
              onChange={handleChange}
              placeholder="Write workspace description..."
              className="w-full mt-2 border rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* Visibility */}

          <div>

            <label className="font-semibold">
              Visibility
            </label>

            <select
              name="visibility"
              value={workspace.visibility}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            >
              <option value="private">
                Private
              </option>

              <option value="public">
                Public
              </option>
            </select>

          </div>

          {/* Error */}

          {message && (
            <div className="bg-red-100 text-red-600 px-4 py-3 rounded-xl">
              {message}
            </div>
          )}

          {/* Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-4 rounded-xl flex justify-center items-center gap-3 font-semibold transition"
          >
            <Save size={20} />

            {loading ? "Creating..." : "Create Workspace"}

          </button>

        </form>

      </div>

    </section>
  );
}

export default CreateWorkspace;