import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png"; // Update path if needed
import SplitText from "../../SplitText";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  // Common nav links
  const navLinks = [
    { to: "/products", label: "Products" },
    { to: "/categories", label: "Categories" },
    { to: "/deals", label: "Deals" },
    { to: "/about", label: "About Us" },
    { to: "/cart", label: "Cart" },
  ];

  return (
    <header className="bg-gray-900 text-white shadow sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Logo" className="h-10 w-10 object-contain" />
          <Link
            to="/"
            className="text-2xl font-bold text-amber-600 hover:text-blue-300"
          >
            <SplitText
              text="E-Commerce"
              className="text-2xl font-semibold text-center"
              delay={200}
              duration={0.6}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
              onLetterAnimationComplete={handleAnimationComplete}
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="hover:text-gray-300 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden lg:flex items-center space-x-3">
          <Link
            to="/login"
            className="relative px-6 py-2 font-bold text-white rounded-lg 
              bg-gradient-to-r from-blue-700 to-blue-500
              transition-all duration-300 
              hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:scale-105 text-center"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="relative px-6 py-2 font-bold text-white rounded-lg 
              bg-gradient-to-r from-green-600 to-green-400
              transition-all duration-300 
              hover:shadow-[0_0_30px_rgba(34,197,94,0.8)] hover:scale-105 text-center"
          >
            Sign Up
          </Link>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          className="lg:hidden flex items-center px-2 py-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8h16M4 16h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-gray-900 px-6 pb-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-gray-300 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Buttons (Mobile) */}
            <div className="flex space-x-3 mt-3">
              <Link
                to="/login"
                className="flex-1 px-6 py-2 font-bold text-white rounded-lg 
                  bg-gradient-to-r from-blue-700 to-blue-500
                  transition-all duration-300 
                  hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] hover:scale-105 text-center"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="flex-1 px-6 py-2 font-bold text-white rounded-lg 
                  bg-gradient-to-r from-green-600 to-green-400
                  transition-all duration-300 
                  hover:shadow-[0_0_30px_rgba(34,197,94,0.8)] hover:scale-105 text-center"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
