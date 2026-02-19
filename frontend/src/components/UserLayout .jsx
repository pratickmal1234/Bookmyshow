import { Outlet } from "react-router-dom";
import UserNavbar from "./UserNavbar";
import Footer from "./Footer";

const UserLayout = () => {
  return (
    <>
      <UserNavbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default UserLayout;
