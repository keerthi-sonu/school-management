"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", address: "", city: "", contact: "", email: "" });

  useEffect(() => {
    fetchSchools();
  }, []);

  const fetchSchools = async () => {
    const res = await axios.get("/api/schools");
    setSchools(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete("/api/schools", { data: { id } });
    fetchSchools();
  };

  const handleEdit = (school) => {
    setEditingId(school.id);
    setFormData(school);
  };

  const handleUpdate = async () => {
    await axios.put("/api/schools", { id: editingId, updatedData: formData });
    setEditingId(null);
    fetchSchools();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">All Schools</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schools.map((school) => (
          <div key={school.id} className="bg-white shadow-lg rounded-xl p-6">
            {editingId === school.id ? (
              <>
                <input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border p-2 rounded mb-2"
                />
                <input
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full border p-2 rounded mb-2"
                />
                <input
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full border p-2 rounded mb-2"
                />
                <input
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full border p-2 rounded mb-2"
                />
                <input
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border p-2 rounded mb-2"
                />
                <button
                  onClick={handleUpdate}
                  className="mt-2 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{school.name}</h2>
                <p className="text-gray-600">{school.address}</p>
                <p className="text-gray-600">{school.city}</p>
                <p className="text-gray-600">📞 {school.contact}</p>
                <p className="text-gray-600">✉️ {school.email}</p>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(school)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(school.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

