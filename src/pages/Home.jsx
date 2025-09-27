// src/pages/Home.jsx
import React, { useState } from "react";
import heroBg from "../assets/bg-farm.jpg";
import Chatbot from "./Chatbot"; // Import the chatbot component
import { FaCommentDots, FaTimes } from "react-icons/fa";

const Home = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-12 max-w-3xl">
        <span className="bg-green-900 text-yellow-300 px-4 py-1 rounded-full w-max mb-4 text-sm font-semibold">
          We are Producing Natural Products
        </span>

        <h1 className="text-white text-5xl font-extrabold leading-tight mb-4">
          IoT-Powered Smart & <span className="text-yellow-400">Sustainable </span>
          Irrigation 
        </h1>

        <p className="text-gray-200 text-lg mb-6">
          Our IoT-enabled system monitors soil moisture, temperature, and weather conditions in real time, predicts the optimal water threshold for crops, and ensures healthy growth automatically.
        </p>

        <div className="flex space-x-4">
          <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold">
            Discover More
          </button>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold">
            See All Service
          </button>
        </div>
      </div>

      {/* Chatbot Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg text-2xl flex items-center justify-center transition-all duration-300"
        >
          {chatOpen ? <FaTimes /> : <FaCommentDots />}
        </button>
      </div>

      {/* Chatbot Page */}
      {chatOpen && <Chatbot onClose={() => setChatOpen(false)} />}
    </div>
  );
};

export default Home;
