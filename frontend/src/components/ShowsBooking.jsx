import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import UserNavbar from "./UserNavbar";
import { cancelBooking, getMyBookings } from "./features/userSlice";
import { useState } from "react";
import CancelModal from "./CancelModal ";

const MyBookings = () => {
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const handleCancelClick = (id) => {
    setSelectedBooking(id);
    setShowModal(true);
  };

  const handleConfirmCancel = async () => {
    await dispatch(cancelBooking(selectedBooking));
    setShowModal(false);
  };


  const { myBookings, myBookingLoading } =
    useSelector((state) => state.user);


  useEffect(() => {
    dispatch(getMyBookings());
  }, [dispatch]);

  if (myBookingLoading) {
    return (
      <>
        <div className="h-screen flex justify-center items-center text-2xl font-bold bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white">
          Loading Your Bookings...
        </div>
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-6">

        <div className="max-w-6xl mx-auto">

          <h1 className="text-3xl font-bold mb-8 text-white">
            🎟 My Bookings
          </h1>

          {myBookings.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl text-center text-gray-300">
              No bookings found
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {myBookings.map((booking) => (
                <div
                  key={booking._id}
                  className="relative bg-white/10 backdrop-blur-2xl border border-white/20 p-6 rounded-3xl shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-indigo-500/40 hover:shadow-2xl group overflow-hidden"
                >
                  {/* Glow Effect */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition duration-500 rounded-3xl"></div>


                  <div className="relative z-10">

                    <h2 className="text-xl font-bold text-white group-hover:text-indigo-300 transition">
                      {booking.showId?.movieId?.title}
                    </h2>

                    <p className="mt-3 text-gray-300">
                      🎭 {booking.showId?.theatreId?.name}
                    </p>

                    <p className="text-gray-400">
                      📍 {booking.showId?.theatreId?.location}
                    </p>

                    <p className="mt-3 text-gray-300">
                      Screen: <b className="text-white">{booking.showId?.screenId?.name}</b>
                    </p>

                    <p className="mt-2 text-sm text-gray-400">
                      ⏰ {new Date(booking.showId?.showTime).toLocaleString()}
                    </p>

                    <div className="border border-white/20 my-4"></div>

                    <p className="text-gray-300">
                      Seats:{" "}
                      <span className="font-semibold text-white">
                        {booking.seats.join(", ")}
                      </span>
                    </p>

                    <p className="mt-3 text-green-400 font-bold text-xl">
                      ₹{booking.totalAmount}
                    </p>

                    <p className="mt-2 text-sm text-gray-400">
                      Booked on:{" "}
                      {new Date(booking.createdAt).toLocaleString()}
                    </p>

                    <div className="mt-5">
                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold tracking-wide ${booking.paymentStatus === "success"
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : booking.paymentStatus === "pending"
                            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                          }`}
                      >
                        {booking.paymentStatus.toUpperCase()}
                      </span>
                    </div>

                  </div>
                  <div className="mt-4">
                    <button
                      onClick={() => handleCancelClick(booking._id)}
                      className="w-full mt-3 py-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500 hover:text-white transition-all duration-300"
                    >
                      Cancel Booking
                    </button>

                  </div>

                </div>

              ))}
            </div>

          )}
        </div>
      </div>
      <CancelModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmCancel}
      />

    </>
  );
};

export default MyBookings;
