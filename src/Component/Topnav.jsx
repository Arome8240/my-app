import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Topnav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          MyApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/services" className="hover:text-blue-600">Service</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>

          {/* MAIN DROPDOWN */}
          <div className="relative">
            <button
              className="hover:text-blue-600"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Blog  ▼
            </button>

            {dropdownOpen && (
              <div className="absolute mt-2 bg-white shadow-lg rounded-lg py-2 w-40">
                <Link
                  to="/product"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Product
                </Link>
                <Link
                  to="/publication"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Publication
                </Link>
              </div>
            )}
          </div>

          {/* AUTH MENU */}
          {/* AUTH BUTTONS */}
          <div className="flex items-center space-x-3">

            <Link
              to="/Login"
              className="px-4 py-2 border border-gray-400 rounded-md text-gray-700
               hover:bg-green-600 hover:text-white hover:border-green-200 transition"
            >
              Login
            </Link>
          </div>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md p-4 space-y-3">
          <Link to="/" className="block">Home</Link>
          <Link to="/about" className="block">About</Link>
          <Link to="/services" className="block">Service</Link>
          <Link to="/contact" className="block">Contact</Link>

          {/* Mobile Dropdown */}
          <div>
            <p className="font-semibold">More</p>
            <div className="ml-4 space-y-2 mt-1">
              <Link to="/blog" className="block">Blog</Link>
              <Link to="/product" className="block">Product</Link>
              <Link to="/publication" className="block">Publication</Link>
            </div>
          </div>

          {/* Mobile Auth */}
          <div>
            <p className="font-semibold">Account</p>
            <div className="ml-4 space-y-2 mt-1">
              <Link to="/registration" className="block">Register</Link>
              <Link to="/login" className="block">Login</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
