import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import UserNavbar from "../components/UserNavbar";
// import { makePayment, resetPaymentState } from "./features/userSlice";
import toast from "react-hot-toast";
import axios from "axios";
import { createOrder, verifyPayment } from "./features/userSlice";

// const PaymentPage = () => {

//   const { bookingId } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [paymentMethod, setPaymentMethod] = React.useState("upi");
//   const { paymentSuccess, loading } = useSelector(
//     (state) => state.user
//   );

 

// const handlePayment = async () => {
//   try {
//     // 1️⃣ Create order from backend
//     const { data } = await axios.post(
//       "http://localhost:8008/user/create-order",
//       { bookingId },
//       { withCredentials: true }
//     );

//     const order = data.order;

//     const options = {
//       key: "rzp_test_SYIAyXY3tlEzL2",
//       amount: order.amount,
//       currency: "INR",
//       name: "Movie Booking",
//       order_id: order.id,

//       // ✅ ONLY here booking will be confirmed
//       handler: async function (response) {
//         await axios.post(
//           "http://localhost:8008/user/verify-payment",
//           { ...response, bookingId, paymentMethod },
//           { withCredentials: true }
//         );

//         toast.success("Payment Successful");
//         navigate("/user/myBooking");
//       },

//       // ❗ MOST IMPORTANT PART
//       modal: {
//         ondismiss: async function () {
//           await axios.delete(
//             `http://localhost:8008/user/cancel/${bookingId}`,
//             { withCredentials: true }
//           );

//           toast.error("Payment Cancelled, booking removed");
//           navigate("/user/show");
//         },
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   } catch (err) {
//     console.log(err);
//     toast.error("Something went wrong");
//   }
// };

  

//   useEffect(() => {
//   if (paymentSuccess) {
//     toast.success("Payment Successful ");
//     dispatch(resetPaymentState());
//     navigate("/user/myBooking");
//   }
// }, [paymentSuccess, dispatch, navigate]);
//   return (
//     <>
//       <UserNavbar />

//       <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-50 to-purple-50">

//         <div className="bg-white p-10 rounded-3xl shadow-xl text-center max-w-md w-full">

//           <h1 className="text-3xl font-bold mb-4">
//             Complete Your Payment
//           </h1>

//           <p className="text-gray-500 mb-6">
//             Click below to simulate payment
//           </p>
//           <select
//             value={paymentMethod}
//             onChange={(e) => setPaymentMethod(e.target.value)}
//             className="w-full mb-4 p-3 border rounded-xl"
//           >
//             <option value="upi">UPI</option>
//             <option value="card">Card</option>
//             <option value="netbanking">Net Banking</option>
//             <option value="wallet">Wallet</option>
//             <option value="cash">Cash</option>
//           </select>

//           <button
//             onClick={handlePayment}
//             disabled={loading}
//             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg font-semibold transition"
//           >
//             {loading ? "Processing..." : "Pay Now "}
//           </button>

//         </div>

//       </div>
//     </>
//   );
// };

// export default PaymentPage;


const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [paymentMethod, setPaymentMethod] = React.useState("upi");

  const { loading, paymentSuccess } = useSelector((state) => state.user);

  const handlePayment = async () => {
    try {
      // 1️⃣ Redux দিয়ে order create
      const order = await dispatch(createOrder(bookingId)).unwrap();

      const options = {
        key: "rzp_test_SYIAyXY3tlEzL2",
        amount: order.amount,
        currency: "INR",
        name: "Movie Booking",
        order_id: order.id,

        // ✅ verify payment by redux
        handler: async function (response) {
          await dispatch(
            verifyPayment({ ...response, bookingId, paymentMethod })
          ).unwrap();

          toast.success("Payment Successful");
          navigate("/user/myBooking");
        },

        // ❗ cancel booking if dismissed
        modal: {
          ondismiss: async function () {
            await dispatch(cancelBooking(bookingId)).unwrap();
            toast.error("Payment Cancelled, booking removed");
            navigate("/user/show");
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    if (paymentSuccess) {
      dispatch(resetPaymentState());
    }
  }, [paymentSuccess, dispatch]);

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

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full mb-4 p-3 border rounded-xl"
          >
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="netbanking">Net Banking</option>
            <option value="wallet">Wallet</option>
            <option value="cash">Cash</option>
          </select>

          <button
            onClick={handlePayment}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-lg font-semibold transition"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;