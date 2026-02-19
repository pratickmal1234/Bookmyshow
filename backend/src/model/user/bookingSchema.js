import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    showId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "show"
    },
    seats: [{type:Number,required:true}],
    totalAmount: Number,
    paymentStatus: {
        type: String,
        enum: ["pending", "success", "failed"],
        default: "pending"
    }

}, { timestamps: true });

export default mongoose.model("bookingticket", bookingSchema)