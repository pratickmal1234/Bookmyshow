import mongoose from "mongoose";

const theatreSchema = new mongoose.Schema({
    name: String,
    location: String,
    totalScreen: Number
}, { timestamps: true });

export default mongoose.model("theatre", theatreSchema)