import { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { createInitialState } from '@tic-tac-toe-monorepo/game-engine';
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
  const urlParams = new URLSearchParams(window.location.search);
  const ROOM_ID = urlParams.get('room') || 'global-room';

  const [gameState, setGameState] = useState<GameState>(createInitialState());
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Connect to the Express API (running on 3333)
    const newSocket = io('http://localhost:3333');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      newSocket.emit('join_room', ROOM_ID);
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Listen for state updates broadcasted by the server
    newSocket.on('game_state_update', (newState: GameState) => {
      setGameState(newState);
    });

    return () => {
      newSocket.close();
    };
  }, [ROOM_ID]);

  const handleCellClick = (index: number) => {
    // Instead of computing locally, we emit the intent to the server!
    if (socket && isConnected) {
      socket.emit('make_move', { roomId: ROOM_ID, index });
    }
  };

  const handleRestart = () => {
    if (socket && isConnected) {
      socket.emit('restart_game', ROOM_ID);
    }
  };

  return (
    <AppContainer>
      <Typography variant="h1" testId="game-heading">
        Tic-Tac-Toe
      </Typography>

      <Typography variant="status" testId="game-status">
        {!isConnected ? (
          <span style={{ color: 'orange' }}>
            Connecting to Multiplayer Server...
          </span>
        ) : (
          <>
            {gameState.status === 'playing' && (
              <>
                Current Player: <PlayerText player={gameState.currentPlayer} />
              </>
            )}
            {gameState.status === 'won' && (
              <Typography variant="winner">
                Winner: {gameState.winner}!
              </Typography>
            )}
            {gameState.status === 'draw' && (
              <Typography variant="winner" style={{ color: 'orange' }}>
                It's a Draw!
              </Typography>
            )}
          </>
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
              disabled={gameState.status !== 'playing' || !isConnected}
              onClick={() => handleCellClick(index)}
            />
          );
        })}
      </Board>

      <Button
        testId="restart-button"
        onClick={handleRestart}
        disabled={!isConnected}
      >
        Restart Game
      </Button>
    </AppContainer>
  );
}

export default App;
