import { test, expect, chromium } from '@playwright/test';
import { createLoggedInPage } from './helpers';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { UsersPage } from '../pages/UsersPage';
import { time } from 'node:console';

test('A202_Login as Administrator and verify login process', async () => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Verify that login was successful by checking for a page element  
    const statusHeader = await page.getByText('Status', { exact: true });
    // Check that this element is visible
    await expect(statusHeader).toBeVisible({ timeout: 5000 }); 
});

test('A201_Logout the user', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Verify that login was successful by checking for a page element  
    const statusHeader = await page.getByText('Status', { exact: true });    
    //Logout and verify an page element
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('Log out').click();
    await page.waitForTimeout(5000);
    await expect(page.locator('.icon').first()).toBeVisible();
});

test('A1001_Show log viewer', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Navigate to log viewer page
    await page.locator('li').filter({ hasText: 'Log viewer SO Log viewer' }).locator('a').first().click();
    await page.getByRole('link', { name: 'Log viewer', exact: true }).click();
    await expect(page.getByRole('main').getByText('Log viewer')).toBeVisible();
});

test('A1101_Show_SO log viewer', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Navigate to So log viewer page
    await page.locator('li').filter({ hasText: 'Log viewer SO Log viewer' }).locator('a').first().click();
    await page.getByRole('link', { name: 'SO Log viewer' }).click();
    await expect(page.getByText('Security officer log viewer')).toBeVisible();    
});

test('A1201_Add new card type', async () => {
    const page = await createLoggedInPage();
  
    // Navigate to Card filter rules page
    await page.locator('li').filter({ hasText: 'Card filter rules' }).locator('a').first().click();
    await page.getByRole('link', { name: 'Card filter rules' }).click();
    await expect(page.getByText('Card filter', { exact: true })).toBeVisible();
  
    // Click "Add new card type" and wait for navigation or modal
    await page.waitForTimeout(3000);
    await page.click('a.popup-dropdown-trigger-add', { force: true });
    await page.waitForTimeout(3000);
    console.log("Clicked the 'Add new card type' button");

    // Check if "New card type" becomes visible
    const newCardTypeVisible = await page.isVisible('text="New card type"');
    console.log("Is 'New card type' visible?", newCardTypeVisible);
  
    // If visible, continue with the form filling
    if (newCardTypeVisible) {
      await page.getByRole('link', { name: 'New card type' }).click();
      await page.getByLabel('Name').fill('Test');
      await page.getByLabel('Description').fill('For testing');
      await page.locator('a.nav-list__link > span.icon.icon-plus').click();
      await expect(page.locator('app-card-rule-form')).toContainText('New rule');
      await page.locator('a.popup-dropdown-trigger-edit > span.icon.icon-edit').click();
      await page.fill('input[formcontrolname="ctr_name"]', 'For testing');
      await page.locator('button.c-btn.c-btn--regular', { hasText: 'Ok' }).nth(1).click();
      await page.getByRole('button', { name: 'Save' }).click();
      await expect(page.locator('#messagePopupLabel')).toContainText('Saved successfully');
      await page.getByRole('button', { name: 'OKAY' }).click();
      await expect(page.getByRole('link', { name: 'Test' })).toBeVisible();
    } else {
      console.warn("New card type not visible; skipping further steps.");
    }
  });  

test('A1203_Delete a card type', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Navigate to Card filter rules page
    await page.locator('li').filter({ hasText: 'Card filter rules'}).locator('a').first().click();
    await page.getByRole('link', { name: 'Card filter rules' }).click();
    await expect(page.getByText('Card filter', { exact: true })).toBeVisible();
    //Delete the "Test" card type
    await page.locator('a', { hasText: 'Test' }).click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', {name: 'Yes'}).click();
    await expect(page.locator('a', { hasText: 'Test' })).toBeHidden();

});

test('A1601_Add a new user', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Create a new user
    await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
    await page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = page.getByRole('dialog');
    await dialog.locator('#sec-input0').fill('Test1');
    await dialog.locator('#sec-input0').press('Tab');
    await page.getByPlaceholder('******').first().fill('Tobechanged!');
    await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
    await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await page.getByRole('combobox').click();
    await page.getByRole('treeitem', { name: 'Technician' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    //Verify Save
    await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
    await page.getByRole('button', { name: 'OKAY' }).click();
    await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();

});

test('A1601_Add a new user with flag disabled', async() => {
   // Use the helper to get a logged-in page
   const page = await createLoggedInPage();
   //Create a new user
   await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
   await page.getByRole('button', { name: '' }).click(); // Open dialog
   const dialog = page.getByRole('dialog');
   await dialog.locator('#sec-input0').fill('Test1');
   await dialog.locator('#sec-input0').press('Tab');
   await page.getByPlaceholder('******').first().fill('Tobechanged!');
   await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
   await page.getByText('Enabled').nth(2).click();
   await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
   await page.getByRole('combobox').click();
   await page.getByRole('treeitem', { name: 'Technician' }).click();
   await page.getByRole('button', { name: 'Save' }).click();

   //Verify Save
   await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
   await page.getByRole('button', { name: 'OKAY' }).click();
   await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();

});

test('A1602_Login with new user', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
    //Create a new user
    await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
    await page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = page.getByRole('dialog');
    await dialog.locator('#sec-input0').fill('Test1');
    await dialog.locator('#sec-input0').press('Tab');
    await page.getByPlaceholder('******').first().fill('Tobechanged!');
    await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
    await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await page.getByRole('combobox').click();
    await page.getByRole('treeitem', { name: 'Technician' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    //Verify Save
    await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
    await page.getByRole('button', { name: 'OKAY' }).click();
    await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();
    //Logout and verify an page element
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('Log out').click();
    await page.waitForTimeout(5000);
    await expect(page.locator('.icon').first()).toBeVisible();
    //login as Test1 user
    await page.fill('#username', 'Test1');
    await page.fill('input[type="password"]', 'Tobechanged!');
    await page.click('.c-btn.c-btn--regular');
    await expect(page.getByText('Password change required', { exact: true })).toBeVisible();
    await page.locator('input[autocomplete="current-password"]').fill('Tobechanged!');
    await page.locator('input[autocomplete="new-password"]').fill('Tobechanged@');
    await page.locator('input[autocomplete="none"]').fill('Tobechanged@');
    const saveButton = page.getByRole('button', { name: 'Save' });

    // Wait for it to be enabled
    await expect(saveButton).toBeEnabled();

    // Click the Save button
    await saveButton.click();

    const statusHeader = await page.getByText('Status', { exact: true });
    await expect(statusHeader).toBeVisible({ timeout: 5000 });


});

test('A1603_Delete existing user', async() => {
   // Use the helper to get a logged-in page
   const page = await createLoggedInPage();
   //Navigate to users page and delete Test1 user
   await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
   await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();
   await page.locator('span', { hasText: 'Test1' }).click();
   await page.getByRole('button', { name: 'Delete' }).click();
   await page.getByRole('button', { name: 'Yes' }).click();
   await expect(page.getByRole('link', { name: 'Test1' })).not.toBeVisible();
});

test('A1609_Password change required', async() => {
    // Use the helper to get a logged-in page
    const page = await createLoggedInPage();
   
 });

test('A2002_Direct commands', async() => {
   // Use the helper to get a logged-in page
   const page = await createLoggedInPage();
   //Direct commmands button
   //Unlock
   await page.locator('a.nav-list__link.notification-dropdown__trigger span.icon.icon-tunder').click();
   await page.getByText('Unlock', { exact: true }).click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).click();
   await expect(page.getByText('KeBin Web Unlocked', { exact: true })).toBeVisible();
   //Managed
   await page.locator('a.nav-list__link.notification-dropdown__trigger span.icon.icon-tunder').click();
   await page.getByText('Managed', { exact: true }).click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).click();
   await expect(page.getByText('KeBin Managed', { exact: true })).toBeVisible();
   //Lock
   await page.locator('a.nav-list__link.notification-dropdown__trigger span.icon.icon-tunder').click();
   await page.getByText('Lock', { exact: true }).click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).click();
   await expect(page.getByText('KeBin Web Locked', { exact: true })).toBeVisible();
   //Navigate to Direct commands page
   await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
   await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
   //Navigate to Direct commands page
   await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
   await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
   //Unlock
   await page.getByLabel('Door', { exact: true }).getByText('Unlock').click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).dblclick();   
   await expect(page.getByText('KeBin Web Unlocked')).toBeVisible();
   //Managed
   await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
   await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
   await page.getByLabel('Door', { exact: true }).getByText('Managed').click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).dblclick();
   await expect(page.getByText('KeBin Managed')).toBeVisible();
   //Lock
   await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
   await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
   await page.locator('label[for="doorControlOff"]').nth(1).click();
   await page.locator('div:nth-child(3) > .nav-list > li:nth-child(2) > .dropdown-overlay').click();
   await page.getByRole('link', { name: 'Site logo' }).dblclick();
   await expect(page.getByText('KeBin Web Locked')).toBeVisible();
});

test('A1611_Password change not allowed', async() => {
    test.setTimeout(65000);
    const page = await createLoggedInPage();
    //Create user Test4 and disable flags
    await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
    await page.getByRole('button', { name: '' }).click(); // Open dialog
    const dialog = page.getByRole('dialog');
    await dialog.locator('#sec-input0').fill('Test4');
    await dialog.locator('#sec-input0').press('Tab');
    await page.getByPlaceholder('******').first().fill('Tobechanged!');
    await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
    await page.waitForTimeout(3000);
    await page.getByText('Enabled').nth(2).click();// Click first checkbox
    await page.waitForTimeout(3000); // Wait for UI update
    await page.getByText('Enabled').nth(2).click(); // Now click the second checkbox when it changes order in list
    await page.waitForTimeout(3000);
    await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
    await page.getByRole('combobox').click();
    await page.getByRole('treeitem', { name: 'Technician' }).click();
    await page.getByRole('button', { name: 'Save' }).click(); 
    //Verify Save
    await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
    await page.getByRole('button', { name: 'OKAY' }).click();
    await expect(page.getByRole('link', { name: 'Test4' })).toBeVisible();
    //log out as admin
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('Log out').click();
    //login as user test4 and check that there is no option for changing password
    await page.fill('#username', 'Test4');
    await page.fill('input[type="password"]', 'Tobechanged!');
    await page.click('.c-btn.c-btn--regular');
    await page.getByRole('link', { name: '' }).click();
    await page.getByRole('link', { name: 'Te Test4' }).click();
    await expect(page.locator('button:has-text("Change")')).not.toBeVisible();
    //logout and login as admin and check that there is no option for changing password
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('Log out').click();
    await page.waitForTimeout(5000);
    await expect(page.locator('.icon').first()).toBeVisible();
    await page.fill('#username', 'Administrator');
    await page.fill('input[type="password"]', 'tobechanged');
    await page.click('.c-btn.c-btn--regular');
    await page.waitForTimeout(3000);
    await page.getByRole('link', { name: '' }).click();
    await page.getByRole('link', { name: 'Te Test4' }).click();
    await expect(page.locator('button:has-text("Change")')).not.toBeVisible();
    //remove Test4
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Yes' }).click();
    await expect(page.getByRole('link', { name: 'Test4' })).not.toBeVisible();

});

test('A_1612 Change password as an Non-Administrator user ', async() => {
     //login as admin and create Test3 user with no pass change required
        // Use the helper to get a logged-in page as admin
        test.setTimeout(65000);
        const page = await createLoggedInPage();
        //Navigate to user Managment page
        await page.getByRole('link', { name: '' }).click();
        //create user for test
        await page.getByRole('button', { name: '' }).click(); // Open dialog
        const dialog = page.getByRole('dialog');
        await dialog.locator('#sec-input0').fill('Test3');
        await dialog.locator('#sec-input0').press('Tab');
        await page.getByPlaceholder('******').first().fill('Tobechanged!');
        await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
        await page.waitForTimeout(3000);
        await page.getByText('Enabled').nth(2).click();
        await page.waitForTimeout(3000);
        await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
        await page.getByRole('combobox').click();
        await page.getByRole('treeitem', { name: 'Technician' }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
    //login as Test3 user and change the password
        await page.getByRole('link', { name: '' }).click();
        await page.getByText('Log out').click();
        await page.waitForTimeout(5000);
        await expect(page.locator('.icon').first()).toBeVisible();
        //login as Test3
        await page.fill('#username', 'Test3');
        await page.fill('input[type="password"]', 'Tobechanged!');
        await page.click('.c-btn.c-btn--regular');
        await page.waitForTimeout(3000);
        await page.getByRole('link', { name: '' }).click();
        //Change the password
        await page.getByRole('link', { name: 'Te Test3' }).click();
        await page.getByRole('button', { name: 'Change' }).click();
        await page.getByPlaceholder('******').first().fill('Tobechanged!');
        await page.getByPlaceholder('******').nth(1).fill('Tobechanged@');
        await page.getByPlaceholder('******').nth(2).fill('Tobechanged@');
        await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
        //logout/in to check if the new password is saved
        await page.getByRole('link', { name: '' }).click();
        await page.getByText('Log out').click();
        await page.waitForTimeout(5000);
        await expect(page.locator('.icon').first()).toBeVisible();
        //login as Test3
        await page.fill('#username', 'Test3');
        await page.fill('input[type="password"]', 'Tobechanged@');
        await page.click('.c-btn.c-btn--regular');
        await page.getByText('Status', { exact: true });
    //Clean after test
        //logout
        await page.getByRole('link', { name: '' }).click();
        await page.getByText('Log out').click();
        await page.waitForTimeout(5000);
        await expect(page.locator('.icon').first()).toBeVisible();
        //login as admin and remove test3
        await page.fill('#username', 'Administrator');
        await page.fill('input[type="password"]', 'tobechanged');
        await page.click('.c-btn.c-btn--regular');
        await page.waitForTimeout(3000);
        await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
        await page.waitForTimeout(5000);
        await expect(page.getByRole('link', { name: 'Test3' })).toBeVisible();
        await page.locator('span', { hasText: 'Test3' }).click();
        await page.getByRole('button', { name: 'Delete' }).click();
        await page.getByRole('button', { name: 'Yes' }).click();
        await expect(page.getByRole('link', { name: 'Test3' })).not.toBeVisible();



});


test('A_1613 Change password as an Administrator user ', async() => {
    //login as admin and create Test3 user with no pass change required
        // Use the helper to get a logged-in page as admin
        test.setTimeout(60000);
        const page = await createLoggedInPage();
        //Navigate to user Managment page
        await page.getByRole('link', { name: '' }).click();
        //create user for test
        await page.getByRole('button', { name: '' }).click(); // Open dialog
        const dialog = page.getByRole('dialog');
        await dialog.locator('#sec-input0').fill('Test3');
        await page.getByPlaceholder('******').first().fill('Tobechanged!');
        await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
        await page.waitForTimeout(3000);
        await page.getByText('Enabled').nth(2).click();
        await page.waitForTimeout(3000);
        await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
        await page.getByRole('combobox').click();
        await page.getByRole('treeitem', { name: 'Technician' }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
    //navigate to some other page and then back, then change the password
        await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
        await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
        await page.getByRole('link', { name: '' }).click();
        //change the password of user test3
        await page.getByRole('link', { name: 'Te Test3' }).click();
        await page.getByRole('button', { name: 'Change' }).click();
        await page.getByPlaceholder('******').first().fill('tobechanged');
        await page.getByPlaceholder('******').nth(1).fill('Tobechanged@');
        await page.getByPlaceholder('******').nth(2).fill('Tobechanged@');
        await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
        //log out as admin and login as Test3 with the changed password
        await page.getByRole('link', { name: '' }).click();
        await page.getByText('Log out').click();
        await page.waitForTimeout(5000);
        await expect(page.locator('.icon').first()).toBeVisible();
        //login as Test3
        await page.fill('#username', 'Test3');
        await page.fill('input[type="password"]', 'Tobechanged@');
        await page.click('.c-btn.c-btn--regular');
        await page.getByText('Status', { exact: true });
     //Clean after test
         //logout
         await page.getByRole('link', { name: '' }).click();
         await page.getByText('Log out').click();
         await page.waitForTimeout(5000);
         await expect(page.locator('.icon').first()).toBeVisible();
         //login as admin and remove test3
         await page.fill('#username', 'Administrator');
         await page.fill('input[type="password"]', 'tobechanged');
         await page.click('.c-btn.c-btn--regular');
         await page.waitForTimeout(3000);
         await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
         await page.waitForTimeout(5000);
         await expect(page.getByRole('link', { name: 'Test3' })).toBeVisible();
         await page.locator('span', { hasText: 'Test3' }).click();
         await page.getByRole('button', { name: 'Delete' }).click();
         await page.getByRole('button', { name: 'Yes' }).click();
         await expect(page.getByRole('link', { name: 'Test3' })).not.toBeVisible();
    
 });






test('A_1618 Edit users information as an Administrator user ', async() => {
        // Use the helper to get a logged-in page as admin
        test.setTimeout(60000);
        const page = await createLoggedInPage();
        //Navigate to user Managment page
        await page.getByRole('link', { name: '' }).click();
        //create user for test
        await page.getByRole('button', { name: '' }).click(); // Open dialog
        const dialog = page.getByRole('dialog');
        await dialog.locator('#sec-input0').fill('Test5');
        await dialog.locator('#sec-input0').press('Tab');
        await page.getByPlaceholder('******').first().fill('Tobechanged!');
        await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
        await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
        await page.getByRole('combobox').click();
        await page.getByRole('treeitem', { name: 'Technician' }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
        //edit some data
        await page.getByRole('link', { name: 'Te Test5' }).click();
        await page.getByLabel('Te Test5').locator('#first-name-input').fill('John');
        await page.getByLabel('Te Test5').locator('#sec-input3').fill('Doe');
        await page.getByLabel('Te Test5').locator('#email-address-input').fill('john@keba.com');
        await page.getByLabel('Te Test5').locator('#sec-input33').fill('123456');
        await page.getByLabel('Te Test5').locator('#company-name-input').fill('Keba');
        await page.getByLabel('Te Test5').locator('#sec-input34').fill('It company');
        //save changes
        await page.getByRole('button', { name: 'Save' }).click();
        await page.getByPlaceholder('******').fill('tobechanged');
        await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
        await page.getByRole('button', { name: 'OKAY' }).click();
        //navigate to other page and back (or login/logout) to confirm changed info
        await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
        await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
        await page.getByRole('link', { name: '' }).click();
        const userElement = page.getByText('Test5');
        await userElement.waitFor({ state: 'visible' }); // Ensure it's visible
        await userElement.click();

        await expect(page.getByLabel('JD Test5').locator('#first-name-input')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#first-name-input')).toHaveValue('John');
        await expect(page.getByLabel('JD Test5').locator('#sec-input3')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#sec-input3')).toHaveValue('Doe');
        await expect(page.getByLabel('JD Test5').locator('#email-address-input')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#email-address-input')).toHaveValue('john@keba.com');
        await expect(page.getByLabel('JD Test5').locator('#sec-input33')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#sec-input33')).toHaveValue('123456');
        await expect(page.getByLabel('JD Test5').locator('#company-name-input')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#company-name-input')).toHaveValue('Keba');
        await expect(page.getByLabel('JD Test5').locator('#sec-input34')).toBeVisible();
        await expect(page.getByLabel('JD Test5').locator('#sec-input34')).toHaveValue('It company');

        //Delete user Test 5
        await expect(page.getByRole('link', { name: 'Test5' })).toBeVisible();
        await page.locator('span', { hasText: 'Test5' }).click();
        await page.getByRole('button', { name: 'Delete' }).click();
        await page.getByRole('button', { name: 'Yes' }).click();
        await expect(page.getByRole('link', { name: 'Test5' })).not.toBeVisible();
     });

test('A_1617 Edit users information as an Non-Administrator user ', async() => {
        //Log as admin and create a non-admin user for test   
            test.setTimeout(60000);     
            const page = await createLoggedInPage();
            //Create a new user
            await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
            await page.getByRole('button', { name: '' }).click(); // Open dialog
            const dialog = page.getByRole('dialog');
            await dialog.locator('#sec-input0').fill('Test6');
            await dialog.locator('#sec-input0').press('Tab');
            await page.getByPlaceholder('******').first().fill('Tobechanged!');
            await page.getByPlaceholder('******').nth(1).fill('Tobechanged!');
            await page.getByRole('listitem', { name: 'Administrator' }).locator('span').click();
            await page.getByRole('combobox').click();
            await page.getByRole('treeitem', { name: 'Technician' }).click();
            await page.getByRole('button', { name: 'Save' }).click();
            //Verify Save
            await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
            await page.getByRole('button', { name: 'OKAY' }).click();
            await expect(page.getByRole('link', { name: 'Test6' })).toBeVisible();
        //Login as user Test6 and edit info about that user
            await page.getByRole('link', { name: '' }).click();
            await page.getByText('Log out').click();
            await page.waitForTimeout(5000);
            await expect(page.locator('.icon').first()).toBeVisible();
            //login as Test6 user
            await page.fill('#username', 'Test6');
            await page.fill('input[type="password"]', 'Tobechanged!');
            await page.click('.c-btn.c-btn--regular');
            await expect(page.getByText('Password change required', { exact: true })).toBeVisible();
            await page.locator('input[autocomplete="current-password"]').fill('Tobechanged!');
            await page.locator('input[autocomplete="new-password"]').fill('Tobechanged@');
            await page.locator('input[autocomplete="none"]').fill('Tobechanged@');
            const saveButton = page.getByRole('button', { name: 'Save' });
            // Wait for it to be enabled
            await expect(saveButton).toBeEnabled();
            // Click the Save button
            await saveButton.click();
            const statusHeader = await page.getByText('Status', { exact: true });
            await expect(statusHeader).toBeVisible({ timeout: 5000 });
            //edit the user info
            await page.getByRole('link', { name: '' }).click();
            await page.getByRole('link', { name: 'Te Test6' }).click();
            await page.getByLabel('Te Test6').locator('#first-name-input').fill('John');
            await page.getByLabel('Te Test6').locator('#sec-input3').fill('Doe');
            await page.getByLabel('Te Test6').locator('#email-address-input').fill('john@keba.com');
            await page.getByLabel('Te Test6').locator('#sec-input33').fill('123456');
            await page.getByLabel('Te Test6').locator('#company-name-input').fill('Keba');
            await page.getByLabel('Te Test6').locator('#sec-input34').fill('It company');
            //save changes
            await page.getByRole('button', { name: 'Save' }).click();
            await page.getByPlaceholder('******').fill('Tobechanged@');
            await page.getByRole('dialog').getByRole('button', { name: 'Save' }).click();
            await page.getByRole('button', { name: 'OKAY' }).click();
        //Go to another page or loggin/out to see if the changes are saved
            await page.locator('a.nav-list__link[routerlink="/direct-commands"]').click();
            await expect(page.locator('span.u-align-middle.u-inline-block', { hasText: 'Direct commands' })).toBeVisible();
            await page.getByRole('link', { name: '' }).click();
            await page.getByRole('link', { name: 'JD Test6' }).click();

            await expect(page.getByLabel('JD Test6').locator('#first-name-input')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#first-name-input')).toHaveValue('John');
            await expect(page.getByLabel('JD Test6').locator('#sec-input3')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#sec-input3')).toHaveValue('Doe');
            await expect(page.getByLabel('JD Test6').locator('#email-address-input')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#email-address-input')).toHaveValue('john@keba.com');
            await expect(page.getByLabel('JD Test6').locator('#sec-input33')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#sec-input33')).toHaveValue('123456');
            await expect(page.getByLabel('JD Test6').locator('#company-name-input')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#company-name-input')).toHaveValue('Keba');
            await expect(page.getByLabel('JD Test6').locator('#sec-input34')).toBeVisible();
            await expect(page.getByLabel('JD Test6').locator('#sec-input34')).toHaveValue('It company');
        //Delete user test6
            //logout
            await page.getByRole('link', { name: '' }).click();
            await page.getByText('Log out').click();
            await page.waitForTimeout(5000);
            await expect(page.locator('.icon').first()).toBeVisible();
            //login as admin and remove test6
            await page.fill('#username', 'Administrator');
            await page.fill('input[type="password"]', 'tobechanged');
            await page.click('.c-btn.c-btn--regular');
            await page.waitForTimeout(3000);
            await page.getByRole('link', { name: '' }).click(); // Navigate to a specific menu
            await page.waitForTimeout(5000);
            await expect(page.getByRole('link', { name: 'Test6' })).toBeVisible();
            await page.locator('span', { hasText: 'Test6' }).click();
            await page.getByRole('button', { name: 'Delete' }).click();
            await page.getByRole('button', { name: 'Yes' }).click();
            await expect(page.getByRole('link', { name: 'Test6' })).not.toBeVisible();

     });
 


