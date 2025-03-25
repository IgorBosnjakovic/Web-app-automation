import { expect, Page } from '@playwright/test';

export class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async login(username: string, password: string) {
    await this.page.fill('#username', username);
    await this.page.fill('input[type="password"]', password);
    await this.page.click('.c-btn.c-btn--regular');
  }

  async changePassword(currentPwd: string, newPwd: string) {
    await this.page.locator('input[autocomplete="current-password"]').fill(currentPwd);
    await this.page.locator('input[autocomplete="new-password"]').fill(newPwd);
    await this.page.locator('input[autocomplete="none"]').fill(newPwd);
    const saveButton = this.page.getByRole('button', { name: 'Save' });

    await expect(saveButton).toBeEnabled();
    await saveButton.click();
  }

  async verifyLoginSuccess() {
    const statusHeader = this.page.getByText('Status', { exact: true });
    await expect(statusHeader).toBeVisible({ timeout: 5000 });
  }
}
