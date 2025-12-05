export interface WordMagnetItem {
  id: string;
  text: string;
  isCorrectPosition?: boolean;
}

export interface GameState {
  isPaused: boolean;
  isGameOver: boolean;
  score: number;
}
