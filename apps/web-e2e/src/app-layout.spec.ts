import { test, expect } from '@playwright/test';
import { TicTacToePage } from './pom/tic-tac-toe.page';

test.describe('Tic-Tac-Toe App Layout', () => {
  let gamePage: TicTacToePage;

  test.beforeEach(async ({ page }) => {
    gamePage = new TicTacToePage(page);
    await gamePage.goto();
  });

  test('should display the correct layout structure and styles @smoke @e2e', async () => {
    await expect(gamePage.heading).toHaveText('Tic-Tac-Toe');
    await expect(gamePage.heading).toHaveCSS('color', 'rgb(248, 250, 252)'); // var(--text-main)

    await expect(gamePage.restartBtn).toBeVisible();
    await expect(gamePage.restartBtn).toHaveCSS('color', 'rgb(255, 255, 255)'); // white
  });
});
