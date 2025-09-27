// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FarmerInput from "./pages/FarmerInput";
import WaterMap from "./pages/WaterMap";
import Rain from "./pages/Rain";
import Resources from "./pages/Resources";
import Navbar from "./components/Navbar"; // import Navbar
import Health from "./pages/CropIntelligence"; // import Navbar
import './App.css'

function App() {
  return (
    <>
      {/* Navbar appears on all pages */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/farmer" element={<FarmerInput />} />
        <Route path="/health" element={<Health />} />
        <Route path="/watermap" element={<WaterMap />} />
        <Route path="/rain" element={<Rain />} />
        <Route path="/resource" element={<Resources />} />
      </Routes>
    </>
  );
}

export default App;
