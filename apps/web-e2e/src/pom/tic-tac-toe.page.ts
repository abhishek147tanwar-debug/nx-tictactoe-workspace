import { Page, Locator } from '@playwright/test';

export class TicTacToePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly gameStatus: Locator;
  readonly restartBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByTestId('game-heading');
    this.gameStatus = page.getByTestId('game-status');
    this.restartBtn = page.getByTestId('restart-button');
  }

  async goto() {
    await this.page.goto('/');
  }

  getCell(index: number): Locator {
    return this.page.getByTestId(`cell-${index}`);
  }

  async clickCell(index: number) {
    await this.getCell(index).click();
  }

  async clickRestart() {
    await this.restartBtn.click();
  }

  async getCurrentPlayer(): Promise<string | null> {
    const statusText = await this.gameStatus.textContent();
    if (statusText?.includes('Current Player')) {
      return statusText.split(':')[1].trim();
    }
    return null;
  }
}
