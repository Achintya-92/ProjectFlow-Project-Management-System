import { Link } from "react-router-dom";
import {
  ArrowRight
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">

      <div className="absolute -top-20 left-0 h-72 w-72 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-20">

        {/* Top */}
        <div className="grid lg:grid-cols-4 gap-14">

          {/* Brand */}

          <div className="lg:col-span-2">

            <span className="inline-flex items-center rounded-full bg-indigo-600/20 border border-indigo-500/30 px-4 py-2 text-sm text-indigo-300">
              🚀 Trusted by Modern Teams
            </span>

            <h2 className="text-5xl font-black mt-6 tracking-tight">
              ProjectFlow
            </h2>

            <p className="mt-6 text-slate-400 leading-8 max-w-lg">
              Streamline projects, collaborate effortlessly,
              manage deadlines, and keep your entire team aligned
              with one powerful workspace.
            </p>

            {/* Newsletter */}

            <div className="mt-10 flex flex-col sm:flex-row gap-4">

              <div className="flex items-center bg-slate-900 rounded-xl border border-slate-800 px-4 flex-1">

                {/* <Mail size={18} className="text-slate-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent w-full px-3 py-4 outline-none placeholder:text-slate-500"
                /> */}

              </div>

              <button className="bg-indigo-600 hover:bg-indigo-700 transition rounded-xl px-7 font-semibold flex items-center justify-center gap-2">

                Subscribe

                <ArrowRight size={18} />

              </button>

            </div>

          </div>

          {/* Product */}

          <div>

            <h3 className="text-lg font-bold mb-6">
              Product
            </h3>

            <div className="space-y-4">

              <Link className="block text-slate-400 hover:text-white transition">
                Dashboard
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Projects
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Tasks
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Calendar
              </Link>

            </div>

          </div>

          {/* Company */}

          <div>

            <h3 className="text-lg font-bold mb-6">
              Company
            </h3>

            <div className="space-y-4">

              <Link className="block text-slate-400 hover:text-white transition">
                About
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Contact
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Privacy
              </Link>

              <Link className="block text-slate-400 hover:text-white transition">
                Terms
              </Link>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="border-t border-slate-800 mt-16 pt-8">

          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <div>

              <p className="text-slate-400">
                © 2026 ProjectFlow. All rights reserved.
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Built with React • Node.js • Express • MongoDB
              </p>

            </div>

            {/* Social */}

            <div className="flex items-center gap-5">

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaGithub size={30} />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaLinkedin size={30} />
              </a>

              <a
                href="#"
                className="h-11 w-11 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 transition"
              >
                <FaTwitter size={30} />
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;