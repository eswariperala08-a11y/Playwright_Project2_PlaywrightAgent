import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { InventoryPage } from '../../Pages/InventoryPage';

test.describe('1. Sign in', () => {
  test('Customer signs in with valid demo credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start from a fresh signed-out session on https://www.saucedemo.com.
    await loginPage.open();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Enter standard_user in Username and secret_sauce in Password, then select Login.
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
