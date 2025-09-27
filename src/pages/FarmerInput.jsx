// src/pages/FarmerInput.jsx
import React, { useState } from "react";
import Navbar from "../components/Navbar";
import heroBg from "../assets/bg-farm.jpg";

const FarmerInput = () => {
  const [formData, setFormData] = useState({
    cropType: "",
    sowingDate: "",
    waterAdded: "",
    fertilizer: "",
    notes: "",
  });

  const [latestEntry, setLatestEntry] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLatestEntry(formData);
    setFormData({
      cropType: "",
      sowingDate: "",
      waterAdded: "",
      fertilizer: "",
      notes: "",
    });
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Gradient + Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60 backdrop-blur-sm"></div>


      {/* Centered Card */}
      <div className="relative z-10  bg-transparent flex items-center justify-center py-20 px-0 sm:px-0 lg:px-0">
        <div className="w-full max-w-3xl  bg-transparent backdrop-blur-md rounded-3xl shadow-2xl ">
          
          {/* Latest Entry */}
          {latestEntry && (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8 text-gray-900">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-green-700 mb-4">
                🌾 Latest Farmer Entry
              </h2>
              <div className="space-y-2 text-sm sm:text-base">
                <p><strong>Crop Type:</strong> {latestEntry.cropType}</p>
                <p><strong>Sowing Date:</strong> {latestEntry.sowingDate}</p>
                <p><strong>Water Added:</strong> {latestEntry.waterAdded} liters</p>
                <p><strong>Fertilizer:</strong> {latestEntry.fertilizer}</p>
                <p><strong>Notes:</strong> {latestEntry.notes}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-8 text-gray-900">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-green-700 mb-6">
              📝 Enter Crop Details
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Crop Type */}
              <div>
                <label className="block font-semibold mb-1">Crop Type</label>
                <select
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
                  required
                >
                  <option value="">Select Crop</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Rice">Rice</option>
                  <option value="Maize">Maize</option>
                  <option value="Sugarcane">Sugarcane</option>
                  <option value="Cotton">Cotton</option>
                </select>
              </div>

              {/* Sowing Date */}
              <div>
                <label className="block font-semibold mb-1">Sowing Date</label>
                <input
                  type="date"
                  name="sowingDate"
                  value={formData.sowingDate}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
                  required
                />
              </div>

              {/* Water Added */}
              <div>
                <label className="block font-semibold mb-1">
                  Water Added (liters)
                </label>
                <input
                  type="number"
                  name="waterAdded"
                  value={formData.waterAdded}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
                  placeholder="e.g. 200"
                  required
                />
              </div>

              {/* Fertilizer */}
              <div>
                <label className="block font-semibold mb-1">Fertilizer Added</label>
                <select
                  name="fertilizer"
                  value={formData.fertilizer}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
                >
                  <option value="">Select Fertilizer</option>
                  <option value="Urea">Urea</option>
                  <option value="DAP">DAP</option>
                  <option value="Potash">Potash</option>
                  <option value="Compost">Compost</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block font-semibold mb-1">Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-green-400 focus:outline-none shadow-sm"
                  placeholder="Any extra details..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all duration-300"
              >
                Save Entry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerInput;
