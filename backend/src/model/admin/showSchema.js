import mongoose from "mongoose";

const showSchema = new mongoose.Schema({
    movieId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "movie"
    },
    theatreId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "theatre"
    },
    screenId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "screen"
    }, bookedSeats: {
        type: [Number],
        default: []
    },

    showTime: Date,
    price: Number
});

export default mongoose.model("show", showSchema)