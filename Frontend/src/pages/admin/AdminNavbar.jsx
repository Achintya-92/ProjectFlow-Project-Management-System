import { Link, NavLink } from "react-router-dom";
import { Menu, Bell, Search } from "lucide-react";
import { useState } from "react";

function AdminNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-600">
        {menuOpen && (
    <div className="lg:hidden bg-slate-900 border-t border-slate-700">

        <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Home
        </NavLink>

        <NavLink
            to="/admin/projects"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Projects
        </NavLink>

        <NavLink
            to="/admin/teams"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Teams
        </NavLink>

        <NavLink
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Dashboard
        </NavLink>

         <NavLink
            to="/admin/Tasks"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Tasks
        </NavLink>

       <NavLink
            to="/admin/calendar"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Calendar
        </NavLink>

         <NavLink
            to="/admin/activity"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Activity
        </NavLink>
    </div>
)}

          <div className="w-full h-20 px-6 lg:px-10 flex items-center justify-between">


        {/* Logo */}

        <Link
          to="/"
          className="lg:items-left flex items-center gap-3"
        >
          <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
            PF
          </div>

          <div>
            <h1 className="text-white text-2xl font-black">
              ProjectFlow
            </h1>

            <p className="text-xs text-slate-400">
              Project Management
            </p>
          </div>
        </Link>

        {/* Navigation */}

        <nav className="lg:ml-30 hidden lg:flex items-center gap-10">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-400"
                  : "text-slate-300 hover:text-white"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/admin/projects"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-400"
                  : "text-slate-300 hover:text-white"
              }`
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/admin/teams"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-400"
                  : "text-slate-300 hover:text-white"
              }`
            }
          >
            Teams
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-400"
                  : "text-slate-300 hover:text-white"
              }`
            }
          >
            Dashboard
          </NavLink>
        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {/* Notifications */}

          <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white transition">
            <Bell size={18} />
          </button>

          {/* Login */}

          <Link
            to="/login"
            className="hidden md:block px-5 py-2.5 text-slate-300 hover:text-white transition"
          >
            Login
          </Link>

          {/* Mobile */}

        <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="lg:hidden h-11 w-11 rounded-xl border border-slate-600 flex items-center justify-center"
>
    <Menu size={22} />
</button>

        </div>

      </div>

    </header>
  );
}

export default AdminNavbar;
