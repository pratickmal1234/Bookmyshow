import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaFilm,
  FaVideo,
  FaChair,
  FaTheaterMasks,
  FaTicketAlt,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";
import { useState } from "react";
import AdminLogoutModal from "./AdminLogoutModal ";
import axios from "axios";

export default function AdminSidebar({ open, setOpen }) {
  const location = useLocation();
  const navigate=useNavigate()

  const menuItems = [
    { name: "Add Movie", path: "/admin/add-movie", icon: <FaFilm /> },
    { name: "Add Theater", path: "/admin/theater", icon: <FaTheaterMasks /> },
    { name: "Add Show", path: "/admin/show", icon: <FaVideo /> },
    { name: "Add Screen", path: "/add-screen", icon: <FaChair /> },
    { name: "Bookings", path: "/admin/bookingUser", icon: <FaTicketAlt /> },
  ];

  const [showModal, setShowModal] = useState(false);

 const handleLogout = async () => {
  try {
    await axios.post(
      "http://localhost:8008/admin/logout",
      {},
      { withCredentials: true }
    );

    // 🔥 Clear all local storage data
    localStorage.removeItem("admin");

    setShowModal(false);

    navigate("/admin/login");
  } catch (error) {
    console.error(error);
  }
};



  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm lg:hidden z-40"
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed top-0 left-0
        w-72 h-screen
        bg-gradient-to-b from-indigo-700 via-indigo-600 to-indigo-800
        text-white
        flex flex-col
        transform transition-all duration-300 ease-in-out
        shadow-2xl
        z-50
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
        `}
      >
        {/* Close Button (Mobile) */}
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden absolute top-5 right-5 text-white/80 hover:text-white transition"
        >
          <FaTimes size={22} />
        </button>

        {/* Logo Section */}
        <div className="px-6 py-6 border-b border-white/20">
          <h1 className="text-2xl font-bold tracking-wide flex items-center gap-2">
            🎬 <span>Admin Panel</span>
          </h1>
          <p className="text-sm text-white/70 mt-1">
            Movie Management System
          </p>
        </div>

        {/* Menu */}
        <div className="flex flex-col gap-3 px-4 py-6 flex-grow overflow-y-auto">
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={index}
                to={item.path}
                className={`
                flex items-center gap-4 px-4 py-3 rounded-xl
                transition-all duration-200
                font-medium tracking-wide
                ${isActive
                    ? "bg-white text-indigo-700 shadow-lg scale-[1.03]"
                    : "hover:bg-white/20 hover:scale-[1.02]"
                  }
                `}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Logout */}
        <div className="p-5 border-t border-white/20">
          <div className="p-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-red-500 hover:bg-red-600 w-full p-3 rounded-lg"
            >
              Logout
            </button>
          </div>
        </div>
       
      </div>
       <AdminLogoutModal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            onConfirm={handleLogout}
          />
    </>
  );
}
