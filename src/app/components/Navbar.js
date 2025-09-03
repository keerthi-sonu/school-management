"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 shadow-md">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold tracking-wide">
          🏫 My School App
        </h1>
        <div className="space-x-6">
          <Link
            href="/"
            className="text-white hover:text-yellow-300 transition font-medium"
          >
            Home
          </Link>
          <Link
            href="/addSchool"
            className="text-white hover:text-yellow-300 transition font-medium"
          >
            ➕ Add School
          </Link>
          <Link
            href="/showSchools"
            className="text-white hover:text-yellow-300 transition font-medium"
          >
            📋 Show Schools
          </Link>
        </div>
      </div>
    </nav>
  );
}
