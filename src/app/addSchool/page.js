"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";

export default function AddSchoolPage() {
  const { register, handleSubmit, reset } = useForm();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      console.log("Form Data:", data);

      await axios.post("/api/schools", data);

      setMessage("✅ School added successfully!");
      reset();
    } catch (error) {
      console.error("Error adding school:", error);
      setMessage("❌ Failed to add school.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Add School
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input
              {...register("name", { required: true })}
              placeholder="School Name"
              className="w-full border border-gray-300 rounded-lg p-2 text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              {...register("address", { required: true })}
              placeholder="Address"
              className="w-full border border-gray-300 rounded-lg p-2 text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              {...register("city", { required: true })}
              placeholder="City"
              className="w-full border border-gray-300 rounded-lg p-2 text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              type="number"
              {...register("contact", { required: true })}
              placeholder="Contact"
              className="w-full border border-gray-300 rounded-lg p-2 text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="Email"
              className="w-full border border-gray-300 rounded-lg p-2 text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-gray-700 font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
