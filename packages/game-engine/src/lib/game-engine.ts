import {
  GameState,
  BoardState,
  Player,
  GameStatus,
} from '@tic-tac-toe-monorepo/shared-types';

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // Rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // Columns
  [0, 4, 8],
  [2, 4, 6], // Diagonals
];

export function createInitialState(): GameState {
  return {
    board: Array(9).fill(null),
    currentPlayer: 'X',
    status: 'playing',
    winner: null,
    winningLine: null,
  };
}

export function checkWinner(board: BoardState): {
  winner: Player | null;
  winningLine: number[] | null;
} {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a] as Player, winningLine: combo };
    }
  }
  return { winner: null, winningLine: null };
}

export function makeMove(state: GameState, index: number): GameState {
  // If game is over or cell is taken, return state unchanged
  if (state.status !== 'playing' || state.board[index] !== null) {
    return state;
  }

  const newBoard = [...state.board];
  newBoard[index] = state.currentPlayer;

  const { winner, winningLine } = checkWinner(newBoard);
  let newStatus: GameStatus = state.status;

  if (winner) {
    newStatus = 'won';
  } else if (!newBoard.includes(null)) {
    newStatus = 'draw';
  }

  return {
    board: newBoard,
    currentPlayer: state.currentPlayer === 'X' ? 'O' : 'X',
    status: newStatus,
    winner,
    winningLine,
  };
}
