import React from "react";

const AboutUs = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">

      {/* Hero Section */}
      <section className="py-20 text-center px-6">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
          About Us
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
          We are redefining the way people book movies and manage their
          entertainment experience. Our mission is to deliver a seamless,
          premium, and unforgettable digital experience.
        </p>
      </section>

      {/* Vision Section */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-16 max-w-6xl mx-auto">
        <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-white/10">
          <h2 className="text-2xl font-bold mb-4 text-pink-500">Our Vision</h2>
          <p className="text-gray-300 leading-relaxed">
            To become the most loved movie booking platform, delivering
            premium experiences through innovation and technology.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl shadow-2xl border border-white/10">
          <h2 className="text-2xl font-bold mb-4 text-red-500">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            To simplify entertainment access by offering fast, secure and
            user-friendly booking solutions for everyone.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-gray-900 to-black">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-pink-400">
              🎬 Easy Booking
            </h3>
            <p className="text-gray-400">
              Book your favorite movies in just a few clicks with smooth and
              fast checkout experience.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-red-400">
              🔒 Secure Payments
            </h3>
            <p className="text-gray-400">
              Your transactions are encrypted and protected with industry
              standard security.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:scale-105 transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-purple-400">
              ⭐ Premium Experience
            </h3>
            <p className="text-gray-400">
              Enjoy a modern UI with smooth animations and elegant design.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Experience Entertainment Like Never Before
        </h2>
        <p className="text-gray-400 mb-8">
          Join thousands of users who trust Doctopharmacy for their movie
          bookings.
        </p>

        <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-full font-semibold hover:scale-110 transition duration-300 shadow-lg">
          Get Started
        </button>
      </section>
    </div>
  );
};

export default AboutUs;
