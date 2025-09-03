"use client";
import Navbar from "./components/Navbar";  // ✅ relative path inside app

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6 drop-shadow-lg">
          Welcome to <span className="text-indigo-600">School Manager</span>
        </h1>
        <p className="text-lg text-gray-600 mb-10 max-w-xl">
          Manage schools effortlessly with this simple CRUD app built using{" "}
          <span className="font-semibold text-indigo-700">Next.js</span>.
        </p>

        <div className="flex gap-6">
          <a
            href="/addSchool"
            className="px-8 py-4 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
          >
            ➕ Add School
          </a>
          <a
            href="/showSchools"
            className="px-8 py-4 bg-green-600 text-white rounded-xl shadow-lg hover:bg-green-700 transition transform hover:scale-105"
          >
            📋 Show Schools
          </a>
        </div>
      </div>
    </div>
  );
}
