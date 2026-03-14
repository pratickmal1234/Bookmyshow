import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

const UserLayout = () => {
  return (
    <>
      <AdminSidebar />
      <Outlet />
      
    </>
  );
};

export default UserLayout;
