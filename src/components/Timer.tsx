import React from "react";

interface TimerProps {
  time: number;
}

const Timer: React.FC<TimerProps> = ({ time }) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return (
    <span className="font-mono text-lg font-bold text-blue-600">
      {minutes}:{seconds.toString().padStart(2, "0")}
    </span>
  );
};

export default Timer;
