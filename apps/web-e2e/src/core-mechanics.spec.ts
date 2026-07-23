import { test, expect } from '@playwright/test';
import { TicTacToePage } from './pom/tic-tac-toe.page';

test.describe('Tic-Tac-Toe Core Mechanics', () => {
  let gamePage: TicTacToePage;

  test.beforeEach(async ({ page }) => {
    gamePage = new TicTacToePage(page);
    await gamePage.goto();
  });

  test('should load the initial state correctly @smoke', async () => {
    await expect(gamePage.heading).toHaveText('Tic-Tac-Toe');
    expect(await gamePage.getCurrentPlayer()).toBe('X');

    // Verify 9 empty buttons
    for (let i = 0; i < 9; i++) {
      await expect(gamePage.getCell(i)).toBeEmpty();
    }
  });

  test('should place X and O alternately on valid moves @regression @e2e', async () => {
    // X moves
    await gamePage.clickCell(0);
    await expect(gamePage.getCell(0)).toHaveText('X');
    expect(await gamePage.getCurrentPlayer()).toBe('O');

    // O moves
    await gamePage.clickCell(1);
    await expect(gamePage.getCell(1)).toHaveText('O');
    expect(await gamePage.getCurrentPlayer()).toBe('X');
  });

  test('should ignore clicks on already occupied cells @regression', async () => {
    // X moves
    await gamePage.clickCell(4);
    await expect(gamePage.getCell(4)).toHaveText('X');

    // Check that the cell is now disabled so it cannot be clicked again
    await expect(gamePage.getCell(4)).toBeDisabled();

    // Should still be X and still be O's turn
    await expect(gamePage.getCell(4)).toHaveText('X');
    expect(await gamePage.getCurrentPlayer()).toBe('O');
  });

  test('should restart the game mid-game @regression @e2e', async () => {
    await gamePage.clickCell(0);
    await gamePage.clickCell(1);

    await gamePage.clickRestart();

    await expect(gamePage.getCell(0)).toBeEmpty();
    await expect(gamePage.getCell(1)).toBeEmpty();
    expect(await gamePage.getCurrentPlayer()).toBe('X');
  });
});
