// src/pages/Chatbot.jsx
import React, { useState } from "react";
import { FaPaperPlane, FaMicrophone } from "react-icons/fa";

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I help you with your farm today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Thank you for your query! I am figuring it out.", sender: "bot" },
      ]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-0 right-8 w-96 h-[80vh] bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 font-semibold text-center flex justify-between items-center">
        <div className="bg-white text-green-700 rounded-full p-2 font-bold text-lg">🌱</div>
        AgroTelligence Assistant
        <button onClick={onClose} className="text-white text-3xl font-bold">
          ×
        </button>
      </div>

      {/* Chat Body */}
      {/* Chat Body */}
<div className="flex-1 p-4 overflow-y-auto flex flex-col space-y-2">
  {messages.map((msg, idx) => (
    <div
      key={idx}
      className={`p-2 rounded-xl max-w-[75%] break-words ${
        msg.sender === "bot"
          ? "bg-green-100 text-green-900 self-start"
          : "bg-green-600 text-white self-end"
      }`}
    >
      {msg.text}
    </div>
  ))}
</div>


      {/* Input */}
      <div className="flex items-center border-t border-gray-300 p-2 space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 p-3 outline-none rounded-2xl bg-gray-100"
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-all duration-300"
        >
          <FaPaperPlane />
        </button>
        <button
          onClick={() => alert("Voice recording feature coming soon!")}
          className="bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition-all duration-300"
        >
          <FaMicrophone />
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
