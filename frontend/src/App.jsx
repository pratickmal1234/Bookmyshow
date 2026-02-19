// import { BrowserRouter, Route, Routes } from "react-router-dom";

// import AddTheatre from "./pages/admin/AddTheater";
// import AddShow from "./pages/admin/AddShow";
// import AddScreen from "./pages/admin/AddScreen";
// import { Login } from "./pages/admin/Login";
// import AddMovies from "./pages/admin/AddMovies";
// import Dashboard from "./pages/admin/Dashboard";
// import UserRegister from "./pages/user/UserRegister";
// import { UserLogin } from "./pages/user/UserLogin";
// import ForgetPassword from "./pages/user/ForgetPassword";
// import VerifyEmail from "./pages/user/VerifyEmail";
// import UserDashboard from "./pages/user/UserDashboard";
// import Shows from "./components/Shows";
// import ShowsBooking from "./components/ShowsBooking";
// import PaymentPage from "./components/PaymentPage";
// import SeatSelection from "./components/SeatSelection";
// import Home from "./pages/user/Home";
// import EditMoviePage from "./components/EditMoviePage ";
// import EditTheatrePage from "./components/EditTheatrePage";
// import EditScreenPage from "./components/EditScreenPage";
// import EditShowPage from "./components/EditShowPage";
// import BookingUser from "./pages/admin/BookingUser";
// import MyBookings from "./components/ShowsBooking";
// import UserLayout from "./components/UserLayout ";
// import AboutUs from "./pages/user/AboutUs";
// import Contact from "./pages/user/Contact";
// import FavouritesShows from "./components/FavouritesShows";

// export default function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/admin/login" element={<Login />} />

//           <Route
//             path="/admin/add-movie"
//             element={
//               <AddMovies />
//             } />
//           <Route
//             path="/admin/dashboard"
//             element={
//               <Dashboard />
//             } />
//           <Route
//             path="/admin/theater"
//             element={
//               <AddTheatre />
//             } />
//           <Route
//             path="/admin/show"
//             element={
//               <AddShow />
//             } />
//           <Route
//             path="/admin/bookingUser"
//             element={
//               <BookingUser />
//             } />

//           <Route path="/add-screen" element={<AddScreen />} />
//           <Route path="/admin/edit-movie/:id" element={<EditMoviePage />} />
//           <Route path="/admin/edit-theatre/:id" element={<EditTheatrePage />} />
//           <Route path="/admin/edit-screen/:id" element={<EditScreenPage />} />
//           <Route path="/admin/edit-show/:id" element={<EditShowPage />} />


//           <Route path="/user" element={<UserLayout />}>
//             <Route path="/user/home" element={<Home />} />
//             <Route path="/user/show" element={<Shows />} />
//             <Route path="/user/myBooking" element={<MyBookings />} />
//             <Route path="/user/aboutUs" element={<AboutUs />} />
//             <Route path="/user/contact" element={<Contact />} />
//             <Route path="/user/myFavourites" element={<FavouritesShows />} />

//           </Route>



//           <Route path="/" element={<UserRegister />} />
//           <Route path="/user/login" element={<UserLogin />} />
//           <Route path="/user/verify/:token" element={<VerifyEmail />} />
//           <Route path="/user/dsahboard" element={<UserDashboard />} />

//           <Route path="/booking/:showId" element={<ShowsBooking />} />
//           <Route path="/payment/:bookingId" element={<PaymentPage />} />
//           <Route path="/select-seats/:showId" element={<SeatSelection />} />


//           <Route path="/user/forgetPassword" element={<ForgetPassword />} />

//         </Routes>
//       </BrowserRouter >

//     </>
//   )
// }


import { BrowserRouter, Route, Routes } from "react-router-dom";

/* ================= ADMIN PAGES ================= */
import { Login } from "./pages/admin/Login";
import AddMovies from "./pages/admin/AddMovies";
import AddTheatre from "./pages/admin/AddTheater";
import AddScreen from "./pages/admin/AddScreen";
import AddShow from "./pages/admin/AddShow";
import BookingUser from "./pages/admin/BookingUser";

import EditMoviePage from "./components/EditMoviePage ";
import EditTheatrePage from "./components/EditTheatrePage";
import EditScreenPage from "./components/EditScreenPage";
import EditShowPage from "./components/EditShowPage";

/* ================= USER AUTH ================= */
import UserRegister from "./pages/user/UserRegister";
import { UserLogin } from "./pages/user/UserLogin";
import ForgetPassword from "./pages/user/ForgetPassword";
import VerifyEmail from "./pages/user/VerifyEmail";

/* ================= USER PAGES ================= */
import UserDashboard from "./pages/user/UserDashboard";
import Home from "./pages/user/Home";
import AboutUs from "./pages/user/AboutUs";
import Contact from "./pages/user/Contact";

/* ================= USER COMPONENTS ================= */
import UserLayout from "./components/UserLayout ";
import Shows from "./components/Shows";
import ShowsBooking from "./components/ShowsBooking";
import MyBookings from "./components/ShowsBooking";
import PaymentPage from "./components/PaymentPage";
import SeatSelection from "./components/SeatSelection";
import FavouritesShows from "./components/FavouritesShows";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/add-movie" element={<AddMovies />} />
        <Route path="/admin/theater" element={<AddTheatre />} />
        <Route path="/admin/show" element={<AddShow />} />
        <Route path="/admin/bookingUser" element={<BookingUser />} />

        {/* ----- Admin Edit Routes ----- */}
        <Route path="/admin/edit-movie/:id" element={<EditMoviePage />} />
        <Route path="/admin/edit-theatre/:id" element={<EditTheatrePage />} />
        <Route path="/admin/edit-screen/:id" element={<EditScreenPage />} />
        <Route path="/admin/edit-show/:id" element={<EditShowPage />} />

        <Route path="/add-screen" element={<AddScreen />} />

        {/* ================= USER LAYOUT ROUTES ================= */}
        <Route path="/user" element={<UserLayout />}>

          <Route path="/user/home" element={<Home />} />
          <Route path="/user/show" element={<Shows />} />
          <Route path="/user/myBooking" element={<MyBookings />} />
          <Route path="/user/myFavourites" element={<FavouritesShows />} />
          <Route path="/user/aboutUs" element={<AboutUs />} />
          <Route path="/user/contact" element={<Contact />} />

        </Route>

        {/* ================= USER AUTH ROUTES ================= */}
        <Route path="/" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/verify/:token" element={<VerifyEmail />} />
        <Route path="/user/forgetPassword" element={<ForgetPassword />} />
        <Route path="/user/dsahboard" element={<UserDashboard />} />

        {/* ================= BOOKING FLOW ================= */}
        <Route path="/booking/:showId" element={<ShowsBooking />} />
        <Route path="/select-seats/:showId" element={<SeatSelection />} />
        <Route path="/payment/:bookingId" element={<PaymentPage />} />

      </Routes>
    </BrowserRouter>
  );
}
