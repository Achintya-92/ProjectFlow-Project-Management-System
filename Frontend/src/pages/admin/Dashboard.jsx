import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Clock3,
  Plus,
  ArrowRight,
  CalendarDays,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_URL } from "../../config/api";

function Dashboard() {
 const [stats, setStats] = useState({
  projects: 0,
  tasks: 0,
  completed: 0,
  pending: 0,
});

const [recentProjects, setRecentProjects] = useState([]);

const [tasks, setTasks] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState("");

useEffect(() => {

  const fetchDashboard = async () => {

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/dashboard`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setStats(data.stats);

      setRecentProjects(data.recentProjects);

      setTasks(data.recentTasks);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  };

  fetchDashboard();

}, []);


  if (loading)
    return (
        <div className="h-screen flex justify-center items-center">
            Loading Dashboard...
        </div>
    );

    if (error)
    return (
        <div className="text-red-500 text-center mt-10">
            {error}
        </div>
    );
    

  function StatCard({ title, value, Icon, color }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
      <div>
        <p className="text-slate-500">{title}</p>
        <h2 className="text-3xl font-bold mt-2">{value}</h2>
      </div>

      <div className={`p-4 rounded-xl ${color}`}>
        <Icon size={30} />
      </div>
    </div>
  );
}

const statCards = [
  {
    title: "Projects",
    value: stats.projects,
    Icon: FolderKanban,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Tasks",
    value: stats.tasks,
    Icon: ListTodo,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Completed",
    value: stats.completed,
    Icon: CheckCircle2,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Pending",
    value: stats.pending,
    Icon: Clock3,
    color: "bg-red-100 text-red-600",
  },
];


  return (
    <section className="min-h-screen bg-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

          <div>
            <h1 className="text-4xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="text-slate-500 mt-2">
              Manage your projects and track team productivity.
            </p>
          </div>

          <Link
           to="/admin/projects/create"
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 w-fit hover:bg-indigo-700"
          >
            <Plus size={20} />
            New Project
          </Link>

        </div>

        {/* Stats */}

     {/* Stats */}
<div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
  {statCards.map((card) => (
    <StatCard
      key={card.title}
      title={card.title}
      value={card.value}
      Icon={card.Icon}
      color={card.color}
    />
  ))}
</div>
        {/* Main */}

        <div className="grid xl:grid-cols-3 gap-8 mt-10">

          {/* Projects */}

          <div className="xl:col-span-2 bg-white rounded-2xl shadow">

            <div className="flex justify-between items-center p-6 border-b">

              <h2 className="text-2xl font-bold">
                Recent Projects
              </h2>

              <Link
               to="/admin/projects"
                className="text-indigo-600 flex items-center gap-2"
              >
                View All
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="p-6 space-y-6">

              {recentProjects.map((project) => (

                <div key={project._id}>

                  <div className="flex justify-between">

                    <h3 className="font-semibold text-lg">
                      {project.name}
                    </h3>

                    <span>
                      {project.progress}%
                    </span>

                  </div>

                  <div className="w-full bg-slate-200 h-3 rounded-full mt-3">

                    <div
                      className="bg-indigo-600 h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />

                  </div>

                  <div className="flex justify-between mt-3 text-slate-500">

                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      {project.members?.length || 0} Members
                    </div>

                   <Link
    to={`/admin/projects/${project._id}`}
    className="text-indigo-600"
>
    Open
</Link>

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Tasks */}

          <div className="bg-white rounded-2xl shadow">

            <div className="p-6 border-b">

              <h2 className="text-2xl font-bold">
                My Tasks
              </h2>

            </div>

            <div className="p-6 space-y-5">

              {tasks.map((task, index) => (

                <div
                  key={task._id}
                  className="border rounded-xl p-4 hover:bg-slate-50"
                >

                  <h3 className="font-semibold">
                    {task.title}
                  </h3>

                  <div className="flex justify-between mt-4">

                    <span className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded-full">
                      {task.priority}
                    </span>

                    <span className="flex items-center gap-2 text-slate-500">
                      <CalendarDays size={16} />
                     {new Date(task.dueDate).toLocaleDateString()}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Dashboard;