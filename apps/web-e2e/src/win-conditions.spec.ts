import { test, expect } from '@playwright/test';
import { TicTacToePage } from './pom/tic-tac-toe.page';

const WINNING_LINES = [
  { name: 'Top Row', line: [0, 1, 2] },
  { name: 'Middle Row', line: [3, 4, 5] },
  { name: 'Bottom Row', line: [6, 7, 8] },
  { name: 'Left Column', line: [0, 3, 6] },
  { name: 'Middle Column', line: [1, 4, 7] },
  { name: 'Right Column', line: [2, 5, 8] },
  { name: 'Diagonal 1', line: [0, 4, 8] },
  { name: 'Diagonal 2', line: [2, 4, 6] },
];

function pickSafeMove3(safeForX: number[]) {
  const isWin = WINNING_LINES.some((w) =>
    w.line.every((c) => [safeForX[0], safeForX[1], safeForX[2]].includes(c)),
  );
  return isWin ? safeForX[3] : safeForX[2];
}

test.describe('Tic-Tac-Toe Win Conditions', () => {
  let gamePage: TicTacToePage;

  test.beforeEach(async ({ page }) => {
    gamePage = new TicTacToePage(page);
    await gamePage.goto();
  });

  for (const { name, line } of WINNING_LINES) {
    test(`Player X should win on ${name} @regression @e2e`, async () => {
      // Find safe cells for O to play (any cells not in the winning line)
      const safeForO = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
        (c) => !line.includes(c),
      );

      // X: line[0], O: safe[0], X: line[1], O: safe[1], X: line[2]
      await gamePage.clickCell(line[0]);
      await gamePage.clickCell(safeForO[0]);
      await gamePage.clickCell(line[1]);
      await gamePage.clickCell(safeForO[1]);
      await gamePage.clickCell(line[2]);

      await expect(gamePage.gameStatus).toContainText('Winner: X!');

      // Verify game is locked
      await expect(gamePage.getCell(safeForO[2])).toBeDisabled();
    });

    test(`Player O should win on ${name} @regression`, async () => {
      const safeForX = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
        (c) => !line.includes(c),
      );

      // Ensure X doesn't accidentally win with its 3 filler moves
      const safeMove3 = pickSafeMove3(safeForX);

      // X: safe[0], O: line[0], X: safe[1], O: line[1], X: safeMove3, O: line[2]
      await gamePage.clickCell(safeForX[0]);
      await gamePage.clickCell(line[0]);
      await gamePage.clickCell(safeForX[1]);
      await gamePage.clickCell(line[1]);
      await gamePage.clickCell(safeMove3);
      await gamePage.clickCell(line[2]);

      await expect(gamePage.gameStatus).toContainText('Winner: O!');
    });
  }

  test('Game should end in a draw @regression @e2e', async () => {
    // Sequence resulting in a draw
    const moves = [0, 1, 2, 4, 5, 3, 6, 8, 7];
    for (const move of moves) {
      await gamePage.clickCell(move);
    }

    await expect(gamePage.gameStatus).toHaveText("It's a Draw!");
  });
});
