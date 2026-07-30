import { useState,useEffect } from "react";
import {
  Search,
  Plus,
  CalendarDays,
  User,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

function Tasks() {
  const {projectId}=useState();
  const [search, setSearch] =useState("");
console.log(projectId);
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
  try {
    const res = await fetch(
      `${API_URL}/tasks/project/${projectId}`,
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

    setTasks(data.tasks);

  } catch (err) {
    console.log(err);
  }
};

useEffect(() => {
  fetchTasks();
}, []);

const handleDelete = async (id) => {
  if (!window.confirm("Delete this task?")) return;

  try {
    await axios.delete(`/api/tasks/${id}`);

    setTasks((prev) => prev.filter((task) => task._id !== id));

    toast.success("Task deleted");
  } catch (err) {
    toast.error("Failed to delete task");
  }
};

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

        <div>
          <h1 className="text-4xl font-bold">
            Tasks
          </h1>

          <p className="text-slate-500 mt-2">
            Organize and monitor all project tasks.
          </p>
        </div>

        <Link
          to="/admin/tasks/create"
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-700"
        >
          <Plus size={20} />
          Create Task
        </Link>

      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow mt-8 p-5">

        <div className="relative">

          <Search
            size={20}
            className="absolute left-4 top-3.5 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-2xl shadow mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-50">

            <tr>

              <th className="text-left p-5">Task</th>

              <th className="text-left p-5">Project</th>

              <th className="text-left p-5">Assigned</th>

              <th className="text-left p-5">Priority</th>

              <th className="text-left p-5">Status</th>

              <th className="text-left p-5">Due Date</th>
<th className="text-center p-5">
  Actions
</th>
            </tr>

          </thead>

          <tbody>

            {filteredTasks.map((task) => (

              <tr
                key={task.id}
                className="border-t hover:bg-slate-50 transition"
              >

                <td className="p-5 font-semibold">
                  {task.title}
                </td>

                <td className="p-5">
                  {task.project}
                </td>

                <td className="p-5">

                  <div className="flex items-center gap-2">

                    <User size={18} />

                    {task.assignedTo}

                  </div>

                </td>

                <td className="p-5">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    {task.priority}
                  </span>

                </td>

                <td className="p-5">

                  <div className="flex items-center gap-2">

                    {task.status === "Completed" && (
                      <CheckCircle2
                        size={18}
                        className="text-green-600"
                      />
                    )}

                    {task.status === "Pending" && (
                      <AlertTriangle
                        size={18}
                        className="text-red-500"
                      />
                    )}

                    {task.status === "In Progress" && (
                      <Clock3
                        size={18}
                        className="text-blue-500"
                      />
                    )}

                    {task.status}

                  </div>

                </td>

                <td className="p-5">

                  <div className="flex items-center gap-2">

                    <CalendarDays size={18} />

                    {task.dueDate}

                  </div>

                </td>
<td className="p-5">

  <div className="flex items-center justify-center gap-3">

    {/* View */}

    <Link
      to={`/tasks/${task.id}`}
      className="h-10 w-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition"
    >
      <Eye size={18} />
    </Link>

    {/* Edit */}

    <Link
      to={`/tasks/edit/${task.id}`}
      className="h-10 w-10 rounded-lg bg-indigo-100 text-indigo-600 hover:bg-indigo-200 flex items-center justify-center transition"
    >
      <Pencil size={18} />
    </Link>

    {/* Delete */}

    <button
      onClick={() => handleDelete(task.id)}
      className="h-10 w-10 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center transition"
    >
      <Trash2 size={18} />
    </button>

  </div>

</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}

export default Tasks;