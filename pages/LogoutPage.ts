import { expect, Page } from '@playwright/test';

export class LogoutPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async logout() {
    await this.page.getByRole('link', { name: '' }).click();
    await this.page.getByText('Log out').click();
    await this.page.waitForTimeout(5000);
  }

  async verifyLogoutSuccess() {
    await expect(this.page.locator('.icon').first()).toBeVisible({ timeout: 5000 });
  }
}