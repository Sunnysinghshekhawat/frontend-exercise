import React, { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { saveScore, calculateScore } from "../utils/leaderboard";

interface LocationState {
  name: string;
  time: number;
  moves: number;
  difficulty: string;
}

const EndPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name, time, moves, difficulty } = location.state as LocationState;
  const [score, setScore] = useState(0);
  const savedRef = useRef(false);

  useEffect(() => {
    if (!savedRef.current) {
      const gameScore = calculateScore(time, moves, difficulty);
      setScore(gameScore);
      saveScore({ name, time, moves, difficulty });
      savedRef.current = true;
    }
  }, [name, time, moves, difficulty]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const getPerformanceMessage = () => {
    if (moves <= 10) return "🏆 Perfect! Amazing memory!";
    if (moves <= 20) return "🎆 Excellent performance!";
    if (moves <= 30) return "😊 Good job!";
    return "💪 Keep practicing!";
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl text-center max-w-md w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">🎉 Congratulations!</h1>
        <h2 className="text-xl text-blue-600 font-semibold">{name}</h2>
      </div>
      
      <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
        <p className="text-lg font-medium text-gray-700">{getPerformanceMessage()}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">⏱️ Time:</span>
          <span className="font-mono text-lg font-bold text-blue-600">
            {minutes}:{seconds.toString().padStart(2, "0")}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">🎯 Moves:</span>
          <span className="font-bold text-lg text-green-600">{moves}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-600">⭐ Score:</span>
          <span className="font-bold text-lg text-purple-600">{score}</span>
        </div>
      </div>
      
      <div className="space-y-3">
        <button
          onClick={() => navigate("/leaderboard")}
          className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-8 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 font-semibold w-full"
        >
          🏆 View Leaderboard
        </button>
        
        <button
          onClick={() => navigate("/")}
          className="bg-gradient-to-r from-green-500 to-blue-600 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 font-semibold w-full"
        >
          🔄 Play Again
        </button>
      </div>
    </div>
  );
};

export default EndPage;
