import { Page, expect } from '@playwright/test';

export class UsersPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo() {
    await this.page.getByRole('link', { name: '' }).click(); // Navigate to user management
  }

  async addUser(username: string, password: string) {
    await this.page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = this.page.getByRole('dialog');

    await dialog.locator('#sec-input0').fill(username);
    await dialog.locator('#sec-input0').press('Tab');
    await this.page.getByPlaceholder('******').first().fill(password);
    await this.page.getByPlaceholder('******').nth(1).fill(password);

    // Select roles
    await this.page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await this.page.getByRole('combobox').click();
    await this.page.getByRole('treeitem', { name: 'Technician' }).click();

    // Save user
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async addUserF(username: string, password: string) {
    await this.page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = this.page.getByRole('dialog');

    await dialog.locator('#sec-input0').fill(username);
    await dialog.locator('#sec-input0').press('Tab');
    await this.page.getByPlaceholder('******').first().fill(password);
    await this.page.getByPlaceholder('******').nth(1).fill(password);
    await this.page.getByText('Enabled').nth(2).click();

    // Select roles
    await this.page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await this.page.getByRole('combobox').click();
    await this.page.getByRole('treeitem', { name: 'Technician' }).click();

    // Save user
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async addUser2F(username: string, password: string) {
    await this.page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = this.page.getByRole('dialog');

    await dialog.locator('#sec-input0').fill(username);
    await dialog.locator('#sec-input0').press('Tab');
    await this.page.getByPlaceholder('******').first().fill(password);
    await this.page.getByPlaceholder('******').nth(1).fill(password);
    await this.page.waitForTimeout(3000);
    await this.page.getByText('Enabled').nth(2).click();// Click first checkbox
    await this.page.waitForTimeout(3000); // Wait for UI update
    await this.page.getByText('Enabled').nth(2).click(); // Now click the second checkbox when it changes order in list
    await this.page.waitForTimeout(3000);

    // Select roles
    await this.page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await this.page.getByRole('combobox').click();
    await this.page.getByRole('treeitem', { name: 'Technician' }).click();

    // Save user
    await this.page.getByRole('button', { name: 'Save' }).click();
  }

  async verifyUserAdded(username: string) {
    await expect(this.page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
    await this.page.getByRole('button', { name: 'OKAY' }).click();
    await expect(this.page.getByRole('link', { name: username })).toBeVisible();
  }

  async deleteUser(username: string) {
    await expect(this.page.getByRole('link', { name: username })).toBeVisible();
    await this.page.locator('span', { hasText: username }).click();
    await this.page.getByRole('button', { name: 'Delete' }).click();
    await this.page.getByRole('button', { name: 'Yes' }).click();
    await expect(this.page.getByRole('link', { name: username })).not.toBeVisible();
  }

  async verifyPasswordChangeNotVisible() {
    await expect(this.page.locator('button:has-text("Change")')).not.toBeVisible();
}

  async openUserDetails(username: string) {
    await this.page.getByRole('link', { name: `Te ${username}` }).click();
}

async changeUserPassword(username: string, oldPassword: string, newPassword: string) {
  // Open user details
  await this.page.getByRole('link', { name: `Te ${username}` }).click();
  
  // Click the "Change" button
  await this.page.getByRole('button', { name: 'Change' }).click();

  // Fill in the password fields
  await this.page.getByPlaceholder('******').first().fill(oldPassword);
  await this.page.getByPlaceholder('******').nth(1).fill(newPassword);
  await this.page.getByPlaceholder('******').nth(2).fill(newPassword);

  // Click the save button in the dialog
  await this.page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();

  // Confirm success message
  await this.page.getByRole('button', { name: 'OKAY' }).click();
}

async editUserDetails(username: string, firstName: string, lastName: string, email: string, phone: string, company: string, industry: string, confirmPassword: string) {
  // Open the user details page
  await this.page.getByRole('link', { name: `Te ${username}` }).click();

  // Fill user details
  await this.page.getByLabel(`Te ${username}`).locator('#first-name-input').fill(firstName);
  await this.page.getByLabel(`Te ${username}`).locator('#sec-input3').fill(lastName);
  await this.page.getByLabel(`Te ${username}`).locator('#email-address-input').fill(email);
  await this.page.getByLabel(`Te ${username}`).locator('#sec-input33').fill(phone);
  await this.page.getByLabel(`Te ${username}`).locator('#company-name-input').fill(company);
  await this.page.getByLabel(`Te ${username}`).locator('#sec-input34').fill(industry);

  // Save changes
  await this.page.getByRole('button', { name: 'Save' }).click();

  // Confirm password for saving changes
  await this.page.getByPlaceholder('******').fill(confirmPassword);
  await this.page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();

  // Confirm success message
  await this.page.getByRole('button', { name: 'OKAY' }).click();
}

async verifyUserDetails(username: string, firstName: string, lastName: string, email: string, phone: string, company: string, industry: string) {
  // Open the user details page
  await this.page.getByRole('link', { name: `JD ${username}` }).click();

  // Verify fields are visible and contain expected values
  await expect(this.page.getByLabel(`JD ${username}`).locator('#first-name-input')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#first-name-input')).toHaveValue(firstName);

  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input3')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input3')).toHaveValue(lastName);

  await expect(this.page.getByLabel(`JD ${username}`).locator('#email-address-input')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#email-address-input')).toHaveValue(email);

  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input33')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input33')).toHaveValue(phone);

  await expect(this.page.getByLabel(`JD ${username}`).locator('#company-name-input')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#company-name-input')).toHaveValue(company);

  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input34')).toBeVisible();
  await expect(this.page.getByLabel(`JD ${username}`).locator('#sec-input34')).toHaveValue(industry);
}

 


}
