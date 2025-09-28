import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getTopPlayers } from '../utils/leaderboard';

const LeaderboardPage: React.FC = () => {
  const navigate = useNavigate();
  const topPlayers = getTopPlayers();

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl text-center max-w-2xl w-full">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🏆 Leaderboard</h1>
      
      {topPlayers.length === 0 ? (
        <p className="text-gray-600 mb-6">No scores yet. Be the first to play!</p>
      ) : (
        <div className="mb-6">
          <div className="grid grid-cols-5 gap-2 font-bold text-sm text-gray-700 mb-2 border-b pb-2">
            <div>Rank</div>
            <div>Player</div>
            <div>Score</div>
            <div>Games</div>
            <div>Best Time</div>
          </div>
          {topPlayers.map((player, index) => (
            <div key={player.name} className="grid grid-cols-5 gap-2 py-2 border-b border-gray-100">
              <div className="font-bold">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `#${index + 1}`}
              </div>
              <div className="font-medium">{player.name}</div>
              <div className="text-blue-600 font-bold">{player.totalScore}</div>
              <div>{player.gamesPlayed}</div>
              <div>{Math.floor(player.bestTime / 60)}:{(player.bestTime % 60).toString().padStart(2, '0')}</div>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={() => navigate('/')}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 font-semibold"
      >
        🏠 Back to Home
      </button>
    </div>
  );
};

export default LeaderboardPage;