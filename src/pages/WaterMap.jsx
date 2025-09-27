// src/pages/WaterMap.jsx
import React, { useState } from "react";
import { Line } from "react-chartjs-2";
import heroBg from "../assets/bg-farm.jpg";
import waterMapImg from "../assets/watermap.jpg";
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

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const WaterMap = () => {
    const [liveWaterEntries, setLiveWaterEntries] = useState([
        { date: "2025-09-20", water: 200 },
        { date: "2025-09-21", water: 150 },
        { date: "2025-09-22", water: 180 },
        { date: "2025-09-23", water: 100 },
        { date: "2025-09-24", water: 150 },
        { date: "2025-09-25", water: 280 },
        { date: "2025-09-26", water: 250 },
        { date: "2025-09-27", water: 100 },
        { date: "2025-09-28", water: 180 },
        { date: "2025-09-29", water: 130 },
    ]);

    const [predictedGrowthWater, setPredictedGrowthWater] = useState([
        { date: "2025-09-20", water: 300 },
        { date: "2025-09-21", water: 200 },
        { date: "2025-09-22", water: 180 },
        { date: "2025-09-23", water: 190 },
        { date: "2025-09-24", water: 180 },
        { date: "2025-09-25", water: 300 },
        { date: "2025-09-26", water: 280 },
        { date: "2025-09-27", water: 240 },
        { date: "2025-09-28", water: 200 },
        { date: "2025-09-29", water: 190 },
    ]);

    const [predictedLiveWater, setPredictedLiveWater] = useState([
        { date: "2025-09-20", water: 100 },
        { date: "2025-09-21", water: 50 },
        { date: "2025-09-22", water: 80 },
        { date: "2025-09-23", water: 90 },
        { date: "2025-09-24", water: 50 },
        { date: "2025-09-25", water: 180 },
        { date: "2025-09-26", water: 150 },
        { date: "2025-09-27", water: 100 },
        { date: "2025-09-28", water: 100 },
        { date: "2025-09-29", water: 90 },
    ]);

    const [newEntry, setNewEntry] = useState({ date: "", water: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewEntry({ ...newEntry, [name]: value });
    };

    const handleAddEntry = (e) => {
        e.preventDefault();
        if (!newEntry.date || !newEntry.water) return;

        const newLive = { date: newEntry.date, water: Number(newEntry.water) };
        setLiveWaterEntries([...liveWaterEntries, newLive]);
        setPredictedGrowthWater([
            ...predictedGrowthWater,
            { date: newEntry.date, water: Math.round(newLive.water * 1.2) },
        ]);
        setPredictedLiveWater([
            ...predictedLiveWater,
            { date: newEntry.date, water: Math.round(newLive.water * 0.8) },
        ]);

        setNewEntry({ date: "", water: "" });
    };

    const data = {
        labels: liveWaterEntries.map((entry) => entry.date),
        datasets: [
            {
                label: "Live Water (liters)",
                data: liveWaterEntries.map((entry) => entry.water),
                fill: false,
                borderColor: "green",
                tension: 0.3,
                pointRadius: 5,
            },
            {
                label: "Predicted Growth Water (liters)",
                data: predictedGrowthWater.map((entry) => entry.water),
                fill: false,
                borderColor: "blue",
                borderDash: [5, 5],
                tension: 0.3,
                pointRadius: 5,
            },
            {
                label: "Predicted Water to Live (liters)",
                data: predictedLiveWater.map((entry) => entry.water),
                fill: false,
                borderColor: "red",
                borderDash: [2, 2],
                tension: 0.3,
                pointRadius: 5,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: "top" },
            title: { display: true, text: "Water Usage & Predicted Water" },
        },
        scales: {
            y: {
                beginAtZero: true,
                title: { display: true, text: "Water (liters)" },
            },
            x: {
                title: { display: true, text: "Date" },
            },
        },
    };

    return (
        <div
            className="relative min-h-screen bg-fixed bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
        >
            {/* Overlay blur */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

            <div className="relative z-10 max-w-5xl mx-auto pt-20 space-y-10">
                <h1 className="text-4xl font-bold text-green-100 text-center drop-shadow-lg p-6">
                    💧 Farm Water Management
                </h1>

                <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 pt-10 space-y-8 transform -translate-y-10">
                    {/* Graph */}
                    <Line data={data} options={options} />

                    {/* Manual Entry */}
                    <div>
                        <h2 className="text-xl font-semibold text-green-700 mb-4">Add Water Entry</h2>
                        <form onSubmit={handleAddEntry} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                            <div>
                                <label className="block font-semibold mb-1">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={newEntry.date}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block font-semibold mb-1">Water Added (liters)</label>
                                <input
                                    type="number"
                                    name="water"
                                    value={newEntry.water}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
                                    placeholder="e.g. 200"
                                    required
                                />
                            </div>
                            <div>
                                <button
                                    type="submit"
                                    className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg transition-all duration-300"
                                >
                                    Add Entry
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Previous History Table */}
                    <div>
                        <h2 className="text-xl font-semibold text-green-700 mb-4">Previous Entries</h2>
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white rounded-xl shadow-sm">
                                <thead>
                                    <tr className="bg-green-100 text-green-700 font-semibold">
                                        <th className="py-2 px-4">Date</th>
                                        <th className="py-2 px-4">Live Water</th>
                                        <th className="py-2 px-4">Predicted Growth</th>
                                        <th className="py-2 px-4">Predicted to Live</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {liveWaterEntries.map((entry, index) => (
                                        <tr
                                            key={index}
                                            className={index % 2 === 0 ? "bg-green-50" : "bg-white"}
                                        >
                                            <td className="py-2 px-4">{entry.date}</td>
                                            <td className="py-2 px-4">{entry.water}</td>
                                            <td className="py-2 px-4">{predictedGrowthWater[index]?.water}</td>
                                            <td className="py-2 px-4">{predictedLiveWater[index]?.water}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    {/* Space for future Heatmap */}
                    <div className=" bg-gray-200 rounded-xl flex items-center justify-center overflow-hidden">
                        <img
                            src={waterMapImg}
                            alt="Water Heatmap"
                            className="w-96 h-full object-cover rounded-xl"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default WaterMap;
