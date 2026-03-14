// import mongoose from "mongoose";

// const screenSchema = new mongoose.Schema({
//     theatreId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "theatre"
//     },
//     name: String, 
//     totalSeats: {
//    type: Number,
   
// }
// });

// export default mongoose.model("screen", screenSchema)

import mongoose from "mongoose";

const screenSchema = new mongoose.Schema({

  theatreId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "theatre",
    required: true
  },

  name: {
    type: String,
    required: true
  },

  totalSeats: {
    type: Number,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("screen", screenSchema);