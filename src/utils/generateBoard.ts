export interface TileType {
  id: number;
  image: string;
  matched: boolean;
}

export function generateBoard(rows: number, cols: number): TileType[] {
  const totalTiles = rows * cols;
  if (totalTiles % 2 !== 0) {
    throw new Error("Board size must have an even number of tiles");
  }

  // Example images in public folder
  const images = [
    "/sample/plant01.jpg",
    "/sample/plant02.jpg",
    "/sample/plant03.jpg",
    "/sample/plant04.jpg",
    "/sample/plant05.jpg",
    "/sample/plant06.jpg",
    "/sample/plant07.jpg",
    "/sample/plant08.jpg",
    "/sample/plant01.jpg", // Reuse for larger grids
    "/sample/plant02.jpg",
    "/sample/plant03.jpg",
    "/sample/plant04.jpg",
    "/sample/plant05.jpg",
    "/sample/plant06.jpg",
    "/sample/plant07.jpg",
    "/sample/plant08.jpg",
    "/sample/plant01.jpg",
    "/sample/plant02.jpg",
  ];

  const neededPairs = totalTiles / 2;
  const chosenImages = images.slice(0, neededPairs);

  // Duplicate & shuffle
  const tiles: TileType[] = [...chosenImages, ...chosenImages].map(
    (img, index) => ({
      id: index,
      image: img,
      matched: false,
    })
  );

  // Shuffle
  return tiles.sort(() => Math.random() - 0.5);
}
