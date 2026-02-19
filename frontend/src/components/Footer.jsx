import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Film } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-gray-300 border-t border-white/10">

      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Film className="text-red-500" />
              <h2 className="text-2xl font-bold text-white">
                BookMyShow
              </h2>
            </div>

            <p className="text-sm text-gray-400 leading-6 max-w-xs">
              Experience movies like never before. 
              Book tickets, select seats and enjoy seamless cinema booking 
              with premium quality service.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-10">
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/user/home" className="hover:text-red-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/user/show" className="hover:text-red-500 transition">
                  Movies
                </Link>
              </li>
              <li>
                <Link to="/user/myBooking" className="hover:text-red-500 transition">
                  My Booking
                </Link>
              </li>
              <li>
                <Link to="/user/aboutUs" className="hover:text-red-500 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/user/contact" className="hover:text-red-500 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:pl-10">
            <h3 className="text-white font-semibold mb-4">
              Contact Us
            </h3>

            <ul className="space-y-4 text-sm">

              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Kolkata, West Bengal, India</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-red-500" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-red-500 transition"
                >
                  +91 98765 43210
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-red-500" />
                <a
                  href="mailto:support@bookmyshowclone.com"
                  className="hover:text-red-500 transition"
                >
                  support@bookmyshowclone.com
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm text-gray-400">
          © 2026 BookMyShow Clone. All rights reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;
