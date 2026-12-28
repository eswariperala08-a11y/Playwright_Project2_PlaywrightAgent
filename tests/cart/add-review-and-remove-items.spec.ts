import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { InventoryPage } from '../../Pages/InventoryPage';
import { CartPage } from '../../Pages/CartPage';

test.describe('3. Manage the cart', () => {
  test('Customer adds, reviews, and removes a cart item', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh and sign in as standard_user with secret_sauce.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    // 2. Add Sauce Labs Backpack to the cart from the catalog.
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.productActionButton('Sauce Labs Backpack', 'Remove')).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 1 items');

    // 3. Open the cart.
    await inventoryPage.openCart();
    const cartPage = new CartPage(page);
    const backpack = cartPage.cartItem('Sauce Labs Backpack');
    await expect(backpack).toBeVisible();
    await expect(cartPage.quantity('Sauce Labs Backpack')).toHaveText('1');
    await expect(cartPage.price('Sauce Labs Backpack')).toHaveText('$29.99');
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    // 4. Remove the backpack from the cart.
    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(backpack).toHaveCount(0);
    await expect(cartPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
