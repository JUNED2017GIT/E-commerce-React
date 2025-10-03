import React from "react";

const Cart = () => (
  <div className="py-16 px-4 max-w-2xl mx-auto">
    <h1 className="text-3xl font-bold mb-4 text-center">Cart</h1>
    <p className="mb-6 text-center text-gray-700">
      Your shopping cart is empty. Start adding products to your cart!
    </p>
    {/* Example cart table */}
    <table className="w-full border-collapse mb-4">
      <thead>
        <tr>
          <th className="border-b py-2">Product</th>
          <th className="border-b py-2">Quantity</th>
          <th className="border-b py-2">Price</th>
        </tr>
      </thead>
      <tbody>
        {/* Empty cart row */}
        <tr>
          <td colSpan="3" className="py-4 text-center text-gray-500">
            No items in cart.
          </td>
        </tr>
      </tbody>
    </table>
    <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
      Continue Shopping
    </button>
  </div>
);

export default Cart;