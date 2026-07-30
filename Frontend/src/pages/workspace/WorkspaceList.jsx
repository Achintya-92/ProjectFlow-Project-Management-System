import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Trash2,
  Pencil,
  Eye,
  RefreshCw,
  Users,
} from "lucide-react";
import { API_URL } from "../../config/api";

function WorkspaceList() {
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchWorkspaces = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/workspace`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      setWorkspaces(data.workspaces);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const deleteWorkspace = async (id) => {
    if (!window.confirm("Delete this workspace?")) return;

    try {
      const res = await fetch(`${API_URL}/workspace/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      fetchWorkspaces();
    } catch (err) {
      alert(err.message);
    }
  };

  const regenerateCode = async (id) => {
    try {
      const res = await fetch(
        `${API_URL}/workspace/${id}/regenerate-code`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      fetchWorkspaces();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center">
        Loading...
      </div>
    );

  return (
    <section className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Workspaces</h1>

            <p className="text-slate-500 mt-2">
              Manage all your workspaces
            </p>
          </div>

          <Link
            to="/admin/workspace/create"
            className="bg-indigo-600 text-white px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700"
          >
            <Plus size={18} />
            Create Workspace
          </Link>
        </div>

        {message && (
          <p className="text-red-500 mb-5">
            {message}
          </p>
        )}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {workspaces.map((workspace) => (
            <div
              key={workspace._id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h2 className="text-2xl font-bold">
                {workspace.name}
              </h2>

              <p className="text-slate-500 mt-2">
                {workspace.description}
              </p>

              <div className="mt-5 space-y-2 text-sm">
                <p>
                  <strong>Visibility:</strong>{" "}
                  {workspace.visibility}
                </p>

                <p>
                  <strong>Owner:</strong>{" "}
                  {workspace.owner?.name}
                </p>

                <p className="flex items-center gap-2">
                  <Users size={16} />
                  {workspace.members.length} Members
                </p>

                <p>
                  <strong>Invite Code:</strong>{" "}
                  {workspace.inviteCode}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <Link
                  to={`/admin/workspaces/${workspace._id}`}
                  className="bg-indigo-600 text-white py-2 rounded-lg flex justify-center items-center gap-2"
                >
                  <Eye size={16} />
                  View
                </Link>

                <Link
                  to={`/admin/workspaces/edit/${workspace._id}`}
                  className="border py-2 rounded-lg flex justify-center items-center gap-2"
                >
                  <Pencil size={16} />
                  Edit
                </Link>

                <button
                  onClick={() => regenerateCode(workspace._id)}
                  className="border py-2 rounded-lg flex justify-center items-center gap-2"
                >
                 Teams
                </button>

                <button
                  onClick={() => deleteWorkspace(workspace._id)}
                  className="bg-red-600 text-white py-2 rounded-lg flex justify-center items-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkspaceList;