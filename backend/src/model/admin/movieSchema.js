import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
    title: String,
    description: String,
    duration: Number, 
    language: String,
    genre: [String],
    releaseDate: Date,
    poster: String,
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }
}, { timestamps: true });

export default mongoose.model("movie", movieSchema)