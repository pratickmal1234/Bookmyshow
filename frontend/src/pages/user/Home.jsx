// import React from "react";
//  import { FiSearch } from "react-icons/fi";
// import { MdEventSeat } from "react-icons/md";
// import { RiSecurePaymentLine } from "react-icons/ri";

// const Home = () => {
//   return (
//   <>

//   <meta charSet="UTF-8" />
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <title>Cinema Explorer</title>
//   <style
//     dangerouslySetInnerHTML={{
//       __html:
//         '\n        @import url(\'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap\');\n        \n        body {\n            font-family: \'Inter\', sans-serif;\n        }\n        \n        .movie-card {\n            transition: all 0.3s ease;\n            background: linear-gradient(145deg, #1f2937, #374151);\n        }\n        \n        .movie-card:hover {\n            transform: translateY(-8px) scale(1.02);\n            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n        }\n        \n        .genre-badge {\n            background: linear-gradient(45deg, #3b82f6, #8b5cf6);\n            animation: pulse 2s infinite;\n        }\n        \n        .hero-bg {\n            background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);\n            position: relative;\n            overflow: hidden;\n        }\n        \n        .hero-bg::before {\n            content: \'\';\n            position: absolute;\n            top: 0;\n            left: 0;\n            right: 0;\n            bottom: 0;\n            background: url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="%23ffffff" opacity="0.05"/><circle cx="75" cy="75" r="1" fill="%23ffffff" opacity="0.03"/><circle cx="50" cy="10" r="0.5" fill="%23ffffff" opacity="0.08"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>\');\n            pointer-events: none;\n        }\n        \n        .floating-animation {\n            animation: float 6s ease-in-out infinite;\n        }\n        \n        @keyframes float {\n            0%, 100% { transform: translateY(0px); }\n            50% { transform: translateY(-20px); }\n        }\n        \n        .spotlight {\n            background: radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, transparent 70%);\n            position: absolute;\n            width: 400px;\n            height: 400px;\n            border-radius: 50%;\n            pointer-events: none;\n            animation: spotlight 8s linear infinite;\n        }\n        \n        @keyframes spotlight {\n            0% { transform: translate(-50%, -50%) rotate(0deg); }\n            100% { transform: translate(-50%, -50%) rotate(360deg); }\n        }\n        \n        .film-strip {\n            background: repeating-linear-gradient(\n                90deg,\n                #374151 0px,\n                #374151 20px,\n                #1f2937 20px,\n                #1f2937 40px\n            );\n            height: 8px;\n        }\n        \n        .glow-text {\n            text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);\n        }\n        \n        .rating-stars {\n            background: linear-gradient(45deg, #fbbf24, #f59e0b);\n            -webkit-background-clip: text;\n            -webkit-text-fill-color: transparent;\n            background-clip: text;\n        }\n    '
//     }}
//   />

//   {/* Hero Section */}
//   <section
//     id="home"
//     className="hero-bg min-h-screen flex items-center justify-center relative"
//   >
//     <div className="spotlight top-1/4 left-1/4" />
//     <div
//       className="spotlight top-3/4 right-1/4"
//       style={{ animationDelay: "-4s" }}
//     />
//     <div className="text-center z-10 max-w-4xl mx-auto px-6">
//       <h1 className="text-7xl font-bold mb-6 glow-text floating-animation">
//         Welcome to Cinema
//       </h1>
//       <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
//         Discover the magic of movies - from Hollywood blockbusters to indie
//         masterpieces, explore the world of cinema like never before.
//       </p>
//       <div className="flex flex-wrap justify-center gap-4">
//         <button
//           className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-blue-500/25"
//           onclick="showSection('genres')"
//         >
//           Explore Shows
//         </button>
//         <button
//           className="border-2 border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
//           onclick="showSection('trending')"
//         >
//           What's Trending
//         </button>
//       </div>
//     </div>
//     {/* Floating Elements */}
//     <div
//       className="absolute top-20 left-10 text-4xl floating-animation"
//       style={{ animationDelay: "-1s" }}
//     >
//       🎭
//     </div>
//     <div
//       className="absolute bottom-20 right-10 text-4xl floating-animation"
//       style={{ animationDelay: "-3s" }}
//     >
//       🍿
//     </div>
//     <div
//       className="absolute top-1/2 left-5 text-3xl floating-animation"
//       style={{ animationDelay: "-2s" }}
//     >
//       🎪
//     </div>
//   </section>


// {/* 🔥 Premium Feature Section */}
// <section className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">

//   {/* Background Glow Effects */}
//   <div className="absolute top-10 left-20 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full"></div>
//   <div className="absolute bottom-10 right-20 w-72 h-72 bg-purple-600/20 blur-3xl rounded-full"></div>

//   <div className="relative max-w-6xl mx-auto px-6 text-center text-white">

//     <h2 className="text-4xl md:text-5xl font-bold mb-16">
//       How It Works
//     </h2>

//     <div className="grid md:grid-cols-3 gap-10">

//       {/* Step 1 */}
//       <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/20">

//         <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 mb-6 text-3xl group-hover:scale-110 transition">
//           <FiSearch />
//         </div>

//         <h3 className="text-xl font-semibold mb-4">
//           Find Shows
//         </h3>

//         <p className="text-gray-400 leading-relaxed">
//           Browse available movies, theatres and show timings near you with smart search and filters.
//         </p>

//       </div>

//       {/* Step 2 */}
//       <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">

//         <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6 text-3xl group-hover:scale-110 transition">
//           <MdEventSeat />
//         </div>

//         <h3 className="text-xl font-semibold mb-4">
//           Select Seats
//         </h3>

//         <p className="text-gray-400 leading-relaxed">
//           Choose your preferred seats with interactive layout and real-time availability.
//         </p>

//       </div>

//       {/* Step 3 */}
//       <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/20">

//         <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mb-6 text-3xl group-hover:scale-110 transition">
//           <RiSecurePaymentLine />
//         </div>

//         <h3 className="text-xl font-semibold mb-4">
//           Complete Booking
//         </h3>

//         <p className="text-gray-400 leading-relaxed">
//           Make secure payment and receive instant confirmation with booking details.
//         </p>

//       </div>

//     </div>
//   </div>
// </section>





// </>


//   );
// };

// export default Home;



import React from "react";
import { FiSearch } from "react-icons/fi";
import { MdEventSeat } from "react-icons/md";
import { RiSecurePaymentLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Cinema Explorer</title>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

            body {
              font-family: 'Inter', sans-serif;
            }

            .hero-bg {
              background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
              position: relative;
              overflow: hidden;
            }

            .floating-animation {
              animation: float 6s ease-in-out infinite;
            }

            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-20px); }
            }

            .spotlight {
              background: radial-gradient(circle at center, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
              position: absolute;
              width: 400px;
              height: 400px;
              border-radius: 50%;
              pointer-events: none;
              animation: spotlight 8s linear infinite;
            }

            @keyframes spotlight {
              0% { transform: translate(-50%, -50%) rotate(0deg); }
              100% { transform: translate(-50%, -50%) rotate(360deg); }
            }

            .glow-text {
              text-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
            }
          `,
        }}
      />

      {/* Hero Section */}
      <section
        id="home"
        className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        <div className="spotlight top-1/4 left-1/4" />
        <div
          className="spotlight top-3/4 right-1/4"
          style={{ animationDelay: "-4s" }}
        />

        <div className="text-center z-10 max-w-4xl mx-auto px-6 text-white">

          {/* 🎬 Small Cinematic Video */}
          <div className="mb-10 flex justify-center">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-[350px] object-cover shadow-2xl border-y border-white/10"
            >
              <source src="/videos/hero-video.mp4" type="video/mp4" />
            </video>
          </div>


          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text floating-animation">
            Welcome to CineBook
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover the magic of movies - from Hollywood blockbusters to indie
            masterpieces, explore the world of cinema like never before.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/user/show">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg">
              Explore Shows
            </button></Link>

            <button className="border-2 border-white/30 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
              What's Trending
            </button>
          </div>
        </div>
      </section>

      {/* 🔥 Premium Feature Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
        <div className="absolute top-10 left-20 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-20 w-72 h-72 bg-purple-600/20 blur-3xl rounded-full"></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-blue-500/20">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 mb-6 text-3xl">
                <FiSearch />
              </div>
              <h3 className="text-xl font-semibold mb-4">Find Shows</h3>
              <p className="text-gray-400 leading-relaxed">
                Browse available movies, theatres and show timings near you with smart search and filters.
              </p>
            </div>

            <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/20">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6 text-3xl">
                <MdEventSeat />
              </div>
              <h3 className="text-xl font-semibold mb-4">Select Seats</h3>
              <p className="text-gray-400 leading-relaxed">
                Choose your preferred seats with interactive layout and real-time availability.
              </p>
            </div>

            <div className="group backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/20">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mb-6 text-3xl">
                <RiSecurePaymentLine />
              </div>
              <h3 className="text-xl font-semibold mb-4">Complete Booking</h3>
              <p className="text-gray-400 leading-relaxed">
                Make secure payment and receive instant confirmation with booking details.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
