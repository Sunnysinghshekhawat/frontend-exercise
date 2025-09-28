import React from "react";
import { TileType } from "../utils/generateBoard";

interface TileProps {
  tile: TileType;
  isFlipped: boolean;
  onClick: () => void;
}

const Tile: React.FC<TileProps> = ({ tile, isFlipped, onClick }) => {
  return (
    <div
      className="w-20 h-20 sm:w-24 sm:h-24 cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={onClick}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
        }}
      >
        {/* Back side */}
        <div 
          className="absolute inset-0 bg-blue-500 flex items-center justify-center rounded-lg shadow-lg border-2 border-blue-600"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img src="/growy_logo.svg" alt="back" className="w-12 h-12" />
        </div>

        {/* Front side */}
        <div 
          className="absolute inset-0 bg-white flex items-center justify-center rounded-lg shadow-lg border-2 border-gray-300"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <img src={tile.image} alt="front" className="w-full h-full object-cover rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default Tile;
