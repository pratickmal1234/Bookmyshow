import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { fetchShows, getFavourites, toggleFavourite } from "./features/userSlice";

const FavouritesShows = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { shows, favourites, loading } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchShows());
    dispatch(getFavourites());
  }, [dispatch]);

  const handleFavourite = (showId) => {
    dispatch(toggleFavourite(showId));
  };

  // 🔥 filter only favourite shows
  const favouriteShows = shows.filter((show) =>
    favourites.includes(show._id)
  );

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white bg-black text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-950 px-6 py-12 text-white">
      <h1 className="text-3xl md:text-4xl font-bold mb-10">
        ❤️ My Favourite Shows
      </h1>

      {favouriteShows.length === 0 ? (
        <p className="text-gray-400 text-lg">
          You have no favourite shows yet.
        </p>
      ) : (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {favouriteShows.map((show) => {
            const isFav = favourites.includes(show._id);

            return (
              <div
                key={show._id}
                className="group relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
              >
                {/* ❤️ Heart */}
                <div className="absolute top-4 right-4 z-20">
                  <FaHeart
                    onClick={() => handleFavourite(show._id)}
                    className={`text-2xl cursor-pointer transition ${
                      isFav
                        ? "text-red-500 scale-110"
                        : "text-gray-400"
                    }`}
                  />
                </div>

                {show.movieId?.poster && (
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={`http://localhost:8008${show.movieId.poster}`}
                      alt={show.movieId.title}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                    <div className="absolute bottom-4 left-4">
                      <h2 className="text-2xl font-bold text-white">
                        {show.movieId?.title}
                      </h2>
                      <p className="text-sm text-gray-200">
                        {show.movieId?.language} • {show.movieId?.duration} min
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-6 space-y-4 text-gray-200">
                  <div>
                    <p className="font-semibold text-white text-lg">
                      🎭 {show.theatreId?.name}
                    </p>
                    <p className="text-gray-400 text-sm">
                      📍 {show.theatreId?.location}
                    </p>
                  </div>

                  <div className="flex justify-between text-sm text-gray-400">
                    <span>🖥 {show.screenId?.name}</span>
                    <span>
                      ⏰ {new Date(show.showTime).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-2xl font-bold text-purple-400">
                      ₹{show.price}
                    </span>

                    <button
                      onClick={() => navigate(`/select-seats/${show._id}`)}
                      className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-md hover:scale-105 transition"
                    >
                      🎟 Book Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FavouritesShows;
