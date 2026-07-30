import { Link, NavLink } from "react-router-dom";
import { Menu, Bell, Search } from "lucide-react";
import { useState,useEffect } from "react";
import { API_URL } from "../../config/api";
import { useParams } from "react-router-dom";

function Navbar() {
const [menuOpen, setMenuOpen] = useState(false);
const { id } = useParams();
const [project, setProject] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const token = localStorage.getItem("token");
const [logInUser,setLogInUser]=useState(null);
const userId=localStorage.getItem("userId");

 useEffect(() => {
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

      setLogInUser(data.project);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
 });

const ishide = logInUser?.role=="manager"||logInUser?.role=="owner" ? false : true;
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
  
          <Link
            to="/login"
            className="hidden md:block px-5 py-2.5 text-slate-300 hover:text-white transition"
          >
            Login
          </Link>


        <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            About
        </NavLink>

        <NavLink
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 text-white hover:bg-slate-800"
        >
            Dashboard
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
            to="/admin"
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

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-indigo-400"
                  : "text-slate-300 hover:text-white"
              }`
            }
          >
            About
          </NavLink>
        </nav>

        {/* Right Side */}

        <div className="flex items-center gap-4">

          {/* Search */}

          {/* Notifications */}

          <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white transition black">
            <Bell size={18} color="black"/>
          </button>

          {/* Login */}

          <Link
            to="/login"
            className="hidden md:block px-5 py-2.5 text-black hover:text-white transition text-black"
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

export default Navbar;
