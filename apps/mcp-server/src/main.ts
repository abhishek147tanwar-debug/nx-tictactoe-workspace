import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { GameRooms, toToolContent } from './game-rooms';

const rooms = new GameRooms();

const server = new McpServer({
  name: 'tic-tac-toe-mcp-server',
  version: '0.0.1',
});

server.registerTool(
  'get_state',
  {
    description: 'Get the current state of a tic-tac-toe game room',
    inputSchema: { roomId: z.string() },
  },
  async ({ roomId }) => toToolContent(rooms.getOrCreate(roomId)),
);

server.registerTool(
  'make_move',
  {
    description:
      'Play the current player at the given board index (0-8) in a tic-tac-toe game room',
    inputSchema: { roomId: z.string(), index: z.number().int().min(0).max(8) },
  },
  async ({ roomId, index }) => toToolContent(rooms.makeMove(roomId, index)),
);

server.registerTool(
  'restart_game',
  {
    description: 'Reset a tic-tac-toe game room to a fresh board',
    inputSchema: { roomId: z.string() },
  },
  async ({ roomId }) => toToolContent(rooms.restart(roomId)),
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('Fatal error starting tic-tac-toe MCP server:', err);
  process.exit(1);
});
