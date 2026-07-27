import { io, Socket } from 'socket.io-client';
import {
  DEFAULT_API_PORT,
  GameState,
} from '@tic-tac-toe-monorepo/shared-types';

describe('Tic-Tac-Toe WebSocket API', () => {
  let socket1: Socket;
  let socket2: Socket;
  const port = process.env.PORT || DEFAULT_API_PORT;
  const url = `http://localhost:${port}`;

  beforeAll((done) => {
    socket1 = io(url);
    socket2 = io(url);

    let connected = 0;
    const checkDone = () => {
      connected++;
      if (connected === 2) done();
    };

    socket1.on('connect', checkDone);
    socket2.on('connect', checkDone);
  });

  afterAll(() => {
    socket1.disconnect();
    socket2.disconnect();
  });

  it('should join a room and receive initial game state', (done) => {
    const roomId = `test-room-${Date.now()}-1`;
    socket1.on('game_state_update', (state: GameState) => {
      expect(state.board).toEqual([
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
      ]);
      expect(state.currentPlayer).toBe('X');
      expect(state.winner).toBeNull();
      expect(state.status).toBe('playing');
      socket1.off('game_state_update');
      done();
    });

    socket1.emit('join_room', roomId);
  });

  it('should process a move and broadcast updated state', (done) => {
    const roomId = `test-room-${Date.now()}-2`;
    socket1.emit('join_room', roomId);
    socket2.emit('join_room', roomId);

    let joined = 0;
    const onJoin = () => {
      joined++;
      if (joined === 2) {
        socket2.on('game_state_update', (state: GameState) => {
          expect(state.board[0]).toBe('X');
          expect(state.currentPlayer).toBe('O');
          socket1.off('game_state_update');
          socket2.off('game_state_update');
          done();
        });
        socket1.emit('make_move', { roomId, index: 0 });
      }
    };

    socket1.once('game_state_update', onJoin);
    socket2.once('game_state_update', onJoin);
  });

  it('should detect a win condition', (done) => {
    const roomId = `test-room-${Date.now()}-3`;
    socket1.emit('join_room', roomId);

    // Play sequence: X:0, O:1, X:3, O:4, X:6 -> X wins on left column
    const moves = [0, 1, 3, 4, 6];
    let currentMove = 0;

    socket1.on('game_state_update', (state: GameState) => {
      // Ignore the initial empty state broadcast upon joining
      if (state.board.every((cell) => cell === null)) {
        socket1.emit('make_move', { roomId, index: moves[currentMove++] });
        return;
      }

      if (currentMove < moves.length) {
        socket1.emit('make_move', { roomId, index: moves[currentMove++] });
      } else {
        expect(state.winner).toBe('X');
        expect(state.status).toBe('won');
        socket1.off('game_state_update');
        done();
      }
    });
  });

  it('should restart the game', (done) => {
    const roomId = `test-room-${Date.now()}-4`;
    socket1.emit('join_room', roomId);

    let hasMoved = false;

    socket1.on('game_state_update', (state: GameState) => {
      if (!hasMoved) {
        // Initial state received, make a move to dirty the board
        hasMoved = true;
        socket1.emit('make_move', { roomId, index: 0 });
      } else if (state.board[0] === 'X' && state.currentPlayer === 'O') {
        // Move processed, now restart
        socket1.emit('restart_game', roomId);
      } else if (state.board[0] === null && state.currentPlayer === 'X') {
        // Game restarted successfully
        socket1.off('game_state_update');
        done();
      }
    });
  });
});
