import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { generateBoard, TileType } from "../utils/generateBoard";
import Tile from "../components/Tile";
import { useTimer } from "../hooks/useTimer";
import { useSound } from "../hooks/useSound";
import Timer from "../components/Timer";

interface LocationState {
  name: string;
  rows: number;
  cols: number;
}

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { name, rows, cols } = location.state as LocationState;

  const [board, setBoard] = useState<TileType[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const time = useTimer(!gameOver);
  const { playFlipSound, playMatchSound, playWinSound } = useSound();

  useEffect(() => {
    setBoard(generateBoard(rows, cols));
  }, [rows, cols]);

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index)) return;

    playFlipSound();
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [i1, i2] = newFlipped;
      if (board[i1].image === board[i2].image) {
        playMatchSound();
        setBoard((prev) =>
          prev.map((tile, idx) =>
            idx === i1 || idx === i2 ? { ...tile, matched: true } : tile
          )
        );
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  useEffect(() => {
    if (board.length > 0 && board.every((t) => t.matched)) {
      setGameOver(true);
      playWinSound();
      setTimeout(() => {
        navigate("/end", { state: { name, time, moves, difficulty: `${rows}x${cols}` } });
      }, 1000);
    }
  }, [board, name, time, moves, navigate, playWinSound]);

  return (
    <div className="text-center max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">👋 Hello, {name}!</h2>
        <div className="flex justify-center items-center space-x-8 text-lg">
          <div className="flex items-center space-x-2">
            <span className="text-blue-600">⏱️</span>
            <Timer time={time} />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-green-600">🎯</span>
            <span className="font-semibold">Moves: {moves}</span>
          </div>
        </div>
      </div>

      <div
        className="grid gap-3 justify-center mx-auto"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          maxWidth: `${cols * 100}px`
        }}
      >
        {board.map((tile, index) => (
          <Tile
            key={tile.id}
            tile={tile}
            isFlipped={flipped.includes(index) || tile.matched}
            onClick={() => handleFlip(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default GamePage;
