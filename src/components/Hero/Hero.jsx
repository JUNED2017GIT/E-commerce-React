import React from "react";

const Hero = () => (
  <section
    className="flex items-center justify-center min-h-[calc(100vh-4rem)] "
  >
    <div className="text-center bg-white/70 rounded-lg p-8 shadow-lg">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
        Welcome to E-Commerce
      </h1>
      <p className="text-lg md:text-2xl text-gray-700 mb-8">
        Discover the best products at unbeatable prices.
      </p>
      <a
        href="/products"
        className="relative flex-1 px-6 py-2 font-bold text-white rounded-lg 
        bg-gradient-to-l from-blue-700 to-blue-500
        transition-all duration-300 
        hover:scale-105 text-center animate-glow"
      >
        Shop Now
      </a>
    </div>
  </section>
);

export default Hero;
