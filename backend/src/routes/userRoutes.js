import express from "express"
import { loginSchema, registerSchema, validateUser } from "../Validation/UserValidation.js"
import { AddFavourite, forgotPassword, GetFavourite, GetProfile, login, Logout, Register, resetPassword, updateProfilePic, verifyOtp } from "../controller/user/userControllers.js"
import { verifyUser } from "../middleware/verifyUser.js"
import { verifyToken } from "../middleware/verifyToken.js"
import { cancelBooking, createBooking, getMyBookings } from "../controller/user/booking.controller.js"
import { createRazorpayOrder, getUserPayments, verifyRazorpayPayment } from "../controller/user/paymentController.js"
import {  getShows, getSingleShow } from "../controller/admin/show.controller.js"
import { upload } from "../controller/multarControrller.js"
const userRout=express.Router()

userRout.post("/register",validateUser(registerSchema),Register)
userRout.post("/login",validateUser(loginSchema),login)
userRout.delete("/logout",verifyUser,Logout)
userRout.get("/verify/:token",verifyToken)
userRout.put(
  "/updateProfilePic",
  verifyUser,
  upload.single("profilePic"),
  updateProfilePic
);
userRout.get("/GetProfilePic",verifyUser,GetProfile)
userRout.post("/forgotPassword", forgotPassword)
userRout.post("/verifyOtp", verifyOtp)
userRout.post("/resetPassword", resetPassword)

userRout.post("/createBooking", verifyUser, createBooking);
userRout.get("/getShow/:id", verifyUser, getSingleShow);

userRout.get("/myBookings", verifyUser, getMyBookings);
userRout.get("/getShow",verifyUser, getShows)

userRout.delete("/cancel/:bookingId", verifyUser, cancelBooking);

// ✅ PAYMENT
// userRout.post("/makePayment", verifyUser, makePayment);

userRout.get("/myPayments", verifyUser, getUserPayments);
userRout.post("/create-order",verifyUser, createRazorpayOrder);
userRout.post("/verify-payment",verifyUser, verifyRazorpayPayment);
userRout.post("/addFavourite/:showId",verifyUser,AddFavourite)
userRout.get("/getFavourite",verifyUser,GetFavourite)







export default userRout