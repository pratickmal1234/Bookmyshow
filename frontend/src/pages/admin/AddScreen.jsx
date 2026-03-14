import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaBars, FaVideo } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar";
import { addScreen, fetchTheatres } from "../../components/features/adminSlice";
import ShowScreenList from "./ShowScreenList";
import toast from "react-hot-toast";


export default function AddScreen() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const { theatres } = useSelector((state) => state.admin);

  const [formData, setFormData] = useState({
    theatreId: "",
    name: "",
    totalSeats: "",
  });

  useEffect(() => {
    dispatch(fetchTheatres());
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(addScreen(formData));

    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Screen Added Successfully");

      setFormData({
        theatreId: "",
        name: "",
        totalSeats: "",
      });
    } else {
       toast.error(result.payload.errors);
      
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-lg shadow"
      >
        <FaBars />
      </button>
      <AdminSidebar open={open} setOpen={setOpen} />

      <main className="flex-1 p-4 md:p-10 lg:ml-64">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          🎥 Add Screen
        </h1>


        {/* FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-xl mb-12 border">
          <form onSubmit={handleSubmit} className="space-y-5">

            <select
              name="theatreId"
              value={formData.theatreId}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            >
              <option value="">Select Theatre</option>
              {theatres.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name} - {t.city}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="name"
              placeholder="Screen Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            />

            <input
              type="number"
              name="totalSeats"
              placeholder="Total Seats"
              value={formData.totalSeats}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
              required
            />

            <button className="w-full py-3 rounded-lg text-white font-semibold bg-indigo-600">
              ➕ Add Screen
            </button>
          </form>
        </div>

        {/* 🔥 Separate Component */}
        <ShowScreenList />
      </main>
    </div>
  );
}
