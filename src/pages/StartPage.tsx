import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const StartPage: React.FC = () => {
  const [name, setName] = useState("");
  const [size, setSize] = useState("4x4");
  const navigate = useNavigate();

  const handleStart = () => {
    if (!name) return alert("Please enter your name");

    const [rows, cols] = size.split("x").map(Number);

    navigate("/game", {
      state: { name, rows, cols },
    });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl text-center max-w-md w-full">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🧠 Memory Game</h1>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border-2 border-gray-300 p-3 rounded-lg w-full focus:border-blue-500 focus:outline-none transition-colors"
        />
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Choose Difficulty:</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border-2 border-gray-300 p-3 rounded-lg w-full focus:border-blue-500 focus:outline-none transition-colors"
          >
            <option value="2x2">Easy (2x2)</option>
            <option value="4x4">Medium (4x4)</option>
            <option value="4x5">Hard (4x5)</option>
            <option value="6x6">Expert (6x6)</option>
          </select>
        </div>
        
        <button
          onClick={handleStart}
          disabled={!name.trim() || !size}
          className={`px-8 py-3 rounded-lg font-semibold w-full transition-all duration-200 ${
            !name.trim() || !size
              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transform hover:scale-105'
          }`}
        >
          🚀 Start Game
        </button>
        
        <button
          onClick={() => navigate('/leaderboard')}
          className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 font-semibold w-full"
        >
          🏆 Leaderboard
        </button>
      </div>
    </div>
  );
};

export default StartPage;
