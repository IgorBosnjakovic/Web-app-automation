import { expect, Page } from '@playwright/test';

export class AccessGroupsPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToAccessGroups() {
    await this.page.locator('a.nav-list__link .icon.icon-key').click();
    await this.page.locator('a.nav-list__link[routerlink="/access-group"]').click();
    await expect(this.page.locator('span.u-align-middle.u-inline-block', { hasText: 'Access groups' })).toBeVisible();
  }

  async clickAccessButton() {
    await this.page.locator('span.icon.icon-plus').click();
    await this.page.waitForTimeout(5000);    
  }

  async checkNewGroup() {
    await expect(this.page.locator('span', { hasText: 'New access group' })).toBeVisible();
  }

  async createDummyGroup(){
    await this.page.locator('span', { hasText: 'New access group' }).click();
    await this.page.fill('input[formcontrolname="name"]', 'Test template');
    await this.page.locator('button.c-btn.c-btn--regular[type="submit"]').click();
    await this.page.locator('button.c-btn.c-btn--regular.c-btn--outline', { hasText: 'OKAY' }).click();
    await expect(this.page.locator('span', { hasText: 'Test template' })).toBeVisible();
  }

  async deleteDummyGroup(){
    await this.page.locator('button.c-btn.c-btn--outline.c-btn--red.u-float-left', { hasText: 'Delete' }).click();
    await this.page.locator('button.c-btn.c-btn--regular', {hasText: 'YES'}).click(); 
    await expect(this.page.locator('span', { hasText: 'Test template' })).not.toBeVisible();
  }

}