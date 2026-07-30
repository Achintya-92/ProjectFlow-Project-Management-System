import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Mail,
  FolderKanban,
  Circle,
} from "lucide-react";

import { useEffect, useState } from "react";
import { API_URL } from "../../config/api";

function Teams() {
  const [search, setSearch] = useState("");
const [teams, setTeams] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchTeams = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch(`${API_URL}/teams`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
       console.log(data.teams);
      setTeams(data.teams);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchTeams();
}, []);


  const filteredTeams = teams.filter((team) =>
  team.name.toLowerCase().includes(search.toLowerCase())
);

if (loading) {
  return (
    <div className="flex justify-center items-center h-screen">
      Loading...
    </div>
  );
}

if (error) {
  return (
    <div className="text-center text-red-500 mt-10">
      {error}
    </div>
  );
}

  return (
    <section className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

        <div>

          <h1 className="text-4xl font-bold">
            Team
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your project teams.
          </p>

        </div>
      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow p-5 mt-8">

        <div className="relative">

          <Search
            size={20}
            className="absolute left-4 top-3.5 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Team..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

        </div>

      </div>

      {/* Members */}

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">

        {filteredTeams.map((team) => (

          <div
            key={team._id}
            className="bg-white rounded-2xl shadow hover:shadow-xl transition p-6"
          >

            {/* Avatar */}

            <div className="flex items-center gap-2">

              <div className="h-14 w-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold">

               {
team.name
  ?.split(" ")
  .map(word => word[0])
  .join("")
  .slice(0,2)
}
              </div>
<span className="font-bold text-2xl ">{team.name}</span>

            </div>

            {/* Info */}

            <h2 className="text-2xl font-bold mt-5">
             <p className="text-xs text-blue-500">Team Leader</p>
             {team.leader?.name}
            </h2>

            <div className="mt-6 space-y-3 text-slate-600">

              <div className="flex items-center gap-3">

                <Mail size={18} />

              {team.leader?.email}

              </div>

              <div className="flex items-center gap-3">

                <FolderKanban size={18} />

                {team.members?.length || 0} Members

              </div>

            </div>

            {/* Buttons */}
<div className="flex gap-3 mt-8">

  <Link
    to={`/admin/teams/${team._id}`}
    className="flex-1 text-center bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg transition"
  >
    View Details
  </Link>

 <Link
to={`/admin/teams/edit/${team._id}`}
    className="flex-1 text-center border border-slate-300 hover:bg-slate-100 py-2.5 rounded-lg transition"
  >
    Edit
  </Link>

</div>
          </div>

        ))}

      </div>

    </section>
  );
}

export default Teams;