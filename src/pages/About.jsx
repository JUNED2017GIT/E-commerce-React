import React from "react";

const About = () => (
  <div className="py-16 px-4 max-w-3xl mx-auto text-center">
    <h1 className="text-3xl font-bold mb-4">About Us</h1>
    <p className="mb-4 text-gray-700">
      Welcome to our e-commerce platform! We are dedicated to providing you with
      the best online shopping experience. Our mission is to offer a wide variety
      of quality products at competitive prices, with fast shipping and excellent
      customer service.
    </p>
    <h2 className="text-xl font-semibold mt-8 mb-2">Why Shop With Us?</h2>
    <ul className="mb-4 text-gray-700 list-disc list-inside text-left inline-block">
      <li>Wide selection of products</li>
      <li>Secure payment options</li>
      <li>Fast and reliable delivery</li>
      <li>Easy returns and refunds</li>
      <li>24/7 customer support</li>
    </ul>
    <h2 className="text-xl font-semibold mt-8 mb-2">Our Story</h2>
    <p className="text-gray-700">
      Founded in 2024, our team is passionate about making online shopping
      simple and enjoyable for everyone. Thank you for choosing us!
    </p>
  </div>
);

export default About;