import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import {
  createInitialState,
  makeMove,
} from '@tic-tac-toe-monorepo/game-engine';
import {
  DEFAULT_API_PORT,
  GameState,
} from '@tic-tac-toe-monorepo/shared-types';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*', // For POC, allow any origin
  },
});

// In-memory store for game rooms
const rooms = new Map<string, GameState>();

io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Client requests to join a specific room
  socket.on('join_room', (roomId: string) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);

    if (!rooms.has(roomId)) {
      rooms.set(roomId, createInitialState());
    }

    // Send the current game state to the player who just joined
    socket.emit('game_state_update', rooms.get(roomId));
  });

  // Client makes a move
  socket.on(
    'make_move',
    ({ roomId, index }: { roomId: string; index: number }) => {
      const currentState = rooms.get(roomId);
      if (!currentState) return;

      // Utilize our shared game-engine library!
      const newState = makeMove(currentState, index);
      rooms.set(roomId, newState);

      // Broadcast the new state to EVERYONE in the room
      io.to(roomId).emit('game_state_update', newState);
    },
  );

  // Client restarts the game
  socket.on('restart_game', (roomId: string) => {
    if (rooms.has(roomId)) {
      const newState = createInitialState();
      rooms.set(roomId, newState);
      io.to(roomId).emit('game_state_update', newState);
    }
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to Tic-Tac-Toe API!' });
});

const port = process.env.PORT || DEFAULT_API_PORT;
httpServer.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
