import React from "react";

const Login = () => (
  <div className="py-16 px-4 max-w-sm mx-auto">
    <h1 className="text-3xl font-bold mb-4 text-center">Login</h1>
    <form className="bg-white rounded shadow p-6 space-y-4">
      <div>
        <label className="block mb-1 font-semibold">Email</label>
        <input
          type="email"
          className="w-full border rounded px-3 py-2"
          placeholder="Enter your email"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Password</label>
        <input
          type="password"
          className="w-full border rounded px-3 py-2"
          placeholder="Enter your password"
        />
      </div>
      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        Login
      </button>
    </form>
    <p className="mt-4 text-center text-gray-600">
      Don't have an account?{" "}
      <a href="/signup" className="text-blue-600 underline">
        Sign Up
      </a>
    </p>
  </div>
);

export default Login;