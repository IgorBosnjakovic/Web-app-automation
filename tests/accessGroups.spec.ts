import { test } from '@playwright/test';
import { AccessGroupsPage } from '../pages/AccessGroupsPage';
import { createLoggedInPage } from './helpers';

test.describe('Access_Groups_POM', () => {
  test('A_1301_Create_new_access_group', async () => {
    const page = await createLoggedInPage();
    const accessGroupsPage = new AccessGroupsPage(page);

    // Navigate to Access Groups and create new group
    await accessGroupsPage.navigateToAccessGroups();

    // Create new Access Group and verify
    await accessGroupsPage.clickAccessButton();
    await accessGroupsPage.checkNewGroup();
  });

  test('A_1304_Delete_access_group', async () => {
    const page = await createLoggedInPage();
    const accessGroupsPage = new AccessGroupsPage(page);

    // Navigate to Access Groups and create new group
    await accessGroupsPage.navigateToAccessGroups();

    // Create new Access Group, verify and delete
    await accessGroupsPage.clickAccessButton();
    await accessGroupsPage.checkNewGroup();
    await accessGroupsPage.createDummyGroup();
    await accessGroupsPage.deleteDummyGroup();

  });


});
