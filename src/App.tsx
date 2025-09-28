import React from 'react';
import logo from './logo.svg';
import { Routes, Route } from "react-router-dom"
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import EndPage from './pages/EndPage';
import LeaderboardPage from './pages/LeaderboardPage';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/end" element={<EndPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </div>
  );
}

export default App;
