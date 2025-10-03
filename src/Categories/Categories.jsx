import React from "react";

const categories = [
  { id: 1, name: "Electronics", icon: "💻" },
  { id: 2, name: "Fashion", icon: "👗" },
  { id: 3, name: "Home", icon: "🏠" },
  { id: 4, name: "Sports", icon: "🏀" },
];

const Categories = () => (
  <section className="py-16 bg-blue-50">
    <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
    <div className="flex flex-wrap justify-center gap-8">
      {categories.map((cat) => (
        <div key={cat.id} className="bg-white rounded-lg shadow p-8 w-48 flex flex-col items-center">
          <span className="text-4xl mb-4">{cat.icon}</span>
          <h3 className="text-xl font-semibold">{cat.name}</h3>
        </div>
      ))}
    </div>
  </section>
);

export default Categories;