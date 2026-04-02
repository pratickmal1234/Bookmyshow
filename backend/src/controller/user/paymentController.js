import bookingSchema from "../../model/user/bookingSchema.js";
import paymentSchema from "../../model/user/paymentSchema.js";
import crypto from "crypto";
import { razorpayInstance } from "../../utils/razorpay.js";




/**
 * ✅ MAKE PAYMENT (FAKE but SAFE)
 */
// export const makePayment = async (req, res) => {
//     try {
//        const { bookingId, paymentMethod } = req.body;
//         // console.log(bookingId);


//         if (!bookingId) {
//             return res.status(400).json({
//                 success: false,
//                 message: "bookingId is required"
//             });
//         }

//         // 1️⃣ FIND BOOKING
//         const booking = await bookingSchema.findById(bookingId);

//         if (!booking) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Booking not found"
//             });
//         }

//         // 2️⃣ OWNERSHIP CHECK 🔥
//         if (booking.userId?.toString() !== req.userId) {
//             return res.status(403).json({
//                 success: false,
//                 message: "Unauthorized payment attempt"
//             })
//         }


//         // 3️⃣ CHECK DUPLICATE PAYMENT 🔥
//         const alreadyPaid = await paymentSchema.findOne({ bookingId });

//         if (alreadyPaid) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Payment already completed"
//             });
//         }

//         // 4️⃣ CREATE PAYMENT
//       const payment = await paymentSchema.create({
//     bookingId,
//     userId: req.userId,
//     amount: booking.totalAmount,
//     transactionId: "TXN" + Date.now(),
//     paymentMethod: paymentMethod || "fake",
//     paymentStatus: "success"
// });

//         // 5️⃣ UPDATE BOOKING STATUS
//         booking.paymentStatus = "success";
//         await booking.save();

//         return res.status(201).json({
//             success: true,
//             message: "Payment Successful ✅",
//             payment
//         });

//     } catch (error) {
//         console.log("PAYMENT ERROR:", error);
//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };




/**
 ✅ GET ALL PAYMENTS (ADMIN)
*/
export const getAllPayments = async (req, res) => {
    try {
        const payments = await paymentSchema.find()
            .populate("userId", "firstName email")
            .populate("bookingId")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            payments
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





/**
 ✅ GET PAYMENT BY ID
*/
export const getPaymentById = async (req, res) => {
    try {
        const payment = await paymentSchema.findById(req.params.id)
            .populate("userId", "firstName email")
            .populate("bookingId");

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        return res.status(200).json({
            success: true,
            payment
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





/**
 ✅ GET USER PAYMENT HISTORY
*/
export const getUserPayments = async (req, res) => {
    try {
        const payments = await paymentSchema.find({
            userId: req.userId
        })
            .populate("bookingId")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            payments
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};





export const createRazorpayOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await bookingSchema.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // 🔥 protection
    if (booking.paymentStatus === "success") {
      return res.status(400).json({ message: "Already paid" });
    }

    const options = {
      amount: booking.totalAmount * 100,
      currency: "INR",
      receipt: "receipt_" + bookingId,
    };

    const order = await razorpayInstance.orders.create(options);

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       bookingId,
//       paymentMethod,
//     } = req.body;

//     const body = razorpay_order_id + "|" + razorpay_payment_id;

//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(body)
//       .digest("hex");

//     if (expectedSignature !== razorpay_signature) {
//       return res.status(400).json({ message: "Invalid signature" });
//     }

//     const booking = await bookingSchema.findById(bookingId);

//     // ownership check
//     if (booking.userId.toString() !== req.userId) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }

//     // duplicate protection
//     if (booking.paymentStatus === "success") {
//       return res.status(400).json({ message: "Already paid" });
//     }

//     await paymentSchema.create({
//       bookingId,
//       userId: booking.userId,
//       amount: booking.totalAmount,
//       transactionId: razorpay_payment_id,
//       paymentMethod,
//       paymentStatus: "success",
//     });

//     booking.paymentStatus = "success";
//     await booking.save();

//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


export const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingId,
      paymentMethod,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const booking = await bookingSchema.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    // ✅ LOCK SEATS HERE (FINAL CHECK)
    const show = await showSchema.findById(booking.showId);

    const alreadyBooked = booking.seats.some((seat) =>
      show.bookedSeats.includes(seat)
    );

    if (alreadyBooked) {
      return res.status(400).json({ message: "Seat already booked" });
    }

    show.bookedSeats.push(...booking.seats);
    await show.save();

    // ✅ CONFIRM BOOKING
    booking.paymentStatus = "success";
    booking.paymentMethod = paymentMethod;
    booking.razorpayPaymentId = razorpay_payment_id;

    await booking.save();

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};