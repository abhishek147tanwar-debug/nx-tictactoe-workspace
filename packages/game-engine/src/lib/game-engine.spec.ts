import { createInitialState, makeMove } from './game-engine';
import { expect, describe, it } from 'vitest';

describe('gameEngine', () => {
  it('should create initial state', () => {
    const state = createInitialState();
    expect(state.status).toBe('playing');
    expect(state.currentPlayer).toBe('X');
    expect(state.board.every((cell) => cell === null)).toBe(true);
  });

  it('should alternate players', () => {
    let state = createInitialState();
    state = makeMove(state, 0);
    expect(state.currentPlayer).toBe('O');
    state = makeMove(state, 1);
    expect(state.currentPlayer).toBe('X');
  });

  it('should detect win', () => {
    let state = createInitialState();
    state = makeMove(state, 0); // X
    state = makeMove(state, 3); // O
    state = makeMove(state, 1); // X
    state = makeMove(state, 4); // O
    state = makeMove(state, 2); // X wins

    expect(state.status).toBe('won');
    expect(state.winner).toBe('X');
    expect(state.winningLine).toEqual([0, 1, 2]);
  });

  it('should verify watch mode works', () => {
    // This is just a dummy test to trigger Vitest watch mode
    expect(true).toBe(true);
  });
});
