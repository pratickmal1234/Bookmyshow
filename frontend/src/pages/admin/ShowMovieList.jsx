import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteMovie, fetchMovies } from "../../components/features/adminSlice";
import DeleteModal from "../../components/DeleteModal";
import { useNavigate } from "react-router-dom";

export default function ShowMovieList() {

  const dispatch = useDispatch();
  const { movies, loading } = useSelector((state) => state.admin);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="mt-10 text-center">
        <p className="text-lg font-semibold text-indigo-600 animate-pulse">
          Loading movies...
        </p>
      </div>
    );
  }

  return (
    <div className="mt-20">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          🎬 Movie Collection
        </h2>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-full shadow-lg text-sm font-semibold">
          {movies?.length || 0} Movies
        </div>
      </div>

      {/* Movie Grid */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

        {movies?.map((movie) => (
          <div
            key={movie._id}
            className="group relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
          >

            {/* Poster Section */}
            {movie.poster && (
              <div className="relative h-72 overflow-hidden">
                <img
                  src={`http://localhost:8008${movie.poster}`}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

                {/* Genre Badge */}
                <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                  {movie.genre}
                </span>

                {/* Duration Badge */}
                <span className="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md">
                  ⏳ {movie.duration}
                </span>
              </div>
            )}

            {/* Content Section */}
            <div className="p-7 space-y-4">

              <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition">
                {movie.title}
              </h3>

              <p className="text-gray-600 text-sm line-clamp-2">
                {movie.description}
              </p>

              {/* Info Row */}
              <div className="flex justify-between text-sm text-gray-500 pt-2 border-t">
                <span>🌍 {movie.language}</span>
                <span>📅 {movie.releaseDate}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4">
                <button
                  onClick={() => navigate(`/admin/edit-movie/${movie._id}`)}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-md hover:shadow-xl transition transform hover:scale-105"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    setSelectedId(movie._id);
                    setIsDeleteOpen(true);
                  }}
                  className="px-5 py-2 rounded-full bg-red-500/90 text-white text-sm font-semibold shadow-md hover:bg-red-600 transition transform hover:scale-105"
                >
                  Delete
                </button>


              </div>

            </div>
          </div>
        ))}

      </div>

      {movies?.length === 0 && (
        <div className="text-center mt-16 text-gray-400 text-lg">
          🎥 No movies added yet.
        </div>
      )}

      <DeleteModal
        isOpen={isDeleteOpen}
        title="Delete Movie?"
        message="This movie will be permanently removed."
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedId(null);
        }}
        onConfirm={async () => {
          await dispatch(deleteMovie(selectedId));
          setIsDeleteOpen(false);
          setSelectedId(null);
          alert("deleted")
        }}
      />


    </div>
  );

}
