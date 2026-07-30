import { Outlet } from "react-router-dom";
import Navbar from "../component/common/Navbar";
import Footer from "../component/common/Footer";

function MainLayout() {
 console.log("MainLayout Rendered");
  return (
    <>
        <Navbar/>
      <main className="">
        <Outlet />
      </main>
           <Footer />
    </>
  );
}

export default MainLayout;