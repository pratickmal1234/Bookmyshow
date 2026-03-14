import { useEffect, useState } from "react";
import { FaBars, FaVideo } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar";
import { useDispatch, useSelector } from "react-redux";

import ShowList from "./ShowList";
import { addShow, fetchMovies, fetchScreens, fetchTheatres } from "../../components/features/adminSlice";
import toast from "react-hot-toast";

export default function AddShow() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const { movies, theatres, screens } = useSelector(
    (state) => state.admin
  );

  const [formData, setFormData] = useState({
    movieId: "",
    theatreId: "",
    screenId: "",
    showTime: "",
    price: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    dispatch(fetchMovies());
    dispatch(fetchTheatres());
    dispatch(fetchScreens());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(addShow(formData));

    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Show added successfully");

      setFormData({
        movieId: "",
        theatreId: "",
        screenId: "",
        showTime: "",
        price: "",
      });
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
          <FaVideo size={26} className="text-indigo-600" />
          <h1 className="text-2xl md:text-3xl font-bold">
            Add Show
          </h1>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 max-w-4xl mb-12">
          <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">

            <select name="movieId" value={formData.movieId} onChange={handleChange} className="p-3 border rounded-lg" required>
              <option value="">Select Movie</option>
              {movies?.map((m) => (
                <option key={m._id} value={m._id}>{m.title}</option>
              ))}
            </select>

            <select name="theatreId" value={formData.theatreId} onChange={handleChange} className="p-3 border rounded-lg" required>
              <option value="">Select Theatre</option>
              {theatres?.map((t) => (
                <option key={t._id} value={t._id}>{t.name}</option>
              ))}
            </select>

            <select name="screenId" value={formData.screenId} onChange={handleChange} className="p-3 border rounded-lg" required>
              <option value="">Select Screen</option>
              {screens?.map((s) => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>

            <input type="datetime-local" name="showTime" value={formData.showTime} onChange={handleChange} className="p-3 border rounded-lg" required />

            <input type="number" name="price" placeholder="Ticket Price" value={formData.price} onChange={handleChange} className="p-3 border rounded-lg md:col-span-2" required />

            <button className="md:col-span-2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700">
              Add Show 
            </button>

          </form>
        </div>

        <ShowList />

      </div>
    </div>
  );
}
