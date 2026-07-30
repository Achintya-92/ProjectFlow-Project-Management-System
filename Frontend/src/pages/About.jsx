import {
  Award,
  ShieldCheck,
  Truck,
  Users,
  Target,
  HeartHandshake,
} from "lucide-react";


function About() {
const features = [
  {
    icon: ShieldCheck,
    title: "Secure Workspace",
    description:
      "Protect your projects with secure authentication and role-based access control.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Collaborate with teammates in real time through shared projects and task assignments.",
  },
  {
    icon: Target,
    title: "Task Tracking",
    description:
      "Monitor task status, deadlines, and priorities with an organized workflow.",
  },
  {
    icon: Award,
    title: "Performance Analytics",
    description:
      "Gain insights into team productivity with project reports and dashboards.",
  },
];

  return (
    <>
    <section className="bg-slate-50">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-blue-700 text-white">

        <div className="max-w-5xl mx-auto px-6 py-24 text-center">

        <h1 className="text-3xl md:text-6xl font-bold">
  About ProjectFlow
</h1>

<p className="mt-6 max-w-3xl mx-auto text-lg text-indigo-100 leading-8">
  ProjectFlow is a modern project management platform designed to help teams
  plan projects, collaborate efficiently, assign tasks, and track progress
  from one centralized workspace.
</p>
        </div>

      </div>

      {/* Company Story */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div>

            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200"
              alt="About Store"
              className="rounded-3xl shadow-xl"
            />

          </div>

          <div>

            <span className="text-indigo-600 font-semibold uppercase tracking-wider">
              Who We Are
            </span>

            <h2 className="text-4xl font-bold mt-4">
            Building Better Teams Through Smart Collaboration
            </h2>

<p className="text-gray-600 mt-6 leading-8">
Our goal is to simplify project management for teams of every size.
ProjectFlow combines task management, team collaboration, deadlines,
and progress tracking into one intuitive platform.
</p>

<p className="text-gray-600 mt-5 leading-8">
Whether you're managing a college project, startup, freelance clients,
or enterprise teams, ProjectFlow helps you stay organized and productive.
We believe successful projects begin with clear communication,
well-defined goals, and real-time collaboration.
</p>

          </div>

        </div>

      </div>

      {/* Mission & Vision */}

      <div className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            <div className="bg-slate-50 rounded-3xl p-10 shadow">

              <Target
                size={42}
                className="text-indigo-600"
              />

              <h3 className="text-3xl font-bold mt-6">
                Our Mission
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                To empower individuals and teams with intuitive project management tools
that improve productivity, collaboration, and project success.
              </p>

            </div>

            <div className="bg-slate-50 rounded-3xl p-10 shadow">

              <HeartHandshake
                size={42}
                className="text-green-600"
              />

              <h3 className="text-3xl font-bold mt-6">
                Our Vision
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                To become a trusted platform that enables organizations around the world
to deliver projects efficiently through innovation, transparency,
and seamless teamwork.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Features */}

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Why Choose Us
          </h2>

          <p className="text-gray-600 mt-4">
            Everything we do is focused on providing the best shopping
            experience.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition"
              >

                <div className="w-16 h-16 rounded-xl bg-indigo-100 flex items-center justify-center">

                  <Icon
                    size={30}
                    className="text-indigo-600"
                  />

                </div>

                <h3 className="text-xl font-bold mt-6">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
</>
  );
}

export default About;