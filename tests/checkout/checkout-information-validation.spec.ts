import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { InventoryPage } from '../../Pages/InventoryPage';
import { CartPage } from '../../Pages/CartPage';
import { CheckoutInformationPage } from '../../Pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../Pages/CheckoutOverviewPage';

test.describe('4. Enter checkout information', () => {
  test('Checkout requires customer information', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, add Sauce Labs Backpack, open cart, and select Checkout.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutInformationPage = new CheckoutInformationPage(page);
    await expect(checkoutInformationPage.heading).toBeVisible();
    await expect(checkoutInformationPage.firstNameInput).toBeVisible();
    await expect(checkoutInformationPage.lastNameInput).toBeVisible();
    await expect(checkoutInformationPage.postalCodeInput).toBeVisible();

    // 2. Leave all fields blank and select Continue.
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.errorMessage).toHaveText('Error: First Name is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // 3. Enter Alex and Morgan, leave Zip/Postal Code blank, and select Continue.
    await checkoutInformationPage.fillFirstName('Alex');
    await checkoutInformationPage.fillLastName('Morgan');
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.errorMessage).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);

    // 4. Enter 10001 in Zip/Postal Code and select Continue.
    await checkoutInformationPage.fillPostalCode('10001');
    await checkoutInformationPage.continue();
    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.heading).toBeVisible();
  });
});
