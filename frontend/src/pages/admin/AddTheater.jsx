import { useState } from "react";
import { useDispatch } from "react-redux";
import { FaBars, FaTheaterMasks } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar";
import TheatreListPage from "./TheatreListPage";
import { addTheatre } from "../../components/features/adminSlice";
import toast from "react-hot-toast";

export default function AddTheatre() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    totalScreen: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(addTheatre(formData));

    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Theatre added successfully");
      setFormData({ name: "", location: "", totalScreen: "" });
    } else {
       toast.error(result.payload.errors);
      
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-lg shadow"
      >
        <FaBars />
      </button>

      <AdminSidebar open={open} setOpen={setOpen} />

      <div className="flex-1 w-full p-5 md:p-10 lg:ml-64">

        <div className="flex items-center gap-3 mb-8">
          <FaTheaterMasks size={28} className="text-indigo-600" />
          <h1 className="text-2xl md:text-3xl font-bold">
            Add Theatre
          </h1>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 max-w-4xl mb-10">

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 md:grid-cols-2"
          >
            <input
              type="text"
              name="name"
              placeholder="Theatre Name"
              value={formData.name}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />

            <input
              type="number"
              name="totalScreen"
              placeholder="Total Screens"
              value={formData.totalScreen}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition hover:scale-[1.02]"
              >
                Add Theatre 
              </button>
            </div>
          </form>
        </div>

        {/* 🔥 List Component */}
        <TheatreListPage />

      </div>
    </div>
  );
}
