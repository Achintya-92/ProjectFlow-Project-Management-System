import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import Navbar from "../component/common/Navbar";

function Home() {
const images = [
  // Team planning & project discussion
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=80",

  // Developers working together
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=80",

  // Agile meeting / brainstorming
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=80",

  // Coding & software development
  "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1920&q=80",

  // Modern workspace with developers
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80",

  // Team collaboration on project
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1920&q=80",
];
const [current, setCurrent] = useState(0);
useEffect(() => {
  const timer = setInterval(() => {
    setCurrent((prev) => (prev + 1) % images.length);
  }, 4000);

  return () => clearInterval(timer);
}, []);

    return ( 
        <>
        <Navbar/>
<div className="hero relative h-[57vh] sm:h-[70vh] lg:h-[67vh] ">

    {/* Background Image */}
<img
  src={images[current]}
  alt="Hero"
  className="
absolute
insert-0
w-full
h-full
object-cover
object-center
"
/>

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/55"></div>
    <div className="relative z-10 flex h-full items-center px-8 lg:px-30">

  <div className="max-w-3xl text-white">

    <span className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold">
      🚀 Workflow Pro 2026
    </span>

    <h1 className="mt-8 font-extrabold
leading-tight
text-[clamp(2.2rem,5vw,3rem)]">

      Manage Projects,

      <span className="text-indigo-400">
        {" "}Collaborate Better,
      </span>

      Deliver Faster.

    </h1>

    <p className="mt-8 text-base
leading-relaxed
text-gray-200
text-[clamp(1rem,2vw,1.3rem)]">

      Workflow Pro helps teams plan projects, assign tasks,
      track progress, manage deadlines, and collaborate in one
      modern workspace.

    </p>

    <div className="mt-10 flex flex-wrap gap-5">

      <Link to="/register">

        <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
px-[clamp(.9rem,1.9vw,1.9rem)]
py-[clamp(.8rem,1vw,1rem)]
text-[clamp(.9rem,1.3vw,1.2rem)]
 font-semibold hover:bg-indigo-700 transition">

          Get Started

        </button>

      </Link>

      <Link to="/login">

        <button className="rounded-xl border border-white px-[clamp(1rem,2vw,2rem)]
py-[clamp(.7rem,1vw,1rem)]
text-[clamp(.9rem,1.3vw,1.2rem)]
 font-semibold hover:bg-white hover:text-black transition">
          Login

        </button>

      </Link>

    </div>

  </div>

</div>
</div>
<section className="bg-slate-50 py-14
sm:py-20
lg:pt-12 lg:pb-35
">

<div className="max-w-7xl mx-auto
px-4
sm:px-6
lg:px-10">

<h2 className="text-[clamp(2rem,4vw,2rem)] font-bold text-center">

Everything Your Team Needs

</h2>

<p className="text-center text-gray-500 mt-5 text-lg">

Organize projects, collaborate with teammates, and stay productive.

</p>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

<div className="bg-white rounded-2xl shadow-md p-5
sm:p-6
lg:p-8 hover:shadow-xl transition">

<div className="text-5xl">
📁
</div>

<h3 className="text-2xl font-bold mt-5">

Project Management

</h3>

<p className="mt-4 text-gray-600">

Create unlimited projects and organize work efficiently.

</p>

</div>

<div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

<div className="text-5xl">
✅
</div>

<h3 className="text-2xl font-bold mt-5">

Task Tracking

</h3>

<p className="mt-4 text-gray-600">

Assign tasks, update status, and monitor progress in real time.

</p>

</div>

<div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

<div className="text-5xl">
👥
</div>

<h3 className="text-2xl font-bold mt-5">

Team Collaboration

</h3>

<p className="mt-4 text-gray-600">

Invite teammates, share updates, and work together seamlessly.

</p>

</div>

<div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition">

<div className="text-5xl">
📊
</div>

<h3 className="text-2xl font-bold mt-5">

Analytics Dashboard

</h3>

<p className="mt-4 text-gray-600">

Visualize project progress with reports and performance metrics.

</p>

</div>

</div>

</div>

</section>
{/* <section className="bg-indigo-600 text-white py-20">

<div className="max-w-7xl mx-auto px-6">

<div className="grid md:grid-cols-4 gap-10 text-center">

<div>
<h2 className="text-5xl font-bold">500+</h2>
<p className="mt-3">Projects Managed</p>
</div>

<div>
<h2 className="text-5xl font-bold">10K+</h2>
<p className="mt-3">Tasks Completed</p>
</div>

<div>
<h2 className="text-5xl font-bold">250+</h2>
<p className="mt-3">Teams</p>
</div>

<div>
<h2 className="text-5xl font-bold">99.9%</h2>
<p className="mt-3">System Uptime</p>
</div>

</div>

</div>

</section> */}

        </>
     );
}

export default Home;
