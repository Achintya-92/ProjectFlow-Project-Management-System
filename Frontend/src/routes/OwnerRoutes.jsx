import { Outlet, useNavigate } from "react-router-dom";
import { useUsers } from "../user/userContext";
import { useEffect } from "react";

function OwnerRoute() {
  const navigate = useNavigate();
  const {userError, userLoading, isOwner } = useUsers();
   console.log(isOwner);
  useEffect(() => {
    if (!userLoading) {
      if (userError) {
        alert(userError);
        navigate(-1);
      } else if (!isOwner) {
        alert("Owner Access Only!");
        navigate(-1);
      }
    }
  }, [userLoading, userError, isOwner, navigate]);

  if (userLoading) {
    return <p>Checking Authentication...</p>;
  }

  if (userError || !isOwner) {
    return null;
  }

  return <Outlet />;
}

export default OwnerRoute;