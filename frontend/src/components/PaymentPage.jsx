import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import UserNavbar from "../components/UserNavbar";
import { makePayment, resetPaymentState } from "./features/userSlice";

const PaymentPage = () => {

  const { bookingId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { paymentSuccess, loading } = useSelector(
    (state) => state.user
  );

  const handlePayment = () => {
    dispatch(makePayment(bookingId));
  };

  useEffect(() => {
    if (paymentSuccess) {
      alert("Payment Successful 🎉");
      dispatch(resetPaymentState());
      navigate("/user/myBooking");
    }
  }, [paymentSuccess, dispatch, navigate]);

  return (
    <>
      <UserNavbar />

      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-50 to-purple-50">

        <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">

          <h1 className="text-3xl font-bold mb-4">
            Complete Your Payment
          </h1>

          <p className="text-gray-500 mb-6">
            Click below to simulate payment
          </p>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg font-semibold transition"
          >
            {loading ? "Processing..." : "Pay Now 💳"}
          </button>

        </div>

      </div>
    </>
  );
};

export default PaymentPage;
