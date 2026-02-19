import mongoose from "mongoose";

const screenSchema = new mongoose.Schema({
    theatreId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "theatre"
    },
    name: String, 
    totalSeats: {
   type: Number,
   
}
});

export default mongoose.model("screen", screenSchema)