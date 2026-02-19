import mongoose from "mongoose";
import { Schema, string } from "yup";
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    }, lastName: {
        type: String,
        required: true
    }, email: {
        type: String,
        required: true
    }, password: {
        type: String,
        required: true
    }, isLoged: {
        type: Boolean,
        default: false
    }, isVarify: {
        type: Boolean,
        default: false
    }, token: {
        type: String,
        default: null
    }, profilePic: {
        type: String,
        default: "default.png"
    },
      favourites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "show",  
    },
  ],
}, { timestamps: true })

export default mongoose.model("user", userSchema)