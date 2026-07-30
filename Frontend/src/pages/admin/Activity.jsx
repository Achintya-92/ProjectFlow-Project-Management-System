import {
  FolderKanban,
  ListTodo,
  MessageSquare,
  UserPlus,
  CheckCircle2,
  Clock3,
  Search,
} from "lucide-react";

import { useEffect, useState } from "react";
import { API_URL } from "../../config/api";

function Activity() {
  const [search, setSearch] = useState("");

 const [activities, setActivities] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const fetchActivities = async () => {
  try {
    setLoading(true);

    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/activities`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    setActivities(data.activities);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchActivities();
}, []);

const handleDelete = async (id) => {
  if (!window.confirm("Delete Activity?")) return;

  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/activities/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message);
    }

    setActivities((prev) =>
      prev.filter((activity) => activity._id !== id)
    );
  } catch (err) {
    alert(err.message);
  }
};

  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.toLowerCase()) ||
    activity.description.toLowerCase().includes(search.toLowerCase())
  );

  const iconMap = {
  project: FolderKanban,
  task: ListTodo,
  comment: MessageSquare,
  member: UserPlus,
  completed: CheckCircle2,
  deadline: Clock3,
};

const colorMap = {
  project: "bg-indigo-100 text-indigo-600",
  task: "bg-purple-100 text-purple-600",
  member: "bg-blue-100 text-blue-600",
  comment: "bg-yellow-100 text-yellow-600",
  completed: "bg-green-100 text-green-600",
  deadline: "bg-red-100 text-red-600",
};

if (loading) {
    return (
        <div className="p-10 text-center">
            Loading Activities...
        </div>
    );
}

if (error) {
    return (
        <div className="text-red-500 p-10">
            {error}
        </div>
    );
}


  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">

          <div>
            <h1 className="text-4xl font-bold">
              Activity Timeline
            </h1>

            <p className="text-slate-500 mt-2">
              Track every action happening across your workspace.
            </p>
          </div>

        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow mt-8 p-5">

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-3.5 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search activities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

        </div>

        {/* Timeline */}
        <div className="mt-8 relative">

          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-300 rounded-full"></div>

          <div className="space-y-8">

            {filteredActivities.map((activity) => {
              const Icon =
  iconMap[activity.type] || FolderKanban;

              return (
                <div
                  key={activity._id}
                  className="relative flex gap-6"
                >

                  {/* Icon */}
                  <div
                    className={`z-10 h-16 w-16 rounded-full flex items-center justify-center ${activity.color}`}
                  >
                    <Icon size={28} />
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">

                    <div className="flex justify-between items-start">

                      <div>

                        <h2 className="text-xl font-bold">
                          {activity.title}
                        </h2>

                        <p className="text-slate-600 mt-2">
                          {activity.description}
                        </p>

                      </div>

                      <span className="text-sm text-slate-500 whitespace-nowrap">
                        {activity.time}
                      </span>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Activity;