import { test } from '@playwright/test';
import { LogViewerPage } from '../pages/LogViewerPage';
import { createLoggedInPage } from './helpers';

test.describe('Log Viewer Tests_POM', () => {
  test('A1001_Show log viewer', async () => {
    const page = await createLoggedInPage();
    const logViewerPage = new LogViewerPage(page);

    // Navigate to Log Viewer page
    await logViewerPage.navigateToLogViewer();
  });

  test('A1101_Show_SO log viewer', async () => {
    const page = await createLoggedInPage();
    const logViewerPage = new LogViewerPage(page);

    // Navigate to SO Log Viewer page
    await logViewerPage.navigateToSOLogViewer();
  });
});
