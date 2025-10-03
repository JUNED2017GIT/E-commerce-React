import React from "react";


const testimonials = [
  {
    id: 1,
    name: "Ayesha",
    text: "Great products and fast delivery! Highly recommended.",
  },
  {
    id: 2,
    name: "Rahul",
    text: "Customer service was very helpful and friendly.",
  },
  {
    id: 3,
    name: "Sara",
    text: "Amazing deals and easy checkout process.",
  },
];

const Testimonials = () => (
  <section
    className="py-16 bg-green-400 bg-cover bg-center"

  >
    <div className=" max-w-5xl mx-auto rounded-lg p-8 shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-8">
        What Our Customers Say
      </h2>
      <div className="flex flex-wrap justify-center gap-8">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-black rounded-lg shadow p-6 w-50"
          >
            <p className="text-gray-700 mb-4">"{t.text}"</p>
            <p className="font-semibold text-blue-600">- {t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;