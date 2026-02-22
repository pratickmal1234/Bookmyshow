import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({

    bookingId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"bookingticket",
        required:true
    },

    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },

    amount:{
        type:Number,
        required:true
    },

    paymentMethod:{
        type:String,
        enum:["card","upi","netbanking","wallet","cash","fake"],
        default:"fake" // fresher project 😄
    },

    transactionId:{
        type:String,
        default:null
    },

    paymentStatus:{
        type:String,
        enum:["pending","success","failed"],
        default:"pending"
    }

},{timestamps:true});

export default mongoose.model("payment", paymentSchema);
