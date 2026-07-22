import { useState } from 'react';
import {
  createInitialState,
  makeMove,
} from '@tic-tac-toe-monorepo/game-engine';
import { GameState } from '@tic-tac-toe-monorepo/shared-types';

export function App() {
  const [gameState, setGameState] = useState<GameState>(createInitialState());

  const handleCellClick = (index: number) => {
    setGameState(makeMove(gameState, index));
  };

  const handleRestart = () => {
    setGameState(createInitialState());
  };

  return (
    <div
      style={{
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '50px',
      }}
    >
      <h1 style={{ color: '#333' }}>Tic-Tac-Toe</h1>

      <div style={{ marginBottom: '20px', fontSize: '1.2rem' }}>
        {gameState.status === 'playing' && (
          <p>
            Current Player: <strong>{gameState.currentPlayer}</strong>
          </p>
        )}
        {gameState.status === 'won' && (
          <p style={{ color: 'green', fontWeight: 'bold' }}>
            Winner: {gameState.winner}!
          </p>
        )}
        {gameState.status === 'draw' && (
          <p style={{ color: 'orange', fontWeight: 'bold' }}>It's a Draw!</p>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 100px)',
          gap: '5px',
          backgroundColor: '#444',
          padding: '5px',
          borderRadius: '5px',
        }}
      >
        {gameState.board.map((cell, index) => {
          const isWinningCell = gameState.winningLine?.includes(index);
          return (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              style={{
                width: '100px',
                height: '100px',
                fontSize: '3rem',
                fontWeight: 'bold',
                backgroundColor: isWinningCell ? '#8f8' : '#fff',
                border: 'none',
                cursor: cell ? 'default' : 'pointer',
                color: cell === 'X' ? '#e74c3c' : '#3498db',
              }}
              disabled={gameState.status !== 'playing' || cell !== null}
            >
              {cell}
            </button>
          );
        })}
      </div>

      <button
        onClick={handleRestart}
        style={{
          marginTop: '30px',
          padding: '10px 20px',
          fontSize: '1rem',
          backgroundColor: '#333',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Restart Game
      </button>
    </div>
  );
}

export default App;
