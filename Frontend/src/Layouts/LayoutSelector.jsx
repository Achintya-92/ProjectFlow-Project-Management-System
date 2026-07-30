import { useUsers } from "../user/userContext";
import AdminLayout from "../Layouts/AdminLayout";
import MainLayout from "../layouts/MainLayout";

function LayoutSelector() {
  const { logInUser,users,ishide } = useUsers();
console.log(logInUser);
  return ishide ? <MainLayout /> : <AdminLayout />;
}

export default LayoutSelector;