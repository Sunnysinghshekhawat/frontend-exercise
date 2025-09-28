export interface PlayerScore {
  name: string;
  totalScore: number;
  gamesPlayed: number;
  bestTime: number;
  bestMoves: number;
}

export interface GameResult {
  name: string;
  time: number;
  moves: number;
  difficulty: string;
}

const LEADERBOARD_KEY = 'memoryGameLeaderboard';

export function calculateScore(time: number, moves: number, difficulty: string): number {
  const difficultyMultiplier = {
    '2x2': 1,
    '4x4': 2,
    '4x5': 3,
    '6x6': 4
  }[difficulty] || 1;

  const timeScore = Math.max(0, 300 - time); // Max 300 points for time
  const moveScore = Math.max(0, 100 - moves); // Max 100 points for moves
  
  return Math.round((timeScore + moveScore) * difficultyMultiplier);
}

export function saveScore(result: GameResult): void {
  const scores = getLeaderboard();
  const existingPlayer = scores.find(p => p.name.toLowerCase() === result.name.toLowerCase());
  
  const gameScore = calculateScore(result.time, result.moves, result.difficulty);
  
  if (existingPlayer) {
    existingPlayer.totalScore += gameScore;
    existingPlayer.gamesPlayed += 1;
    existingPlayer.bestTime = Math.min(existingPlayer.bestTime, result.time);
    existingPlayer.bestMoves = Math.min(existingPlayer.bestMoves, result.moves);
  } else {
    scores.push({
      name: result.name,
      totalScore: gameScore,
      gamesPlayed: 1,
      bestTime: result.time,
      bestMoves: result.moves
    });
  }
  
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores));
}

export function getLeaderboard(): PlayerScore[] {
  const stored = localStorage.getItem(LEADERBOARD_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getTopPlayers(limit: number = 10): PlayerScore[] {
  return getLeaderboard()
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, limit);
}