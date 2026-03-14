// import mongoose from "mongoose";

// const showSchema = new mongoose.Schema({
//     movieId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "movie"
//     },
//     theatreId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "theatre"
//     },
//     screenId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "screen"
//     }, bookedSeats: {
//         type: [Number],
//         default: []
//     },

//     showTime: Date,
//     price: Number
// });

// export default mongoose.model("show", showSchema)

import mongoose from "mongoose";

const showSchema = new mongoose.Schema({

  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "movie",
    required: true
  },

  theatreId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "theatre",
    required: true
  },

  screenId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "screen",
    required: true
  },

  bookedSeats: {
    type: [Number],
    default: []
  },

  showTime: {
    type: Date,
    required: true
  },

  price: {
    type: Number,
    required: true
  }

});

export default mongoose.model("show", showSchema);