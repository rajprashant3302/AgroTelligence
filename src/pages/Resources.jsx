// src/pages/Resources.jsx
import React, { useState } from "react";
import heroBg from "../assets/bg-farm.jpg";

const Resources = () => {
  // Example mock data
  const [resources, setResources] = useState({
    crops: [
      { name: "Corn", yieldKg: 1200, expenditure: 15000 },
      { name: "Wheat", yieldKg: 900, expenditure: 12000 },
      { name: "Rice", yieldKg: 1500, expenditure: 20000 },
    ],
    fertilizers: [
      { name: "Urea", availableKg: 50 },
      { name: "DAP", availableKg: 30 },
      { name: "Potash", availableKg: 20 },
    ],
    waterTanks: [
      { tankId: "Tank 1", currentLiters: 5000, maxCapacity: 10000 },
      { tankId: "Tank 2", currentLiters: 3000, maxCapacity: 8000 },
    ],
  });

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Card */}
      <div className="relative max-w-5xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 space-y-8">
        <h1 className="text-3xl font-bold text-green-700 text-center">
          📊 Farm Resources Overview
        </h1>

        {/* Crop Yield & Expenditure */}
        <div className="bg-yellow-50 rounded-xl p-6 shadow-inner">
          <h2 className="text-xl font-semibold text-yellow-800 mb-4">
            Crop Yield & Expenditure
          </h2>
          <table className="min-w-full border border-gray-300 rounded-xl overflow-hidden">
            <thead className="bg-yellow-100 text-yellow-800 font-semibold">
              <tr>
                <th className="py-2 px-4">Crop</th>
                <th className="py-2 px-4">Yield (kg)</th>
                <th className="py-2 px-4">Expenditure (₹)</th>
              </tr>
            </thead>
            <tbody>
              {resources.crops.map((crop, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-yellow-50" : "bg-white"}
                >
                  <td className="py-2 px-4">{crop.name}</td>
                  <td className="py-2 px-4">{crop.yieldKg}</td>
                  <td className="py-2 px-4">{crop.expenditure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fertilizers Available */}
        <div className="bg-green-50 rounded-xl p-6 shadow-inner">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            Fertilizers Available
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            {resources.fertilizers.map((fert, idx) => (
              <li key={idx}>
                {fert.name}: {fert.availableKg} kg
              </li>
            ))}
          </ul>
        </div>

        {/* Water Tanks Info */}
        <div className="bg-blue-50 rounded-xl p-6 shadow-inner">
          <h2 className="text-xl font-semibold text-blue-800 mb-4">
            Water Tanks Status
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            {resources.waterTanks.map((tank, idx) => (
              <li key={idx}>
                {tank.tankId}: {tank.currentLiters} / {tank.maxCapacity} liters
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Resources;
