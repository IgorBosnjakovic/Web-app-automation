import { chromium, Page } from '@playwright/test';

export async function createLoggedInPage(): Promise<Page> {
  const browser = await chromium.launch({
    headless: false,
    channel: 'chrome',
  });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();

  await page.goto('https://10.64.3.200', { timeout: 5000 });
  await page.fill('#username', 'Administrator');
  await page.fill('input[type="password"]', 'tobechanged');
  await page.click('.c-btn.c-btn--regular');

  return page;
}
