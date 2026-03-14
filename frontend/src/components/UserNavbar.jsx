
import ProfileModal from "./ProfileModal ";



import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import api from "../api";

const UserNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const location = useLocation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/user/GetProfilePic");
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setCurrentUser(res.data.user);
      } catch (error) {
        console.log(error);
      }
    };

    fetchUser();
  }, []);

  const refreshUser = (updatedUser) => {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setCurrentUser(updatedUser);
  };

  const navItems = [
    { name: "Home", path: "/user/home" },
    { name: "Movies", path: "/user/show" },
    { name: "My Favourite", path: "/user/myFavourites" },
    { name: "About Us", path: "/user/aboutUs" },
    { name: "Contact", path: "/user/contact" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-white text-indigo-600 font-bold shadow-md group-hover:scale-110 transition duration-300">
                +
              </div>
              <span className="text-xl font-bold text-white tracking-wide group-hover:tracking-wider transition-all duration-300">
                CineBook
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-6 text-white font-medium">
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={index}
                    to={item.path}
                    className={`relative px-4 py-2 rounded-lg transition duration-300 
                    ${
                      isActive
                        ? "bg-white/20 text-orange-300 shadow-md"
                        : "hover:bg-white/10 hover:text-orange-300"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <Link to="/user/myBooking">
                <button
                  className={`px-5 py-2 rounded-xl font-semibold transition-all duration-300
                  ${
                    location.pathname === "/user/myBooking"
                      ? "bg-orange-600 shadow-lg scale-105"
                      : "bg-orange-500 hover:bg-orange-600 hover:shadow-orange-500/40 hover:shadow-lg hover:scale-105"
                  }`}
                >
                  My Booking
                </button>
              </Link>

              {/* Profile */}
              <div
                onClick={() => setShowModal(true)}
                className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
              >
                <img
                  src={
                    currentUser?.profilePic
                      ? `http://localhost:8008${currentUser.profilePic}`
                      : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="profile"
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md group-hover:scale-110 group-hover:border-orange-300 transition duration-300"
                />
                <span className="text-xs text-white group-hover:text-orange-300 transition">
                  {currentUser?.firstName}
                </span>
              </div>
            </div>

            {/* Mobile Icon */}
            <div
              className="lg:hidden cursor-pointer text-white"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </div>
          </div>
        </div>

        {/* 🔥 Mobile Menu */}
        <div
          className={`lg:hidden bg-indigo-700/95 backdrop-blur-md transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-[500px] py-4" : "max-h-0"
          }`}
        >
          <div className="flex flex-col items-center gap-4 text-white font-medium">

            {navItems.map((item, index) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-2 rounded-lg w-4/5 text-center transition 
                  ${
                    isActive
                      ? "bg-white/20 text-orange-300"
                      : "hover:bg-white/10 hover:text-orange-300"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}

            <Link
              to="/user/myBooking"
              onClick={() => setMenuOpen(false)}
              className="w-4/5"
            >
              <button className="w-full px-5 py-2 rounded-xl font-semibold bg-orange-500 hover:bg-orange-600 transition">
                My Booking
              </button>
            </Link>

            {/* Mobile Profile */}
            <div
              onClick={() => {
                setShowModal(true);
                setMenuOpen(false);
              }}
              className="flex flex-col items-center gap-2 mt-4 cursor-pointer"
            >
              <img
                src={
                  currentUser?.profilePic
                    ? `http://localhost:8008${currentUser.profilePic}`
                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="profile"
                className="w-14 h-14 rounded-full object-cover border-2 border-white"
              />
              <span className="text-white">
                {currentUser?.firstName}
              </span>
            </div>
          </div>
        </div>
      </nav>

      <ProfileModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        currentUser={currentUser}
        refreshUser={refreshUser}
      />
    </>
  );
};

export default UserNavbar;