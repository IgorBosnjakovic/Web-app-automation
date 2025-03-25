import { test, expect } from '@playwright/test';
import { createLoggedInPage } from './helpers';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { UsersPage } from '../pages/UsersPage';
import { DirectCommandsPage } from '../pages/DirectCommandsPage';

test.describe('User_tests_POM', () => {
    test('A1601_Add a new user', async () => {
        const page = await createLoggedInPage();
        const usersPage = new UsersPage(page);

        await usersPage.navigateTo();
        await usersPage.addUser('Test1', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test1');
    });

    test('A1603_Delete existing user', async () => {
        const page = await createLoggedInPage();
        const usersPage = new UsersPage(page);
  
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test1');
    });

    test('A_1617 Edit users information as an Non-Administrator user ', async() => {
    //Log as admin and create a non-admin user for test   
        test.setTimeout(65000);     
        const page = await createLoggedInPage();
        const loginPage = new LoginPage(page);
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        const directCommandsPage = new DirectCommandsPage(page);
        //Create a new user test6
        await usersPage.navigateTo();
        await usersPage.addUserF('Test6', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test6');
        //logout
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    //Login as user Test6 and edit info about that user
        //login as Test6 user
        await loginPage.login('Test6','Tobechanged!');
        //edit the user info
        await usersPage.navigateTo();
        await usersPage.editUserDetails('Test6', 'John', 'Doe', 'john@keba.com', '123456', 'Keba', 'It company', 'Tobechanged!');
    //Go to another page or loggin/out to see if the changes are saved
        await directCommandsPage.navigateToDirectCommands();
        await usersPage.navigateTo();
        await usersPage.verifyUserDetails('Test6', 'John', 'Doe', 'john@keba.com', '123456', 'Keba', 'It company');
    //Delete user test6
        //logout
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
        //login as admin and remove test6
        await loginPage.login('Administrator', 'tobechanged');
        await usersPage.navigateTo();
        await usersPage.deleteUser('Test6');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    });

    test('A_1618 Edit users information as an Administrator user ', async() => {
        // Use the helper to get a logged-in page as admin
        test.setTimeout(65000);     
        const page = await createLoggedInPage();
        const logoutPage = new LogoutPage(page);
        const usersPage = new UsersPage(page);
        const directCommandsPage = new DirectCommandsPage(page);
        //Navigate to user Managment page
        await usersPage.navigateTo();
        //create user for test
        await usersPage.addUserF('Test5', 'Tobechanged!');
        await usersPage.verifyUserAdded('Test5');
        //edit some data
        await usersPage.editUserDetails('Test5', 'John', 'Doe', 'john@keba.com', '123456', 'Keba', 'It company', 'tobechanged');
        //navigate to other page and back (or login/logout) to confirm changed info
        await directCommandsPage.navigateToDirectCommands();
        await usersPage.navigateTo();
        await usersPage.verifyUserDetails('Test5', 'John', 'Doe', 'john@keba.com', '123456', 'Keba', 'It company');
        //Delete user Test 5
        await usersPage.deleteUser('Test5');
        await logoutPage.logout();
        await logoutPage.verifyLogoutSuccess();
    });

});