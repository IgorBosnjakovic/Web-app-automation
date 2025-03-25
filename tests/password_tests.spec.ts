import { test, expect } from '@playwright/test';
import { createLoggedInPage } from './helpers';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { UsersPage } from '../pages/UsersPage';
import { DirectCommandsPage } from '../pages/DirectCommandsPage';


test.describe('Password_tests_POM', () => {
    test('A1609_Password change required', async () => {
        test.setTimeout(65000);
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        //Create and verify new user with 'password change required = true'
        await usersPage.navigateTo();
        await usersPage.addUser('Test2', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test2');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();

        await loginPage.login('Test2', 'Tobechanged!');
        await expect(page.getByText('Password change required', { exact: true })).toBeVisible();
        await loginPage.changePassword('Tobechanged!', 'Tobechanged@');
        await loginPage.verifyLoginSuccess();
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //Remove user Test2
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test2');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //Create new user with 'password change required = false'
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.addUserF('Test3', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test3');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //Login as Test3 user
        await loginPage.login('Test3', 'Tobechanged!');
        await loginPage.verifyLoginSuccess();
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //Remove user Test3
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test3');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    });

    test('A1611_Password change not allowed', async () => {
        test.setTimeout(65000);
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        //Create user Test4 and disable flags
        await usersPage.navigateTo();
        await usersPage.addUser2F('Test4', 'Tobechanged!');
        //Verify Save
        await usersPage.verifyUserAdded('Test4');
        //log out as admin
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as user test4 and check that there is no option for changing password
        await loginPage.login('Test4', 'Tobechanged!');
        await usersPage.navigateTo();
        await usersPage.openUserDetails('Test4');
        await usersPage.verifyPasswordChangeNotVisible();
        //logout as Test4
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as admin and check that there is no option for changing password
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.openUserDetails('Test4');
        await usersPage.verifyPasswordChangeNotVisible();
        //remove Test4
        await usersPage.deleteUser('Test4');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    });
    test('A_1612 Change password as an Non-Administrator user ', async() => {
        test.setTimeout(65000);
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
    //login as admin and create Test3 user with no pass change required
        //Navigate to user Managment page
        await usersPage.navigateTo();
        //create user for test
        await usersPage.addUserF('Test3', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test3');
    //login as Test3 user and change the password
        //logout as admin
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as Test3 and change the password
        await loginPage.login('Test3', 'Tobechanged!');
        await usersPage.navigateTo();
        await usersPage.changeUserPassword('Test3', 'Tobechanged!', 'Tobechanged@');
        //logout/in to check if the new password is saved
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        await loginPage.login('Test3', 'Tobechanged@');
    //Clean after test
        //logout
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as admin and remove test3
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test3');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    });

    test('A_1613 Change password as Administrator user ', async() => {
        test.setTimeout(65000);
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        const directCommandsPage = new DirectCommandsPage(page);
    //login as admin and create Test3 user with no pass change required
        //Navigate to user Managment page
        await usersPage.navigateTo();
        //create user test3 for test
        await usersPage.addUserF('Test3', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test3');
    //navigate to some other page and then back, then change the password
        await directCommandsPage.navigateToDirectCommands();
        await usersPage.navigateTo();
        //change the password of user test3
        await usersPage.changeUserPassword('Test3', 'tobechanged', 'Tobechanged@');
    //log out as admin and login as Test3 with the changed password
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as Test3
        await loginPage.login('Test3', 'Tobechanged@');
    //Clean after test
        //logout
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as admin and remove test3
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test3');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
});
});    