import { Outlet } from "react-router-dom";
import {useUsers} from "../user/userContext";

function AdminRoute() {
    const {logInUser, userError, userLoading,ishide } = useUsers();
    if(!ishide){
     alert("Owner and Manager Access Only!");
    }
  return <Outlet />;
}

export default AdminRoute;