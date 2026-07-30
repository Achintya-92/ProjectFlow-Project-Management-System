import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Users,
  FolderKanban,
  Group,
  ShieldCheck,
  Copy,
  Plus,
} from "lucide-react";
import { API_URL } from "../../config/api";

function WorkspaceDashboard() {
  const { id } = useParams();
  localStorage.setItem("workspace",id);
  const [workspace, setWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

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

        if (!res.ok){
          throw new Error(data.message);
        }
         console.log(data);
        setWorkspace(data.workspace);
      } catch (err) {
        setMessage(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspace();
  }, [id]);

  const copyInviteCode = async () => {
    try {
      await navigator.clipboard.writeText(workspace.inviteCode);
      alert("Invite code copied!");
    } catch {
      alert("Failed to copy");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading workspace...
      </div>
    );
  }

  if (message) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {message}
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold">
                {workspace.name}
              </h1>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  workspace.visibility === "public"
                    ? "bg-green-100 text-green-700"
                    : "bg-slate-200 text-slate-700"
                }`}
              >
                {workspace.visibility}
              </span>
            </div>

            <p className="text-slate-500 mt-3 max-w-3xl">
              {workspace.description || "No description added yet."}
            </p>
          </div>

          {/* Invite Code */}
           <div className="bg-white rounded-2xl shadow px-5 py-4 min-w-[260px]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Invite Code</p>
                <p className="text-xl font-bold tracking-wider">
                  {workspace.inviteCode}
                </p>
              </div>

              <button
                onClick={copyInviteCode}
                className="p-2 rounded-lg hover:bg-slate-100"
              >
                <Copy size={18} />
              </button>
            </div>
          </div> 
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
          <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-slate-500">Members</p>
              <h2 className="text-3xl font-bold mt-2">
                {workspace.members?.length || 0}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-green-100 text-green-600">
              <Users size={28} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-slate-500">Projects</p>
              <h2 className="text-3xl font-bold mt-2">
                {workspace.projects?.length || 0}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-indigo-100 text-indigo-600">
              <FolderKanban size={28} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-slate-500">Teams</p>
              <h2 className="text-3xl font-bold mt-2">
                {workspace.teams?.length || 0}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
              <Group size={28} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
            <div>
              <p className="text-slate-500">Owner</p>
              <h2 className="text-lg font-bold mt-2">
                {workspace.owner?.name}
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-purple-100 text-purple-600">
              <ShieldCheck size={28} />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow p-6 mt-8">
          <h2 className="text-2xl font-bold mb-6">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
              <Link
              to={`/admin/projects/create?workspace=${workspace._id}`}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-5 flex items-center justify-center gap-3 font-semibold transition"
            >
              <Plus size={20} />
              Create Project
            </Link>
            <Link
              to={`/admin/member/invite?workspace=${workspace._id}`}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-5 flex items-center justify-center gap-3 font-semibold transition"
            >
              <Plus size={20} />
             Invite Member
            </Link>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="bg-white rounded-2xl shadow mt-8 overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">
              Recent Projects
            </h2>
          </div>

          {workspace.projects?.length ? (
            <div className="divide-y">
              {workspace.projects.map((project) => (
                <div
                  key={project._id}
                  className="p-6 flex justify-between items-center hover:bg-slate-50"
                >
                  <div>
                    <h3 className="font-semibold text-lg">
                      {project.name}
                    </h3>

                    <p className="text-slate-500 mt-1">
                      {project.status}
                    </p>
                  </div>

                  <Link
                    to={`/admin/projects/${project._id}`}
                    className="text-indigo-600 font-medium hover:underline"
                  >
                    Open
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center">
              <FolderKanban
                size={48}
                className="mx-auto text-slate-300"
              />

              <h3 className="text-xl font-semibold mt-4">
                No projects yet
              </h3>

              <p className="text-slate-500 mt-2">
                Create your first project to start collaborating.
              </p>

              <Link
                to={`/admin/projects/create?workspace=${workspace._id}`}
                className="inline-flex items-center gap-2 mt-5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold transition"
              >
                <Plus size={18} />
                Create First Project
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default WorkspaceDashboard;
