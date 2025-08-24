import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, GraduationCap } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
     ${isActive ? "bg-green-200 text-green-800 font-semibold shadow-lg" : "text-green-700 hover:bg-green-100 hover:text-green-900"}`;

  return (
    <nav className="bg-green-50 shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex flex-col items-start space-y-0 transform hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center space-x-2">
              {/* Icon with green gradient */}
              <GraduationCap 
                size={28} 
                className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600" 
              />
              {/* Logo Text with gradient */}
              <span className="text-xl md:text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-700">
                DRC<span className="align-super text-sm md:text-base font-bold">2</span>
              </span>
            </div>
            {/* Slogan */}
            <span className="text-xs md:text-sm font-medium italic text-green-600">
              Apke Sapne, Hamari Guidance
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-4">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
            <NavLink to="/registration" className={navLinkClass}>Registration</NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-green-700 hover:text-green-900 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden bg-green-50 shadow-md transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-4 pb-4 space-y-1">
          <NavLink to="/" className={navLinkClass} onClick={toggleMenu}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass} onClick={toggleMenu}>About</NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={toggleMenu}>Contact</NavLink>
          <NavLink to="/registration" className={navLinkClass} onClick={toggleMenu}>Registration</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
