import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export const UserLogin = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ LOGIN LOGIC
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     setLoading(true);

  //     const res = await axios.post(
  //       "http://localhost:8008/user/login",
  //       formData,
  //       { withCredentials: true } // VERY IMPORTANT (cookie er jonno)
  //     );

  //     if (res.status === 200) {

  //       localStorage.removeItem("user");

  //       localStorage.setItem(
  //         "user",
  //         JSON.stringify(res.data.user)
  //       );
  //       console.log(res.data.user);

  //       alert(res.data.message);

  //       // 👉 login success hole redirect
  //       navigate("/user/home");
  //     }
  //   } catch (error) {

  //     const msg =
  //       error.response?.data?.message ||
  //       error.response?.data?.errors?.[0] ||
  //       "Login failed";

  //     alert(msg);

  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const res = await axios.post(
      "http://localhost:8008/user/login",
      formData,
      { withCredentials: true }
    );


    if (res.status===200) {
        localStorage.removeItem("user");

      // 🔥 IMPORTANT
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

     
//  console.log(res.data.user);

        toast.success(res.data.message);

      navigate("/user/home");
    }

  } catch (error) {
    // console.log(error.response?.data);
    toast.error(error.response?.data?.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">

      <div className="bg-white/10 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-[400px] border border-white/20">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back 👋
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <div className="flex justify-end">
            <Link to="/user/forgetPassword">
              <span className="text-sm text-white/80 cursor-pointer hover:underline">
                Forgot Password?
              </span>
            </Link>
          </div>

          {/* ✅ Loading Button */}
          <button
            disabled={loading}
            className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:scale-105 transition duration-300 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-white/80 text-sm text-center mt-4">
          Don’t have an account?
          <Link to="/">
            <span className="font-bold cursor-pointer hover:underline ml-1">
              Register
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
};














