export const DEFAULT_API_PORT = 3333;

export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type BoardState = CellValue[]; // 9 cells array
export type GameStatus = 'idle' | 'playing' | 'won' | 'draw';

export interface Move {
  player: Player;
  index: number;
}

export interface GameState {
  board: BoardState;
  currentPlayer: Player;
  status: GameStatus;
  winner: Player | null;
  winningLine: number[] | null;
}
