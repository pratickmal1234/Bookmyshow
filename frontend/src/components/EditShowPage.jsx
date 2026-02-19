import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
    fetchMovies,
    fetchScreens,
    fetchShows,
    fetchTheatres,
    updateShow
} from "./features/adminSlice";

export default function EditShowPage() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { shows, movies, theatres, screens, loading } =
        useSelector((state) => state.admin);

    const [formData, setFormData] = useState({
        movieId: "",
        theatreId: "",
        screenId: "",
        showTime: "",
        price: ""
    });

    // ✅ Fetch all required data properly
    useEffect(() => {
        dispatch(fetchShows());
        dispatch(fetchMovies());
        dispatch(fetchTheatres());
        dispatch(fetchScreens());
    }, [dispatch]);

    // ✅ Load selected show safely
    useEffect(() => {
        if (!shows.length) return;

        const show = shows.find((s) => s._id === id);

        if (show) {
            setFormData({
                movieId: show.movieId?._id || "",
                theatreId: show.theatreId?._id || "",
                screenId: show.screenId?._id || "",
                showTime: show.showTime
                    ? new Date(show.showTime).toISOString().slice(0, 16)
                    : "",
                price: show.price ?? ""
            });
        }
    }, [shows, id]);

    // ✅ Submit with safe payload
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            movieId: formData.movieId || undefined,
            theatreId: formData.theatreId || undefined,
            screenId: formData.screenId || undefined,
            showTime: formData.showTime,
            price: Number(formData.price)
        };



        await dispatch(updateShow({ id, formData: payload }));
        navigate("/admin/show");
    };

    if (loading) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
            <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-xl">

                <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    ✏️ Edit Show
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <select
                        value={formData.movieId || ""}
                        onChange={(e) =>
                            setFormData({ ...formData, movieId: e.target.value })
                        }
                        className="w-full p-4 border rounded-xl"
                    >
                        <option value="">Select Movie</option>
                        {movies.map((m) => (
                            <option key={m._id} value={m._id}>
                                {m.title}
                            </option>
                        ))}
                    </select>

                    <select
                        value={formData.theatreId || ""}
                        onChange={(e) =>
                            setFormData({ ...formData, theatreId: e.target.value })
                        }
                        className="w-full p-4 border rounded-xl"
                    >
                        <option value="">Select Theatre</option>
                        {theatres.map((t) => (
                            <option key={t._id} value={t._id}>
                                {t.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={formData.screenId || ""}
                        onChange={(e) =>
                            setFormData({ ...formData, screenId: e.target.value })
                        }
                        className="w-full p-4 border rounded-xl"
                    >
                        <option value="">Select Screen</option>
                        {screens.map((s) => (
                            <option key={s._id} value={s._id}>
                                {s.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="datetime-local"
                        value={formData.showTime || ""}
                        onChange={(e) =>
                            setFormData({ ...formData, showTime: e.target.value })
                        }
                        className="w-full p-4 border rounded-xl"
                    />

                    <input
                        type="number"
                        value={formData.price || ""}
                        onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                        }
                        placeholder="Ticket Price"
                        className="w-full p-4 border rounded-xl"
                    />

                    <div className="flex justify-between pt-5">
                        <button
                            type="button"
                            onClick={() => navigate("/admin/show")}
                            className="px-6 py-3 rounded-xl bg-gray-400 text-white"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:scale-105 transition"
                        >
                            Update Show
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
