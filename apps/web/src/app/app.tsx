import { useState } from 'react';
import {
  createInitialState,
  makeMove,
} from '@tic-tac-toe-monorepo/game-engine';
import { GameState } from '@tic-tac-toe-monorepo/shared-types';
import {
  AppContainer,
  Board,
  Cell,
  Typography,
  PlayerText,
  Button,
} from '@tic-tac-toe-monorepo/ui';

export function App() {
  const [gameState, setGameState] = useState<GameState>(createInitialState());

  const handleCellClick = (index: number) => {
    setGameState(makeMove(gameState, index));
  };

  const handleRestart = () => {
    setGameState(createInitialState());
  };

  return (
    <AppContainer>
      <Typography variant="h1" testId="game-heading">
        Tic-Tac-Toe
      </Typography>

      <Typography variant="status" testId="game-status">
        {gameState.status === 'playing' && (
          <>
            Current Player: <PlayerText player={gameState.currentPlayer} />
          </>
        )}
        {gameState.status === 'won' && (
          <Typography variant="winner">Winner: {gameState.winner}!</Typography>
        )}
        {gameState.status === 'draw' && (
          <Typography variant="winner" style={{ color: 'orange' }}>
            It's a Draw!
          </Typography>
        )}
      </Typography>

      <Board>
        {gameState.board.map((cell, index) => {
          const isWinningCell = gameState.winningLine?.includes(index);
          return (
            <Cell
              key={index}
              testId={`cell-${index}`}
              value={cell}
              isWinningCell={isWinningCell}
              disabled={gameState.status !== 'playing'}
              onClick={() => handleCellClick(index)}
            />
          );
        })}
      </Board>

      <Button testId="restart-button" onClick={handleRestart}>
        Restart Game
      </Button>
    </AppContainer>
  );
}

export default App;
