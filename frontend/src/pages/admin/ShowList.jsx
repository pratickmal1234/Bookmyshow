import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteShow, fetchShows } from "../../components/features/adminSlice";
import DeleteModal from "../../components/DeleteModal";
import { useNavigate } from "react-router-dom";

export default function ShowList() {
  const dispatch = useDispatch();
  const { shows, loading } = useSelector((state) => state.admin);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const navigate=useNavigate()

  useEffect(() => {
    dispatch(fetchShows());
  }, [dispatch]);

  if (loading) return <p>Loading shows...</p>;

  return (
    <div className="mt-20">

      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          🎬 Show Schedule
        </h2>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-full shadow-lg text-sm font-semibold">
          {shows?.length || 0} Shows
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">

        {shows?.map((s) => (
          <div
            key={s._id}
            className="group relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
          >

            {/* Cinematic Top Banner */}
            <div className="h-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative flex items-end p-6">
              <h3 className="text-white text-xl font-bold tracking-wide">
                🎬 {s.movieId?.title}
              </h3>
            </div>

            {/* Content */}
            <div className="p-7 space-y-5">

              {/* Theatre */}
              <div className="flex justify-between text-sm text-gray-700">
                <span className="font-semibold text-gray-900">🏢 Theatre</span>
                <span>{s.theatreId?.name}</span>
              </div>

              {/* Screen */}
              <div className="flex justify-between text-sm text-gray-700">
                <span className="font-semibold text-gray-900">🖥 Screen</span>
                <span>{s.screenId?.name}</span>
              </div>

              {/* Time */}
              <div className="flex justify-between text-sm text-gray-700">
                <span className="font-semibold text-gray-900">⏰ Show Time</span>
                <span className="text-right">
                  {new Date(s.showTime).toLocaleString()}
                </span>
              </div>

              {/* Price */}
              <div className="flex justify-between items-center pt-4 border-t">
                <span className="font-semibold text-gray-900">💰 Ticket Price</span>
                <span className="text-lg font-bold text-indigo-600">
                  ₹{s.price}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between pt-5">
               <button
  onClick={() => navigate(`/admin/edit-show/${s._id}`)}
  className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-md hover:shadow-xl transition transform hover:scale-105"
>
  ✏️ Edit
</button>


                <button
                  onClick={() => {
                    setSelectedId(s._id);
                    setIsDeleteOpen(true);
                  }}
                  className="px-5 py-2 rounded-full bg-red-500/90 text-white text-sm font-semibold shadow-md hover:bg-red-600 transition transform hover:scale-105"
                >
                  🗑 Delete
                </button>
              </div>

            </div>

          </div>
        ))}

        {shows?.length === 0 && (
          <div className="col-span-full text-center text-gray-400 text-lg mt-10">
            🎥 No shows available
          </div>
        )}

        <DeleteModal
          isOpen={isDeleteOpen}
          title="Delete Screen?"
          message="This screen will be permanently removed."
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedId(null);
          }}
          onConfirm={async () => {
            await dispatch(deleteShow(selectedId));
            setIsDeleteOpen(false);
            setSelectedId(null);
          }}
        />


      </div>
    </div>
  );

}
