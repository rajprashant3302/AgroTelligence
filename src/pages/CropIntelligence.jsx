// src/pages/DiseasePrediction.jsx
import React, { useState } from "react";
import heroBg from "../assets/bg-farm.jpg";
import cropImg from "../assets/cropImg.png"; // Default crop image

const CropIntelligence = () => {
  // Example disease prediction data
  const [prediction, setPrediction] = useState({
    symptoms: [
      "Long, grayish-green or tan lesions on leaves.",
      "Leaves may die prematurely."
    ],
    disease: "Northern Corn Leaf Blight",
    remedy: [
      "Remove infected leaves and debris.",
      "Rotate crops every season.",
      "Apply fungicide sprays like Mancozeb or Azoxystrobin early in the season."
    ]
  });

  const [uploadedImage, setUploadedImage] = useState(null); // Store uploaded image preview

  // Handle manual image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result); // Preview image
        // Call ML model API here if needed
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center py-20 px-4  sm:px-6 lg:px-8"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative max-w-5xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 flex flex-col gap-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-green-700 text-center">
          🌿 Crop Disease Predictor
        </h1>

        {/* Manual Upload Section */}
        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Left: Crop Image & Upload */}
          <div className="md:w-1/2 flex flex-col items-center">
            {/* Image Preview */}
            <img
              src={uploadedImage || cropImg}
              alt="Crop"
              className="rounded-2xl w-full h-64 object-cover shadow-lg mb-4"
            />

            {/* Choose File Button */}
            <label className="w-full">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="w-full bg-green-600 hover:bg-green-700 text-white text-center px-6 py-3 rounded-2xl font-bold shadow-lg cursor-pointer transition-all duration-300">
                Choose File
              </div>
            </label>
          </div>

          {/* Right: Prediction Info */}
          <div className="md:w-1/2 flex flex-col justify-center space-y-6 w-full">
            {/* Symptoms */}
            <div className="bg-red-50 rounded-xl p-6 shadow-inner">
              <h2 className="text-xl font-semibold text-red-700 mb-3">
                Symptoms:
              </h2>
              <ul className="list-disc list-inside text-gray-700 text-lg">
                {prediction.symptoms.map((symptom, index) => (
                  <li key={index}>{symptom}</li>
                ))}
              </ul>
            </div>

            {/* Predicted Disease */}
            <div className="bg-green-50 rounded-xl p-6 shadow-inner">
              <h2 className="text-xl font-semibold text-green-800 mb-3">
                Predicted Disease:
              </h2>
              <p className="text-gray-700 text-lg">{prediction.disease}</p>
            </div>

            {/* Recommended Remedy */}
            <div className="bg-yellow-50 rounded-xl p-6 shadow-inner">
              <h2 className="text-xl font-semibold text-yellow-800 mb-3">
                Recommended Remedy:
              </h2>
              <ul className="list-disc list-inside text-gray-700 text-lg">
                {prediction.remedy.map((remedy, index) => (
                  <li key={index}>{remedy}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropIntelligence;
