import { Page, expect } from '@playwright/test';

export class CardFilterRulesPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo() {
    await this.page.locator('li').filter({ hasText: 'Card filter rules' }).locator('a').first().click();
    await this.page.getByRole('link', { name: 'Card filter rules' }).click();
    await expect(this.page.getByText('Card filter', { exact: true })).toBeVisible();
  }

  async clickAddNewCardType() {
    await this.page.waitForTimeout(3000); // Avoid fixed waits, replace with waitForSelector if possible
    await this.page.click('a.popup-dropdown-trigger-add', { force: true });
    await this.page.waitForTimeout(3000);
  }

  async fillNewCardTypeForm() {
    await this.page.getByRole('link', { name: 'New card type' }).click();
    await this.page.getByLabel('Name').fill('Test');
    await this.page.getByLabel('Description').fill('For testing');
    await this.page.locator('a.nav-list__link > span.icon.icon-plus').click();
    await expect(this.page.locator('app-card-rule-form')).toContainText('New rule');
  }

  async editCardRule() {
    await this.page.locator('a.popup-dropdown-trigger-edit > span.icon.icon-edit').click();
    await this.page.fill('input[formcontrolname="ctr_name"]', 'For testing');
    await this.page.locator('button.c-btn.c-btn--regular', { hasText: 'Ok' }).nth(1).click();
  }

  async isNewCardTypeVisible(): Promise<boolean> {
    return this.page.isVisible('text="New card type"');
  }

  async saveCardType() {
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page.locator('#messagePopupLabel')).toContainText('Saved successfully');
    await this.page.getByRole('button', { name: 'OKAY' }).click();
  }

  async isCardTypeSaved(): Promise<boolean> {
    return this.page.getByRole('link', { name: 'Test' }).isVisible();
  }

  async deleteCardType(cardTypeName: string) {
    await this.page.locator('a', { hasText: cardTypeName }).click();
    await this.page.getByRole('button', { name: 'Delete' }).click();
    await this.page.getByRole('button', { name: 'Yes' }).click();
    await expect(this.page.locator('a', { hasText: cardTypeName })).toBeHidden();
  }
}
