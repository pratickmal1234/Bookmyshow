import React, { useEffect, useState } from "react";
import { FaBars, FaTicketAlt } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import AdminSidebar from "../../components/AdminSidebar";
import { getAllBookings } from "../../components/features/adminSlice";

const BookingUser = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const { bookings, loading } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(getAllBookings());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">

      {/* Mobile Sidebar Button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-xl shadow-lg"
      >
        <FaBars />
      </button>

      {/* Sidebar */}
      <AdminSidebar open={open} setOpen={setOpen} />

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 lg:ml-72">

        {/* Page Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-indigo-100 rounded-xl">
            <FaTicketAlt className="text-indigo-600" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              All Bookings
            </h1>
            <p className="text-gray-500 text-sm">
              Manage and monitor all user bookings
            </p>
          </div>
        </div>

        {/* Booking Table Card */}
        <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl border border-gray-200 overflow-hidden">

          {loading ? (
            <div className="p-10 text-center text-xl font-semibold">
              Loading Bookings...
            </div>
          ) : bookings?.length === 0 ? (
            <div className="p-10 text-center text-gray-500">
              No bookings found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Movie</th>
                    <th className="p-4">Theatre</th>
                    <th className="p-4">Seats</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Booked On</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="border-b hover:bg-indigo-50 transition"
                    >
                      <td className="p-4 font-medium">
                        {booking.userId?.firstName}
                      </td>

                      <td className="p-4 text-gray-600">
                        {booking.userId?.email}
                      </td>

                      <td className="p-4 font-semibold text-indigo-700">
                        {booking.showId?.movieId?.title}
                      </td>

                      <td className="p-4">
                        {booking.showId?.theatreId?.name}
                      </td>

                      <td className="p-4">
                        {booking.seats?.join(", ")}
                      </td>

                      <td className="p-4 font-bold text-green-600">
                       ₹{booking.totalAmount || 0}

                      </td>

                      <td className="p-4 text-sm text-gray-500">
                        {new Date(booking.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default BookingUser;
