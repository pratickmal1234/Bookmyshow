

// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { FaHeart, FaSearch, FaSortAmountDown } from "react-icons/fa";
// import { fetchShows, getFavourites, toggleFavourite } from "./features/userSlice";
// import { useState } from "react";

// const Shows = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [page, setPage] = useState(1);
//   const [search, setSearch] = useState("");
//   const [debouncedSearch, setDebouncedSearch] = useState(search);
//   const [sort, setSort] = useState("showTime");
//   const [order, setOrder] = useState("desc");

//   const { shows, loading, favourites, totalPages } =
//     useSelector((state) => state.user);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(search);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [search]);

//   useEffect(() => {
//     dispatch(fetchShows({ page, search: debouncedSearch, sort, order }));
//     dispatch(getFavourites());
//   }, [dispatch, page, debouncedSearch, sort, order]);

 


//   const handleFavourite = (showId) => {
//     dispatch(toggleFavourite(showId));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-950 relative overflow-hidden">
      
//       <div className="absolute top-0 left-0 w-96 h-96 bg-purple-700 rounded-full blur-3xl opacity-20"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700 rounded-full blur-3xl opacity-20"></div>

//       <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 text-white">

//         {loading && (
//           <div className="absolute inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm">
//             <div className="text-white text-2xl font-bold animate-pulse">
//               Loading...
//             </div>
//           </div>
//         )}

//         <h1 className="text-3xl md:text-4xl font-bold mb-10">
//            Available Shows
//         </h1>

//         {/*  PREMIUM SEARCH + SORT SECTION */}
//         <div className="mb-12 p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
//           <div className="flex flex-col lg:flex-row items-center gap-6">

//             {/* Search Box */}
//             <div className="relative w-full lg:w-1/2">
//               <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
//               <input
//                 type="text"
//                 placeholder="Search movies by name..."
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setPage(1);
//                 }}
//                 className="w-full pl-12 pr-4 py-3 rounded-2xl bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
//               />
//             </div>

//             {/* Sort Controls */}
//             <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">

//               <div className="relative">
//                 <select
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value)}
//                   className="appearance-none px-5 py-3 pr-10 rounded-2xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
//                 >
//                   <option value="showTime">Sort by Show Time</option>
//                   <option value="price">Sort by Price</option>
//                 </select>
//               </div>

//               <div className="relative">
//                 <select
//                   value={order}
//                   onChange={(e) => setOrder(e.target.value)}
//                   className="appearance-none px-5 py-3 pr-10 rounded-2xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
//                 >
//                   <option value="asc">Ascending ↑</option>
//                   <option value="desc">Descending ↓</option>
//                 </select>
//               </div>

//             </div>
//           </div>
//         </div>

//         {/* SHOW CARDS */}
//         <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
//           {shows?.map((show) => {
//             const isFav = favourites?.includes(show._id);

//             return (
//               <div
//                 key={show._id}
//                 className="group relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
//               >
//                 <div className="absolute top-4 right-4 z-20">
//                   <FaHeart
//                     onClick={() => handleFavourite(show._id)}
//                     className={`text-2xl cursor-pointer transition ${
//                       isFav
//                         ? "text-red-500 scale-110"
//                         : "text-gray-400 hover:text-red-500"
//                     }`}
//                   />
//                 </div>

//                 {show.movieId?.poster && (
//                   <div className="relative h-72 overflow-hidden">
//                     <img
//                       src={`http://localhost:8008${show.movieId.poster}`}
//                       alt={show.movieId.title}
//                       className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

//                     <div className="absolute bottom-4 left-4">
//                       <h2 className="text-2xl font-bold text-white drop-shadow-lg">
//                         {show.movieId?.title}
//                       </h2>
//                       <p className="text-sm text-gray-200">
//                         {show.movieId?.language} • {show.movieId?.duration} min
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 <div className="p-6 space-y-4 text-gray-200">
//                   <div>
//                     <p className="text-sm text-gray-200">
//                         {show.movieId?.description}
//                       </p>
//                     <p className="font-semibold text-white text-lg">
//                        {show.theatreId?.name}
//                     </p>
//                     <p className="text-gray-400 text-sm">
//                        {show.theatreId?.location}
//                     </p>
//                   </div>

//                   <div className="flex justify-between text-sm text-gray-400">
//                     <span> {show.screenId?.name}</span>
//                     <span>
//                        {new Date(show.showTime).toLocaleString()}
//                     </span>
//                   </div>

//                   <div className="flex items-center justify-between pt-4 border-t border-white/10">
//                     <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
//                       ₹{show.price}
//                     </span>

//                     <button
//                       onClick={() => navigate(`/select-seats/${show._id}`)}
//                       className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-md hover:shadow-xl transition transform hover:scale-105"
//                     >
//                        Book Now
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-center gap-3 mt-10">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage(page - 1)}
//             className="px-4 py-2 bg-indigo-600 rounded-lg disabled:opacity-50"
//           >
//             Prev
//           </button>

//           <span className="px-4 py-2 bg-gray-700 rounded-lg">
//             Page {page}
//           </span>

//           <button
//             disabled={page === totalPages}
//             onClick={() => setPage(page + 1)}
//             className="px-4 py-2 bg-indigo-600 rounded-lg disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Shows;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaSearch,
  FaSortAmountDown,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaFilm,
  FaLanguage,
  FaMoneyBillWave,
  FaTv
} from "react-icons/fa";
import { fetchShows, getFavourites, toggleFavourite } from "./features/userSlice";

const Shows = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [sort, setSort] = useState("showTime");
  const [order, setOrder] = useState("desc");

  const { shows, loading, favourites, totalPages } =
    useSelector((state) => state.user);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    dispatch(fetchShows({ page, search: debouncedSearch, sort, order }));
    dispatch(getFavourites());
  }, [dispatch, page, debouncedSearch, sort, order]);

  const handleFavourite = (showId) => {
    dispatch(toggleFavourite(showId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-700 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-700 rounded-full blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 text-white">
        {loading && (
          <div className="absolute inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm">
            <div className="text-white text-2xl font-bold animate-pulse">
              Loading...
            </div>
          </div>
        )}

        <h1 className="text-3xl md:text-4xl font-bold mb-10">
          Available Shows
        </h1>

        {/* Search + Sort */}
        <div className="mb-12 p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="relative w-full lg:w-1/2">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="Search movies by name..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-black/40 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-5 py-3 rounded-2xl bg-black/40 border border-white/20 text-white"
              >
                <option value="showTime">Sort by Show Time</option>
                <option value="price">Sort by Price</option>
              </select>

              <select
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="px-5 py-3 rounded-2xl bg-black/40 border border-white/20 text-white"
              >
                <option value="asc">Ascending ↑</option>
                <option value="desc">Descending ↓</option>
              </select>
            </div>
          </div>
        </div>

        {/* SHOW CARDS */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {shows?.map((show) => {
            const isFav = favourites?.includes(show._id);

            return (
              <div
                key={show._id}
                className="group relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg hover:-translate-y-3 transition"
              >
                <div className="absolute top-4 right-4 z-20">
                  <FaHeart
                    onClick={() => handleFavourite(show._id)}
                    className={`text-2xl cursor-pointer ${
                      isFav ? "text-red-500" : "text-gray-400"
                    }`}
                  />
                </div>

                {show.movieId?.poster && (
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={`http://localhost:8008${show.movieId.poster}`}
                      alt={show.movieId.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 space-y-4 text-gray-200">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <FaFilm /> {show.movieId?.title}
                  </h2>

                  <p className="text-sm flex items-center gap-2">
                    <FaLanguage /> {show.movieId?.language} •{" "}
                    <FaClock /> {show.movieId?.duration} min
                  </p>

                  <p className="text-sm">
                    {show.movieId?.description}
                  </p>

                  <p className="font-semibold text-white flex items-center gap-2">
                    <FaMapMarkerAlt /> {show.theatreId?.name}
                  </p>

                  <p className="text-gray-400 text-sm flex items-center gap-2">
                    <FaMapMarkerAlt /> {show.theatreId?.location}
                  </p>

                  <div className="flex justify-between text-sm text-gray-400">
                    <span className="flex items-center gap-2">
                      <FaTv /> {show.screenId?.name}
                    </span>
                    <span className="flex items-center gap-2">
                      <FaCalendarAlt />
                      {new Date(show.showTime).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-2xl font-bold flex items-center gap-2">
                      <FaMoneyBillWave /> ₹{show.price}
                    </span>

                    <button
                      onClick={() => navigate(`/select-seats/${show._id}`)}
                      className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-3 mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 bg-indigo-600 rounded-lg disabled:opacity-50"
          >
            Prev
          </button>

          <span className="px-4 py-2 bg-gray-700 rounded-lg">
            Page {page}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-indigo-600 rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shows;
