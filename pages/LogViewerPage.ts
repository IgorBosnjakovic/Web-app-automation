import { expect, Page } from '@playwright/test';

export class LogViewerPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToLogViewer() {
    await this.page.locator('li').filter({ hasText: 'Log viewer SO Log viewer' }).locator('a').first().click();
    await this.page.getByRole('link', { name: 'Log viewer', exact: true }).click();
    await expect(this.page.getByRole('main').getByText('Log viewer')).toBeVisible();
  }

  async navigateToSOLogViewer() {
    await this.page.locator('li').filter({ hasText: 'Log viewer SO Log viewer' }).locator('a').first().click();
    await this.page.getByRole('link', { name: 'SO Log viewer' }).click();
    await expect(this.page.getByText('Security officer log viewer')).toBeVisible();
  }
}
