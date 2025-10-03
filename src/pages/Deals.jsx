import React from "react";

const Deals = () => (
  <div className="py-16 px-4 max-w-3xl mx-auto text-center">
    <h1 className="text-3xl font-bold mb-4">Deals</h1>
    <p className="mb-6 text-gray-700">
      Check out our latest deals and special offers. Save big on your favorite
      products!
    </p>
    <div className="space-y-6">
      <div className="bg-green-50 rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-2">50% Off on Headphones</h2>
        <p className="text-gray-600">Limited time offer. Grab yours now!</p>
      </div>
      <div className="bg-green-50 rounded shadow p-6">
        <h2 className="text-xl font-semibold mb-2">Buy 1 Get 1 Free: Sneakers</h2>
        <p className="text-gray-600">Add two pairs to your cart and one is free.</p>
      </div>
      {/* Add more deals as needed */}
    </div>
  </div>
);

export default Deals;