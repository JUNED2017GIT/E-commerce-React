import React from "react";

const Products = () => (
  <div className="py-16 px-4 max-w-5xl mx-auto">
    <h1 className="text-3xl font-bold mb-4 text-center">Products</h1>
    <p className="mb-6 text-center text-gray-700">
      Browse our wide range of products. We offer the latest electronics, fashion,
      home goods, and more!
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-2">Smartphone</h2>
        <p className="text-gray-600 mb-2">
          Latest model with advanced features.
        </p>
        <span className="text-blue-600 font-bold">$499</span>
      </div>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-2">Headphones</h2>
        <p className="text-gray-600 mb-2">High-quality sound and comfort.</p>
        <span className="text-blue-600 font-bold">$99</span>
      </div>
      <div className="bg-white rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-2">Sneakers</h2>
        <p className="text-gray-600 mb-2">Trendy and comfortable footwear.</p>
        <span className="text-blue-600 font-bold">$129</span>
      </div>
      {/* Add more product cards as needed */}
    </div>
  </div>
);

export default Products;