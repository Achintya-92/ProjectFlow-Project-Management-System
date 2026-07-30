import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/admin/AdminNavbar";

function AdminLayout() {
  return (
    <>
      <AdminNavbar />
      <main className="bg-slate-100 min-h-screen">
        <Outlet />
      </main>
    </>
  );
}

export default AdminLayout;