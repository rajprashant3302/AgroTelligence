// src/pages/RainForecast.jsx
import React, { useState, useEffect } from "react";
import heroBg from "../assets/bg-farm.jpg";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Rain = () => {
  // Sample IMD-like dataset
  const [location, setLocation] = useState("Patna, Bihar");
  const [currentWeather, setCurrentWeather] = useState({
    temperature: 32,
    rainChance: 40, // in %
  });

  const [pastRain, setPastRain] = useState([
    { date: "2025-09-20", rain: 5 },
    { date: "2025-09-21", rain: 12 },
    { date: "2025-09-22", rain: 0 },
    { date: "2025-09-23", rain: 8 },
    { date: "2025-09-24", rain: 15 },
    { date: "2025-09-25", rain: 0 },
    { date: "Yesterday", rain: 20 },
  ]);

  const [nextRain, setNextRain] = useState([
    { date: "Today", rain: 25 },
    { date: "Tomorrow", rain: 10 },
    { date: "2025-09-29", rain: 5 },
    { date: "2025-09-30", rain: 0 },
    { date: "2025-10-01", rain: 8 },
    { date: "2025-10-02", rain: 12 },
    { date: "2025-10-03", rain: 0 },
  ]);

  // Chart Data
  const data = {
    labels: [...pastRain.map((d) => d.date), ...nextRain.map((d) => d.date)],
    datasets: [
      {
        label: "Past Rainfall (mm)",
        data: pastRain.map((d) => d.rain).concat(Array(nextRain.length).fill(null)),
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
        tension: 0.3,
        fill: false,
        pointRadius: 5,
      },
      {
        label: "Next 7 Days Prediction (mm)",
        data: Array(pastRain.length).fill(null).concat(nextRain.map((d) => d.rain)),
        borderColor: "green",
        backgroundColor: "rgba(34,197,94,0.2)",
        tension: 0.3,
        fill: false,
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Rainfall Trends" },
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: "Rainfall (mm)" } },
      x: { title: { display: true, text: "Date" } },
    },
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-20 px-4 sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 space-y-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-green-700 text-center">
          🌦️ Rain Forecast & Weather
        </h1>

        {/* Current Weather */}
        <div className="bg-blue-50 rounded-xl p-6 shadow-inner flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-blue-800">Location:</h2>
            <p className="text-gray-700 text-lg">{location}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-blue-800">Temperature:</h2>
            <p className="text-gray-700 text-lg">{currentWeather.temperature}°C</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-blue-800">Rain Chance:</h2>
            <p className="text-gray-700 text-lg">{currentWeather.rainChance}%</p>
          </div>
        </div>

        {/* Rainfall Chart */}
        <div>
          <Line data={data} options={options} />
        </div>

        {/* Past Rain & Next Prediction */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Past 7 Days */}
          <div className="bg-blue-50 rounded-xl p-6 shadow-inner">
            <h2 className="text-xl font-semibold text-blue-800 mb-3">Past 7 Days Rainfall</h2>
            <ul className="list-disc list-inside text-gray-700">
              {pastRain.map((d, idx) => (
                <li key={idx}>
                  {d.date}: {d.rain} mm
                </li>
              ))}
            </ul>
          </div>

          {/* Next 7 Days */}
          <div className="bg-green-50 rounded-xl p-6 shadow-inner">
            <h2 className="text-xl font-semibold text-green-800 mb-3">Next 7 Days Prediction</h2>
            <ul className="list-disc list-inside text-gray-700">
              {nextRain.map((d, idx) => (
                <li key={idx}>
                  {d.date}: {d.rain} mm
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rain;
