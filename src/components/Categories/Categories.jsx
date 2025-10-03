import React from "react";

const categories = [
  { id: 1, name: "Electronics", icon: "💻", color: "from-blue-500 to-indigo-500" },
  { id: 2, name: "Fashion", icon: "👗", color: "from-pink-500 to-red-500" },
  { id: 3, name: "Home", icon: "🏠", color: "from-green-500 to-emerald-500" },
  { id: 4, name: "Sports", icon: "🏀", color: "from-yellow-500 to-orange-500" },
];

const Categories = () => (
  <section className="py-10 ">
    <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">
      Shop by Category
    </h2>
    <div className="flex flex-wrap justify-center gap-18">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className={`bg-gradient-to-tr ${cat.color} text-white rounded-2xl shadow-lg p-2 w-30 flex flex-col items-center transform transition duration-100 hover:scale-110 hover:shadow-2xl cursor-pointer`}
        >
          {/* <span className="text-5xl mb-4">{cat.icon}</span> */}
          <h3 className="text-xl font-semibold">{cat.name}</h3>
        </div>
      ))}
    </div>
  </section>
);

export default Categories;
