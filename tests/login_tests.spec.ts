import { test } from '@playwright/test';
import { expect } from '@playwright/test';
import { createLoggedInPage } from './helpers';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { UsersPage } from '../pages/UsersPage';
import { time } from 'node:console';

test.describe('Login_tests_POM', () => {
    test('A202_Login as Administrator and verify login process', async () => {
        const page = await createLoggedInPage(); // Logs in automatically
        const loginPage = new LoginPage(page);
    
        await loginPage.verifyLoginSuccess(); // Verify login success
    });

     test('A201_Logout the user', async () => {
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);

        await loginPage.verifyLoginSuccess(); // Ensure login worked
        await logoutPage.logout(); // Perform logout
        await logoutPage.verifyLogoutSuccess(); // Ensure logout worked
    });

    test('A1602_Login with new user', async () => {
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        //Create and verify new user
        await usersPage.navigateTo();
        await usersPage.addUser('Test1', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test1');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();

        await loginPage.login('Test1', 'Tobechanged!');
        await expect(page.getByText('Password change required', { exact: true })).toBeVisible();
        await loginPage.changePassword('Tobechanged!', 'Tobechanged@');
        await loginPage.verifyLoginSuccess();

    });
});