import React, { useState } from "react";
import job from "../assets/job.png";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={job} alt="job tracker logo" className="w-10 h-10 object-contain" />
          <h1 className="text-lg md:text-xl font-bold tracking-wide text-green-500">
            JOB TRACKER
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10 text-base font-medium">
          <Link
            to="/"
            className="hover:text-green-400 transition duration-200"
          >
            Dashboard
          </Link>
          <Link
            to="jobs"
            className="hover:text-green-400 transition duration-200"
          >
            Jobs
          </Link>
        </nav>

        {/* Mobile Menu Icon */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl focus:outline-none"
          aria-label="Toggle menu"
        >
          {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black/60 md:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-2/3 max-w-xs bg-gray-950 text-white transform transition-transform duration-300 md:hidden z-50 shadow-2xl
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-gray-800">
          <span className="text-green-500 font-bold">Menu</span>
          <button onClick={closeMenu} aria-label="Close menu">
            <AiOutlineClose className="text-2xl" />
          </button>
        </div>

        <div className="flex flex-col p-6 space-y-6 text-lg">
          <Link
            to="/"
            onClick={closeMenu}
            className="hover:text-green-400 transition"
          >
            Dashboard
          </Link>

          <Link
            to="jobs"
            onClick={closeMenu}
            className="hover:text-green-400 transition"
          >
            Jobs
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
