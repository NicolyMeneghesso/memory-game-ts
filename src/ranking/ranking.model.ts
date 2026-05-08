export interface GameResult {
  date: Date;
  time: number;
  score: number;
}

export interface UserRanking {
  name: string;
  bestTime: number;
  bestScore: number;
  lastGames: GameResult[];
}