import { Link } from "react-router-dom";
import {
  FolderKanban,
  Plus,
  Search,
  Users,
  CalendarDays,
} from "lucide-react";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Project Management System",
      description:
        "Develop a complete MERN based project management application.",
      status: "In Progress",
      progress: 75,
      team: 5,
      dueDate: "15 Aug 2026",
    },
    {
      id: 2,
      name: "E-Commerce Platform",
      description:
        "Build a scalable ecommerce website with authentication and payments.",
      status: "Completed",
      progress: 100,
      team: 4,
      dueDate: "20 Jun 2026",
    },
    {
      id: 3,
      name: "AI Resume Builder",
      description:
        "Create an AI-powered resume builder with PDF export.",
      status: "Planning",
      progress: 20,
      team: 3,
      dueDate: "10 Sep 2026",
    },
  ];

  return (
    <section className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-10">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              Projects
            </h1>

            <p className="text-slate-500 mt-2">
              Organize, manage and monitor all your projects.
            </p>
          </div>

          <Link
            to="/projects/create"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 w-fit"
          >
            <Plus size={20} />
            New Project
          </Link>

        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow p-5 mb-10">

          <div className="relative">

            <Search
              className="absolute left-4 top-3.5 text-slate-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search projects..."
              className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >

              <div className="p-6">

                <div className="flex justify-between items-start">

                  <FolderKanban
                    size={42}
                    className="text-indigo-600"
                  />

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : project.status === "Planning"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {project.status}
                  </span>

                </div>

                <h2 className="text-2xl font-bold mt-6">
                  {project.name}
                </h2>

                <p className="text-slate-500 mt-3 leading-7">
                  {project.description}
                </p>

                {/* Progress */}
                <div className="mt-6">

                  <div className="flex justify-between mb-2">

                    <span className="font-medium">
                      Progress
                    </span>

                    <span>
                      {project.progress}%
                    </span>

                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-3">

                    <div
                      className="bg-indigo-600 h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    ></div>

                  </div>

                </div>

                {/* Footer */}
                <div className="flex justify-between mt-8 text-slate-500 text-sm">

                  <div className="flex items-center gap-2">
                    <Users size={18} />
                    {project.team} Members
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    {project.dueDate}
                  </div>

                </div>

                <Link
                  to={`/projects/${project.id}`}
                  className="block mt-8 text-center bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold"
                >
                  Open Project
                </Link>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;