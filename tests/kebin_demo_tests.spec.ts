const { test, expect, chromium } = require('@playwright/test');

test('Login page should load successfully in Chrome', async () => {
    // Launch Chrome with ignoreHTTPSErrors set to true
    const browser = await chromium.launch({
        headless: false,
        channel: 'chrome', // This tells Playwright to run it in Chrome mode
    });
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();

    // Go to the login page
    await page.goto('https://10.64.3.28',{timeout: 5000} );

    // Check if the page loads by verifying the presence of an element
    const usernameField = await page.getByPlaceholder('Username'); // Replace with a specific selector
    expect(usernameField).not.toBeNull();

    await browser.close();
});

test('Login as Administrator and verify login process', async () => {
    // Launch Chrome with ignoreHTTPSErrors set to true
    const browser = await chromium.launch({
        headless: false,
        channel: 'chrome', // This tells Playwright to run it in Chrome mode
    });
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();

    // Go to the login page
    await page.goto('https://10.64.3.28', { timeout: 5000 });

    // Fill in the username and password
    await page.fill('#username', 'Administrator');
    await page.fill('input[type="password"]', 'tobechanged');

    // Click the login button
    await page.click('.c-btn.c-btn--regular');

    //Verify that login was successful by checking for a page element  
const statusHeader = await page.getByText('Status', { exact: true });

// Check that this element is visible
await expect(statusHeader).toBeVisible({ timeout: 5000 });
 // Close the browser
 await browser.close();
   
});

test('Navigate to settings and verify page_immproved', async () => {
    // Launch Chrome with necessary options
    const browser = await chromium.launch({
        headless: false,
        channel: 'chrome', // Run Playwright in Chrome
    });
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();

    // Step 1: Login
    await page.goto('https://10.64.3.28', { timeout: 5000 });
    await page.fill('#username', 'Administrator');
    await page.fill('input[type="password"]', 'tobechanged');
    await page.click('.c-btn.c-btn--regular');

    // Step 2: Navigate to General Settings
    await page.locator('li:nth-child(3) > a').first().click(); // Navigate to settings menu
    await page.getByText('General settings').click(); // Click on "General settings"
    await page.getByRole('link', { name: 'General details' }).click(); // Open "General details" section

    // Step 3: Verify General Details Page
    const generalDetailsHeader = page.getByRole('heading', { name: 'General details' });
    await expect(generalDetailsHeader).toBeVisible(); // Check if the header is visible
    await expect(generalDetailsHeader).toHaveText('General details'); // Verify exact text

    // Close the browser
    await browser.close();
});

test('Create new user, verify and login as new user', async() => {
    // Constants
    const BASE_URL = 'https://10.64.3.28';
    const USERNAME = 'Administrator';
    const PASSWORD = 'tobechanged';
    const NEW_PASSWORD = 'Tobechanged@';

    // Launch Browser
    const browser = await chromium.launch({
        headless: false,
        channel: 'chrome',
    });
    const context = await browser.newContext({ ignoreHTTPSErrors: true });
    const page = await context.newPage();

    // Step 1: Login
    await page.goto(BASE_URL, { timeout: 5000 });
    await page.fill('#username', USERNAME);
    await page.fill('input[type="password"]', PASSWORD);
    await page.click('.c-btn.c-btn--regular');

    // Step 2: Navigate and Fill Details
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

    // Step 3: Verify Save
    await expect(page.getByRole('heading', { name: 'Saved successfully' })).toBeVisible();
    await page.getByRole('button', { name: 'OKAY' }).click();
    await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();

    // Step 4: Update Password
    await page.getByRole('link', { name: '' }).click();
    await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();
    await page.getByRole('contentinfo').getByRole('link', { name: '' }).click();
    await page.getByRole('link', { name: '' }).click();
    await expect(page.getByRole('link', { name: 'Test1' })).toBeVisible();
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('Log out').click();
    await page.fill('#username', 'Test1');
    await page.fill('input[type="password"]', 'Tobechanged!');
    await page.getByRole('button', { name: 'Log in' }).click();

    // Enter new password
    //const main = page.getByRole('main');
    //await page.getByPlaceholder('******').first().click();
    //await page.fill('[formcontrolname="confirmedPassword"]', 'Tobechanged!');  
    //await page.getByPlaceholder('******').first().click();
    //await page.getByPlaceholder('******').first().fill('Tobechanged!'); 
    //await main.locator('div').filter({ hasText: 'New password min length 8' }).getByPlaceholder('******').fill(NEW_PASSWORD);
    //await main.locator('div').filter({ hasText: 'New password min length 8' }).getByPlaceholder('******').press('Tab');
    //await page.getByPlaceholder('******').nth(2).fill(NEW_PASSWORD);
    //await page.getByRole('button', { name: 'Save' }).click();

    await page.getByPlaceholder('******').first().click();
    await page.getByPlaceholder('******').first().fill('Tobechanged!');
    await page.getByRole('main').locator('div').filter({ hasText: 'New password min length 8' }).getByPlaceholder('******').click();
    await page.getByRole('main').locator('div').filter({ hasText: 'New password min length 8' }).getByPlaceholder('******').fill('Tobechanged@');
    await page.getByPlaceholder('******').nth(2).click();
    await page.getByPlaceholder('******').nth(2).fill('Tobechanged@');
    await page.getByRole('button', { name: 'Save' }).click();

    // Step 5: Verify Final State
    await expect(page.getByRole('heading', { name: 'Status', exact: true })).toBeVisible();

    // Close Browser
    await browser.close();
});