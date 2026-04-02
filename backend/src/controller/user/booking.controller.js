import showSchema from "../../model/admin/showSchema.js";
import bookingSchema from "../../model/user/bookingSchema.js";




// export const createBooking = async (req, res) => {
//     try {

//         const { showId, seats, totalAmount } = req.body;

//         const show = await showSchema.findById(showId);

//         if (!show) {
//             return res.status(404).json({
//                 message: "Show not found"
//             });
//         }

//         // ✅ CHECK already booked
//         const alreadyBooked = seats.some(seat =>
//             show.bookedSeats.includes(seat)
//         );

//         if (alreadyBooked) {
//             return res.status(400).json({
//                 message: "Some seats already booked"
//             });
//         }

//         // ✅ LOCK seats
//         show.bookedSeats.push(...seats);
//         await show.save();

//         const booking = await bookingSchema.create({
//             userId: req.userId,
//             showId,
//             seats,
//             totalAmount,
//             paymentStatus: "pending"
//         });

//         return res.status(201).json({
//             success: true,
//             message: "Booking created successfully",
//             booking
//         });

//     } catch (error) {
//         console.log("hiii", error);

//         return res.status(500).json({
//             success: false,
//             message: error.message
//         })
//     }
// };





export const createBooking = async (req, res) => {
  try {
    const { showId, seats, totalAmount } = req.body;

    const show = await showSchema.findById(showId);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    // 🔥 CHECK seat already booked
    const alreadyBooked = seats.some(seat =>
      show.bookedSeats.includes(seat)
    );

    if (alreadyBooked) {
      return res.status(400).json({
        message: "Some seats already booked",
      });
    }

    // ✅ LOCK seats temporarily
    show.bookedSeats.push(...seats);
    await show.save();

    const booking = await bookingSchema.create({
      userId: req.userId,
      showId,
      seats,
      totalAmount,
      paymentStatus: "pending",
    });

    res.status(201).json({
      success: true,
      bookingId: booking._id,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ GET MY BOOKINGS (USER)
export const getMyBookings = async (req, res) => {
    try {

        const bookings = await bookingSchema.find({ userId: req.userId })
            .populate({
                path: "showId",
                populate: [
                    { path: "movieId", select: "title" },
                    { path: "theatreId", select: "name location" },
                    { path: "screenId", select: "name" }
                ]
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            bookings
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};




// ✅ ADMIN — GET ALL BOOKINGS
export const getAllBookings = async (req, res) => {
    try {

        const bookings = await bookingSchema.find()
            .populate("userId", "firstName email")
            .populate({
                path: "showId",
                populate: [
                    { path: "movieId", select: "title" },
                    { path: "theatreId", select: "name" },
                ]
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            bookings
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
};





// ✅ CANCEL BOOKING
// export const cancelBooking = async (req, res) => {
//   try {
//     const { bookingId } = req.params;

//     // 1️⃣ First find booking
//     const booking = await bookingSchema.findOne({
//       _id: bookingId,
//       userId: req.userId
//     });

//     if (!booking) {
//       return res.status(404).json({
//         success: false,
//         message: "Booking not found or unauthorized"
//       });
//     }

//     // 2️⃣ Find show
//     const show = await showSchema.findById(booking.showId);

//     if (show) {
//       show.bookedSeats = show.bookedSeats.filter(
//         seat => !booking.seats.includes(seat)
//       );

//       await show.save();
//     }

//     // 3️⃣ Delete booking
//     await bookingSchema.findByIdAndDelete(bookingId);

//     return res.status(200).json({
//       success: true,
//       message: "Booking cancelled successfully"
//     });

//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     });
//   }
// };


export const cancelBooking = async (req, res) => {
  try {
    const booking = await bookingSchema.findById(req.params.bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Not found" });
    }

    if (booking.paymentStatus === "success") {
      return res.status(400).json({ message: "Already paid booking" });
    }

    const show = await showSchema.findById(booking.showId);

    // 🔓 UNLOCK seats
    show.bookedSeats = show.bookedSeats.filter(
      seat => !booking.seats.includes(seat)
    );
    await show.save();

    await booking.deleteOne();

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
