import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovies, updateMovie } from "./features/adminSlice";
import toast from "react-hot-toast";

const EditMoviePage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { movies, loading } = useSelector((state) => state.admin);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    duration: "",
    language: "",
    genre: "",
    releaseDate: "",
  });

  // ✅ Load movies if not already loaded
  useEffect(() => {
    if (!movies.length) {
      dispatch(fetchMovies());
    }
  }, [dispatch, movies.length]);

  // ✅ Set previous movie data
  useEffect(() => {
    const movie = movies.find((m) => m._id === id);
    if (movie) {
      setFormData({
        title: movie.title || "",
        description: movie.description || "",
        duration: movie.duration || "",
        language: movie.language || "",
        genre: movie.genre || "",
        releaseDate: movie.releaseDate?.slice(0, 10) || "",
      });
    }
  }, [movies, id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      updateMovie({
        id,
        formData,
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
      toast.success("Movie Updated Successfully");
      navigate("/admin/add-movie");
    } else {
      toast.error("Update Failed");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Edit Movie
        </h2>

        <form onSubmit={handleUpdate} className="space-y-4">

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            placeholder="Duration"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            name="language"
            value={formData.language}
            onChange={handleChange}
            placeholder="Language"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Genre"
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="date"
            name="releaseDate"
            value={formData.releaseDate}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate("/admin/add-movie")}
              className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg"
            >
              Update Movie
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default EditMoviePage;
