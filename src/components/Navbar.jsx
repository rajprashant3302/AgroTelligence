// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-green-700/90 backdrop-blur-md shadow-lg flex items-center justify-between px-8 sm:px-12 py-4">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <div className="bg-white text-green-700 rounded-full p-2 font-bold text-lg">🌱</div>
        <span className="text-white font-bold text-2xl">AgroTelligence</span>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex space-x-8 text-white font-medium">
        <Link
          to="/"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Home
        </Link>
        <Link
          to="resource"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Resources
        </Link>
        <Link
          to="/farmer"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Farmer Input
        </Link>
        <Link
          to="/watermap"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Moisture Map
        </Link>
        <Link
          to="/health"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Health Status
        </Link>
        <Link
          to="/rain"
          className="hover:text-yellow-300 transition-colors duration-300"
        >
          Rain Forecast
        </Link>
      </ul>

      {/* Button */}
      <button className="bg-yellow-400 hover:bg-yellow-500 text-green-900 font-semibold px-5 py-2 rounded-full shadow-md transition-all duration-300">
        Login
      </button>
    </nav>
  );
};

export default Navbar;
