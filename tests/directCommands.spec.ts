import { test } from '@playwright/test';
import { DirectCommandsPage } from '../pages/DirectCommandsPage';
import { createLoggedInPage } from './helpers';

test.describe('DirectCommands_POM', () => {
  test('A_2002_Direct Commands Door States', async () => {
    const page = await createLoggedInPage();
    const directCommandsPage = new DirectCommandsPage(page);

    // Navigate to Direct Commands and test door states
    await directCommandsPage.navigateToDirectCommands();

    // Test Unlock state
    await directCommandsPage.selectDoorState('Unlock');
    await directCommandsPage.verifyKeBinState('KeBin Web Unlocked');

    // Test Managed state
    await directCommandsPage.selectDoorState('Managed');
    await directCommandsPage.verifyKeBinState('KeBin Managed');

    // Test Lock state
    await directCommandsPage.selectDoorState('Lock');
    await directCommandsPage.verifyKeBinState('KeBin Web Locked');
  });
});
