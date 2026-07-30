import { useEffect, useState } from "react";
import { Users, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../config/api";

function MyTeams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchMyTeams = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_URL}/teams/my-teams`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }
      setTeams(data.teams);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTeams();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-lg">
        Loading Teams...
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            My Teams
          </h1>

          <p className="text-slate-500 mt-2">
            Select a team to view its projects.
          </p>
        </div>

        {teams.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center shadow">
            <Users className="mx-auto mb-4 text-slate-400" size={50} />
            <h2 className="text-2xl font-semibold">
              No Teams Found
            </h2>

            <p className="text-slate-500 mt-2">
              You are not assigned to any team.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team) => (
              <div
                key={team._id}
                onClick={() => navigate(`/admin/teams/${team._id}`)}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition cursor-pointer p-6 border hover:border-indigo-500"
              >
                <div className="flex justify-between items-center">
                  <Users
                    size={40}
                    className="text-indigo-600"
                  />

                  <ArrowRight className="text-slate-400" />
                </div>

                <h2 className="text-2xl font-bold mt-5">
                  {team.name}
                </h2>

                <p className="text-slate-500 mt-2">
                  {team.description}
                </p>

                <div className="mt-5 space-y-2 text-sm">

                  <p>
                    <span className="font-semibold">
                      Leader:
                    </span>{" "}
                    {team.leader?.name}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Members:
                    </span>{" "}
                    {team.members?.length}
                  </p>

                  <p>
                    <span className="font-semibold">
                      Projects:
                    </span>{" "}
                    {team.projects?.length}
                  </p>

                </div>

                <button
                  className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700"
                >
                  Open Team
                </button>

              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyTeams;