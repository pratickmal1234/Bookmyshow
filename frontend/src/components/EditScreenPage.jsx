import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchScreens,
  updateScreen,
  fetchTheatres
} from "./features/adminSlice";

export default function EditScreenPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { screens, theatres, loading } = useSelector((state) => state.admin);

  const [formData, setFormData] = useState({
    name: "",
    totalSeats: "",
    theatreId: ""
  });

  // Fetch screens + theatres
  useEffect(() => {
    if (screens.length === 0) {
      dispatch(fetchScreens());
    }
    if (theatres.length === 0) {
      dispatch(fetchTheatres());
    }
  }, [dispatch, screens.length, theatres.length]);

  // Load selected screen
  useEffect(() => {
    const screen = screens.find((s) => s._id === id);
    if (screen) {
      setFormData({
        name: screen.name,
        totalSeats: screen.totalSeats,
        theatreId: screen.theatreId?._id || ""
      });
    }
  }, [screens, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(updateScreen({ id, formData }));
    navigate("/add-screen");
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg">

        <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          ✏️ Edit Screen
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Screen Name */}
          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Screen Name"
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Total Seats */}
          <input
            type="number"
            value={formData.totalSeats}
            onChange={(e) =>
              setFormData({ ...formData, totalSeats: e.target.value })
            }
            placeholder="Total Seats"
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* Theatre Dropdown */}
          <select
            value={formData.theatreId}
            onChange={(e) =>
              setFormData({ ...formData, theatreId: e.target.value })
            }
            className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          >
            <option value="">Select Theatre</option>
            {theatres.map((theatre) => (
              <option key={theatre._id} value={theatre._id}>
                {theatre.name}
              </option>
            ))}
          </select>

          <div className="flex justify-between pt-5">

            <button
              type="button"
              onClick={() => navigate("/add-screen")}
              className="px-6 py-3 rounded-xl bg-gray-400 text-white font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              Update Screen
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}
