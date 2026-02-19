import bookingSchema from "../../model/user/bookingSchema.js";
import paymentSchema from "../../model/user/paymentSchema.js";




/**
 * ✅ MAKE PAYMENT (FAKE but SAFE)
 */
export const makePayment = async (req, res) => {
    try {
        const { bookingId } = req.body;
        // console.log(bookingId);


        if (!bookingId) {
            return res.status(400).json({
                success: false,
                message: "bookingId is required"
            });
        }

        // 1️⃣ FIND BOOKING
        const booking = await bookingSchema.findById(bookingId);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        // 2️⃣ OWNERSHIP CHECK 🔥
        if (booking.userId?.toString() !== req.userId) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized payment attempt"
            })
        }


        // 3️⃣ CHECK DUPLICATE PAYMENT 🔥
        const alreadyPaid = await paymentSchema.findOne({ bookingId });

        if (alreadyPaid) {
            return res.status(400).json({
                success: false,
                message: "Payment already completed"
            });
        }

        // 4️⃣ CREATE PAYMENT
        const payment = await paymentSchema.create({
            bookingId,
            userId: req.userId,
            amount: booking.totalAmount,
            transactionId: "TXN" + Date.now(),
            paymentMethod: "fake",
            paymentStatus: "success"
        });

        // 5️⃣ UPDATE BOOKING STATUS
        booking.paymentStatus = "success";
        await booking.save();

        return res.status(201).json({
            success: true,
            message: "Payment Successful ✅",
            payment
        });

    } catch (error) {
        console.log("PAYMENT ERROR:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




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







