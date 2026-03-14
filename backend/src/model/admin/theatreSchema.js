// import mongoose from "mongoose";

// const theatreSchema = new mongoose.Schema({
//     name: String,
//     location: String,
//     totalScreen: Number
// }, { timestamps: true });

// export default mongoose.model("theatre", theatreSchema)


import mongoose from "mongoose";

const theatreSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  totalScreen: {
    type: Number,
    required: true
  }

}, { timestamps: true });

export default mongoose.model("theatre", theatreSchema);