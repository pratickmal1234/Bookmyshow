import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTheatre, fetchTheatres } from "../../components/features/adminSlice";
import DeleteModal from "../../components/DeleteModal";
import { useNavigate } from "react-router-dom";

export default function TheatreListPage() {

  const dispatch = useDispatch();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const navigate = useNavigate();

  const { theatres, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchTheatres());
  }, [dispatch]);

  if (loading) {
    return <p className="text-center mt-5">Loading theatres...</p>;
  }

  return (
    <div className="mt-20">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          🎭 Theatre Collection
        </h2>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-full shadow-lg text-sm font-semibold">
          {theatres?.length || 0} Theatres
        </div>
      </div>

      {/* Grid */}
      <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">

        {theatres?.length === 0 ? (
          <div className="col-span-full text-center text-gray-400 text-lg mt-10">
            🎬 No theatres found
          </div>
        ) : (
          theatres.map((t) => (
            <div
              key={t._id}
              className="group relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
            >

              {/* Top Gradient Banner */}
              <div className="h-28 bg-gradient-to-r from-indigo-600 to-purple-600 relative">
                <div className="absolute bottom-4 left-6 text-white">
                  <h3 className="text-xl font-bold tracking-wide">
                    {t.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 space-y-5">

                {/* Location */}
                <div className="flex items-center justify-between text-gray-600 text-sm">
                  <span className="font-semibold text-gray-800">
                    📍 Location
                  </span>
                  <span className="text-right">
                    {t.location}
                  </span>
                </div>

                {/* Screens */}
                <div className="flex items-center justify-between text-gray-600 text-sm">
                  <span className="font-semibold text-gray-800">
                    🎞 Screens
                  </span>
                  <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-semibold">
                    {t.totalScreen}
                  </span>
                </div>

                {/* Bottom Divider */}
                <div className="pt-4 border-t flex justify-between items-center">

                  <button
                    onClick={() => navigate(`/admin/edit-theatre/${t._id}`)}
                    className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-semibold shadow-md hover:shadow-xl transition transform hover:scale-105"
                  >
                    ✏️ Edit
                  </button>


                  <button
                    onClick={() => {
                      setSelectedId(t._id);
                      setIsDeleteOpen(true);
                    }}
                    className="px-5 py-2 rounded-full bg-red-500/90 text-white text-sm font-semibold shadow-md hover:bg-red-600 transition transform hover:scale-105"
                  >
                    🗑 Delete
                  </button>


                </div>


              </div>



            </div>
          ))
        )}

      </div>
      <DeleteModal
        isOpen={isDeleteOpen}
        title="Delete Theatre?"
        message="This theatre will be permanently removed."
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedId(null);
        }}
        onConfirm={async () => {
          await dispatch(deleteTheatre(selectedId));
          setIsDeleteOpen(false);
          setSelectedId(null);
        }}
      />
    </div>
  );

}
