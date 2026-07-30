import { Link, useParams, useNavigate} from "react-router-dom";
import {
  Users,
  FolderKanban,
  Mail,
  Phone,
  Edit,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useState,useEffect } from "react";
import { API_URL } from "../../config/api";

function TeamDetails() {
const { id } = useParams();
const userId=localStorage.getItem("userId");
const token=localStorage.getItem("token");
const [team,setTeam]=useState({}); 
const [logInUser,setLogInUser]=useState(null);
const[loading,setLoading]=useState(false);
const navigate=useNavigate();
  const fetchLogedInd=async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/user/${userId}`,
        {
          headers: {
            "Content-Type":"Application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message);
      }

      setLogInUser(data.user);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }
  const fetchTeam = async () => {
  try {
    setLoading(true);
    const res = await fetch(
      `${API_URL}/teams/${id}`,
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
    setTeam(data.team);
  } catch (err) {
    console.log(err);
  }finally{
    setLoading(false);
  }
};

useEffect(() => {
  fetchLogedInd();
  fetchTeam();
}, [userId,id]);

if (loading) {
  return (
    <div className="min-h-screen flex justify-center items-center">
      Loading Team Details...
    </div>
  );
}
else if(!team){
  return(
    <div className="w-full max-h-screen flex justify-center items-center">
       failed to Load TeamDetails
    </div>
  );
}
console.log(team);
const ishide=logInUser?.role=="owner"||logInUser?.role=="manager";

  return (
    <section className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex flex-col lg:flex-row justify-between gap-5">

          <div>

            <Link
              to="/admin/teams"
              className="inline-flex items-center gap-2 text-indigo-600 mb-4"
            >
              <ArrowLeft size={18} />
              Back to Teams
            </Link>

            <h1 className="text-4xl font-bold">
              {team.name}
            </h1>

            <p className="text-slate-500 mt-3">
              {team.description}
            </p>

          </div>

{ ishide  &&     <Link
            to={`/admin/teams/edit/${team._id}`}
            className="h-fit bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <Edit size={18} />
            Edit Team
          </Link>}

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

          <div className="bg-white rounded-2xl shadow p-6">
            <Users className="text-indigo-600" size={34} />
            <h2 className="text-3xl font-bold mt-4">
              {team.status}
            </h2>
            <p className="text-slate-500">
              Team Members 
            </p>
            {team?.members?.length || "No member yet,Add members"}
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <FolderKanban className="text-green-600" size={34} />
              
                <div>
                   <p className="text-slate-500">
              Active Projects
            </p>
                  {team?.projects?.length}
                </div>
          </div>
        </div>

        {/* Team Information */}

        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* Left */}

          <div className="bg-white rounded-2xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">
              Team Information
            </h2>

            <div className="space-y-5">

              <div>
                <p className="text-slate-500">
                  Team Lead
                </p>

                <h3 className="font-semibold text-lg">
                  {team.leader?.name}
                </h3>
              </div>

            </div>

          </div>

          {/* Members */}

          <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6">

            <h2 className="text-2xl font-bold mb-6">
              Team Members
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              {team?.members?.map((member) => (

                <div
                  key={member._id}
                  className="border rounded-xl p-5 flex justify-between items-center hover:bg-slate-50"
                >
                  <div>

                    <h3 className="font-semibold">
                      {member.name}
                    </h3>
                     <p className="text-slate-900">
                      {member.email}
                    </p>
                    <p className="text-slate-500">
                      {member.role}
                    </p>

                  </div>

                  <Users
                    size={24}
                    className="text-indigo-600"
                  />

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Projects */}

        <div className="bg-white rounded-2xl shadow p-6 mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Active Projects
          </h2>

          <div className="grid md:grid-cols-3 gap-5">

            {team?.projects?.map((project, index) => (

              <div
                key={index}
                onClick={()=>navigate(`/admin/projects/${project._id}`)}
                className="border rounded-xl p-5 hover:border-indigo-500 transition"
              >

                <FolderKanban
                  className="text-indigo-600 mb-3"
                  size={30}
                />

                <h3 className="font-semibold text-lg">
                  {project.name}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default TeamDetails;