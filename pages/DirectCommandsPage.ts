import { expect, Page } from '@playwright/test';

export class DirectCommandsPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToDirectCommands() {
    await this.page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
    await expect(this.page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
  }

  async selectDoorState(state: 'Unlock' | 'Managed' | 'Lock') {
    await this.page.getByLabel('Door', { exact: true }).getByText(state).click();
  }

  async verifyKeBinState(expectedState: string) {
    await this.page.getByRole('link', { name: 'Site logo' }).dblclick();
    await this.page.waitForTimeout(5000);
    await expect(this.page.getByText(expectedState)).toBeVisible();
  }

  async clickLightningIcon() {
    await this.page.locator('a.nav-list__link.notification-dropdown__trigger span.icon.icon-tunder').click();
  }
}
