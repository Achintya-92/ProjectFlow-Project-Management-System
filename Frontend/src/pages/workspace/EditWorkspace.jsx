import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { API_URL } from "../../config/api";

function EditWorkspace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [workspace, setWorkspace] = useState({
    name: "",
    description: "",
    visibility: "private",
  });

  useEffect(() => {
    const fetchWorkspace = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const res = await fetch(`${API_URL}/workspace/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message);
        }

        setWorkspace({
          name: data.workspace.name,
          description: data.workspace.description || "",
          visibility: data.workspace.visibility,
        });
      } catch (err) {
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspace();
  }, [id]);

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

      const res = await fetch(`${API_URL}/workspace/${id}`, {
        method: "PUT",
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

      alert("Workspace Updated Successfully");

      navigate(`/admin/workspaces/${id}`);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Workspace...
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
              Edit Workspace
            </h1>

            <p className="text-slate-500 mt-2">
              Update your workspace details.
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

          {/* Name */}

          <div>

            <label className="font-semibold">
              Workspace Name
            </label>

            <input
              type="text"
              name="name"
              value={workspace.name}
              onChange={handleChange}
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

            {loading ? "Updating..." : "Update Workspace"}

          </button>

        </form>

      </div>
    </section>
  );
}

export default EditWorkspace;