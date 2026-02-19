import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchTheatres, updateTheatre } from "./features/adminSlice";

export default function EditTheatrePage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { theatres, loading } = useSelector((state) => state.admin);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    totalScreen: ""
  });

  // Fetch theatres if empty
  useEffect(() => {
    if (theatres.length === 0) {
      dispatch(fetchTheatres());
    }
  }, [dispatch, theatres.length]);

  // Load selected theatre data
  useEffect(() => {
    const theatre = theatres.find((t) => t._id === id);
    if (theatre) {
      setFormData({
        name: theatre.name,
        location: theatre.location,
        totalScreen: theatre.totalScreen
      });
    }
  }, [theatres, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await dispatch(updateTheatre({ id, formData }));
    navigate("/admin/theater"); // 🔥 Back to list
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg">

        <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          ✏️ Edit Theatre
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Theatre Name"
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="text"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            placeholder="Location"
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="number"
            value={formData.totalScreen}
            onChange={(e) =>
              setFormData({ ...formData, totalScreen: e.target.value })
            }
            placeholder="Total Screens"
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <div className="flex justify-between pt-5">

            <button
              type="button"
              onClick={() => navigate("/admin/theater")}
              className="px-6 py-3 rounded-xl bg-gray-400 text-white font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              Update Theatre
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
