import {
  createInitialState,
  makeMove,
} from '@tic-tac-toe-monorepo/game-engine';
import { GameState } from '@tic-tac-toe-monorepo/shared-types';

export class GameRooms {
  private rooms = new Map<string, GameState>();

  getOrCreate(roomId: string): GameState {
    let state = this.rooms.get(roomId);
    if (!state) {
      state = createInitialState();
      this.rooms.set(roomId, state);
    }
    return state;
  }

  makeMove(roomId: string, index: number): GameState {
    const newState = makeMove(this.getOrCreate(roomId), index);
    this.rooms.set(roomId, newState);
    return newState;
  }

  restart(roomId: string): GameState {
    const newState = createInitialState();
    this.rooms.set(roomId, newState);
    return newState;
  }
}

export function toToolContent(state: GameState) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(state) }],
  };
}
