import { GameRooms, toToolContent } from './game-rooms';

describe('GameRooms', () => {
  it('creates a fresh board the first time a room is requested', () => {
    const rooms = new GameRooms();
    const state = rooms.getOrCreate('room-1');
    expect(state.board).toEqual(Array(9).fill(null));
    expect(state.currentPlayer).toBe('X');
    expect(state.status).toBe('playing');
  });

  it('returns the same state on repeated getOrCreate calls', () => {
    const rooms = new GameRooms();
    rooms.makeMove('room-1', 0);
    const state = rooms.getOrCreate('room-1');
    expect(state.board[0]).toBe('X');
  });

  it('applies a move and flips the current player', () => {
    const rooms = new GameRooms();
    const state = rooms.makeMove('room-1', 4);
    expect(state.board[4]).toBe('X');
    expect(state.currentPlayer).toBe('O');
  });

  it('keeps separate state per room', () => {
    const rooms = new GameRooms();
    rooms.makeMove('room-1', 0);
    const other = rooms.getOrCreate('room-2');
    expect(other.board[0]).toBeNull();
  });

  it('detects a winner across moves', () => {
    const rooms = new GameRooms();
    rooms.makeMove('room-1', 0); // X
    rooms.makeMove('room-1', 3); // O
    rooms.makeMove('room-1', 1); // X
    rooms.makeMove('room-1', 4); // O
    const state = rooms.makeMove('room-1', 2); // X wins top row
    expect(state.status).toBe('won');
    expect(state.winner).toBe('X');
    expect(state.winningLine).toEqual([0, 1, 2]);
  });

  it('resets a room back to a fresh board', () => {
    const rooms = new GameRooms();
    rooms.makeMove('room-1', 0);
    const state = rooms.restart('room-1');
    expect(state.board).toEqual(Array(9).fill(null));
    expect(state.currentPlayer).toBe('X');
  });
});

describe('toToolContent', () => {
  it('wraps a game state as MCP tool text content', () => {
    const rooms = new GameRooms();
    const state = rooms.getOrCreate('room-1');
    const result = toToolContent(state);
    expect(result.content).toHaveLength(1);
    expect(result.content[0].type).toBe('text');
    expect(JSON.parse(result.content[0].text)).toEqual(state);
  });
});
