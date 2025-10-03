import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-white py-8 px-4">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      {/* Logo and tagline */}
      <div className="mb-6 md:mb-0 text-center md:text-left">
        <span className="text-2xl font-bold tracking-wide">E-Commerce</span>
        <p className="text-blue-200 mt-2">Your one-stop shop for everything!</p>
      </div>
      {/* Navigation links */}
      <nav className="flex flex-col md:flex-row gap-4 md:gap-8 text-blue-200">
        <a href="/" className="hover:text-white transition">Home</a>
        <a href="/products" className="hover:text-white transition">Products</a>
        <a href="/categories" className="hover:text-white transition">Categories</a>
        <a href="/deals" className="hover:text-white transition">Deals</a>
        <a href="/about" className="hover:text-white transition">About</a>
        <a href="/cart" className="hover:text-white transition">Cart</a>
      </nav>
      {/* Newsletter */}
      <div className="w-full md:w-auto">
        <form
          className="flex flex-col sm:flex-row items-center gap-2"
          onSubmit={e => {
            e.preventDefault();
            alert("Thank you for subscribing!");
          }}
        >
          <input
            type="email"
            required
            className="px-3 py-2 rounded text-white focus:outline-none"
            placeholder="Subscribe to newsletter"
          />
          <button
            type="submit"
  className="relative flex-1 px-6 py-2 font-bold text-white rounded-lg 
  bg-gradient-to-l from-blue-700  
  transition-all duration-300 
  hover:shadow-[0_0_40px_rgba(59,130,246,1)] hover:scale-105 text-center"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
    <div className="mt-8 text-center text-blue-300 text-sm">
      &copy; {new Date().getFullYear()} E-Commerce. All rights reserved.
      <span className="mx-2">|</span>
      <a
        href="https://www.instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-pink-400 transition"
      >
        Instagram
      </a>
      <span className="mx-2">|</span>
      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-400 transition"
      >
        Facebook
      </a>
      <span className="mx-2">|</span>
      <a
        href="mailto:support@ecommerce.com"
        className="hover:text-green-400 transition"
      >
        Contact Us
      </a>
    </div>
  </footer>
);

export default Footer;