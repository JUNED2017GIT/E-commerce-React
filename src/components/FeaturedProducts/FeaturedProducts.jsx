import React from "react";
import img1 from "../../assets/products/1.jpg";
import img2 from "../../assets/products/2.jpg";
import img3 from "../../assets/products/3.jpg";
import img4 from "../../assets/products/4.jpg";
import img5 from "../../assets/products/5.jpg";
import img6 from "../../assets/products/6.jpg";
import img7 from "../../assets/products/7.jpg";
import img8 from "../../assets/products/8.jpg";

const products = [
  { id: 1, name: "Smartphone", price: "$499", image: img1 },
  { id: 2, name: "Headphones", price: "$99", image: img2 },
  { id: 3, name: "Sneakers", price: "$129", image: img3 },
  { id: 4, name: "Smartwatch", price: "$199", image: img4 },
  { id: 5, name: "Backpack", price: "$59", image: img5 },
  { id: 6, name: "Bluetooth Speaker", price: "$79", image: img6 },
  { id: 7, name: "Sunglasses", price: "$49", image: img7 },
  { id: 8, name: "Laptop", price: "$899", image: img8 },
];

const FeaturedProducts = () => (
  <section className="py-16 ">
    <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-4 max-w-7xl mx-auto">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-blue-400 rounded-lg shadow p-6 flex flex-col items-center transition-transform hover:-translate-y-1 hover:shadow-lg"
        >
          <img
            src={product.image}
            alt={product.name}
            className="mb-4 h-32 w-32 object-contain"
            loading="lazy"
          />
          <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
          <p className="text-blue-600 font-bold mb-2">{product.price}</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            View Details
          </button>
        </div>
      ))}
    </div>
  </section>
);

export default FeaturedProducts;