import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';

test.describe('1. Sign in', () => {
  test('Invalid and locked-out accounts cannot sign in', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start from a fresh signed-out session. Enter an invalid username and password, then select Login.
    await loginPage.open();
    await loginPage.login('invalid_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Replace the credentials with locked_out_user and secret_sauce, then select Login.
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
