import React from "react";

const Categories = () => (
  <div className="py-16 px-4 max-w-4xl mx-auto">
    <h1 className="text-3xl font-bold mb-4 text-center">Categories</h1>
    <p className="mb-6 text-center text-gray-700">
      Explore our product categories and find what you need quickly.
    </p>
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      <div className="bg-blue-50 rounded shadow p-6 flex flex-col items-center">
        <span className="text-4xl mb-2">💻</span>
        <h2 className="text-lg font-semibold">Electronics</h2>
      </div>
      <div className="bg-blue-50 rounded shadow p-6 flex flex-col items-center">
        <span className="text-4xl mb-2">👗</span>
        <h2 className="text-lg font-semibold">Fashion</h2>
      </div>
      <div className="bg-blue-50 rounded shadow p-6 flex flex-col items-center">
        <span className="text-4xl mb-2">🏠</span>
        <h2 className="text-lg font-semibold">Home</h2>
      </div>
      <div className="bg-blue-50 rounded shadow p-6 flex flex-col items-center">
        <span className="text-4xl mb-2">🏀</span>
        <h2 className="text-lg font-semibold">Sports</h2>
      </div>
      {/* Add more categories as needed */}
    </div>
  </div>
);

export default Categories;