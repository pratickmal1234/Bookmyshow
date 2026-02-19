import React from "react";
import Footer from "../../components/Footer";

const Contact = () => {
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen">

      {/* Hero Section */}
      <section className="py-20 text-center px-6">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
          Contact Us
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-lg">
          Have questions or feedback? We would love to hear from you.
        </p>
      </section>

      {/* Contact Section */}
      <section className="grid md:grid-cols-2 gap-12 px-8 pb-20 max-w-6xl mx-auto">

        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold text-pink-500 mb-4">
              📍 Our Office
            </h2>
            <p className="text-gray-400">
              123 Premium Street, Kolkata, India
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold text-red-500 mb-4">
              📞 Phone
            </h2>
            <p className="text-gray-400">
              +91 9876543210
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold text-purple-500 mb-4">
              ✉️ Email
            </h2>
            <p className="text-gray-400">
              support@doctopharmacy.com
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Send a Message
          </h2>

          <form className="space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-pink-500 outline-none transition duration-300"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-pink-500 outline-none transition duration-300"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-black/40 border border-gray-700 focus:border-pink-500 outline-none transition duration-300"
            ></textarea>

            <button
              type="button"
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              Send Message
            </button>

          </form>
        </div>

      </section>
    </div>
  );
};

export default Contact;
