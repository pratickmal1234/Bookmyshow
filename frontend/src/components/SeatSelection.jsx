import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import UserNavbar from "./UserNavbar";
import { createBooking, fetchSingleShow } from "./features/userSlice";


const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { singleShow: show, loading, bookingLoading } =
    useSelector((state) => state.user);

  const [selectedSeats, setSelectedSeats] = useState([]);

  const totalSeats = show?.screenId?.totalSeats || 0;
  const bookedSeats = show?.bookedSeats || [];

  // FETCH SHOW
  useEffect(() => {
    dispatch(fetchSingleShow(showId));
  }, [dispatch, showId]);

  const toggleSeat = (seatNumber) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seatNumber));
    } else {
      setSelectedSeats((prev) => [...prev, seatNumber]);
    }
  };

  const totalAmount = selectedSeats.length * Number(show?.price || 0);

  // const handleBooking = async () => {
  //   if (selectedSeats.length === 0) {
  //     return alert("Select at least 1 seat");
  //   }

  //   const result = await dispatch(
  //     createBooking({
  //       showId,
  //       seats: selectedSeats,
  //       totalAmount,
  //     })
  //   );

  //   if (result.meta.requestStatus === "fulfilled") {
  //     navigate(`/payment/${result.payload._id}`);
  //   } else {
  //     alert("Booking failed");
  //   }
  // };
  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      return alert("Select at least 1 seat");
    }

    const freshShow = await dispatch(fetchSingleShow(showId)).unwrap();
    const latestBookedSeats = freshShow.bookedSeats;

    const seatTaken = selectedSeats.some((seat) =>
      latestBookedSeats.includes(seat)
    );

    if (seatTaken) {
      alert("Some seats were just booked by another user. Please reselect.");
      return;
    }

    const result = await dispatch(
      createBooking({
        showId,
        seats: selectedSeats,
        totalAmount,
      })
    );

    if (result.meta.requestStatus === "fulfilled") {
     navigate(`/payment/${result.payload}`);
    } else {
      alert("Booking failed");
    }
  };

  if (loading) {
    return (
      <>
        <UserNavbar />
        <div className="h-screen flex justify-center items-center text-2xl font-bold">
          Loading Seats...
        </div>
      </>
    );
  }

  return (
    <>
      <UserNavbar />
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-xl">
          <h1 className="text-3xl font-bold mb-2 text-indigo-700">
            {show?.movieId?.title}
          </h1>

          <p className="text-gray-500 mb-6">
            Select Your Seats
          </p>

          <div className="bg-gray-800 text-white text-center py-2 rounded mb-8">
            SCREEN
          </div>

          <div className="grid grid-cols-8 gap-3 justify-center">
            {[...Array(totalSeats)].map((_, i) => {
              const seatNumber = i + 1;
              const isBooked =
                bookedSeats.includes(seatNumber);
              const isSelected =
                selectedSeats.includes(seatNumber);

              return (
                <div
                  key={seatNumber}
                  onClick={() => toggleSeat(seatNumber)}
                  className={`
                    text-center py-2 rounded-lg font-semibold transition
                    ${isBooked
                      ? "bg-red-400 text-white cursor-not-allowed"
                      : isSelected
                        ? "bg-green-500 text-white scale-105"
                        : "bg-gray-200 hover:bg-gray-300"}
                  `}
                >
                  {seatNumber}
                </div>
              );
            })}
          </div>

          <h2 className="text-2xl font-bold mt-8 text-green-600">
            Total: ₹{totalAmount}
          </h2>

          <button
            onClick={handleBooking}
            disabled={bookingLoading}
            className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold text-lg transition disabled:opacity-50"
          >
            {bookingLoading
              ? "Processing..."
              : "Proceed To Payment"}
          </button>
        </div>
      </div>
    </>
  );
};

export default SeatSelection;
