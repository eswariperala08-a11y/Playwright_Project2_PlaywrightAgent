import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { InventoryPage } from '../../Pages/InventoryPage';
import { ProductDetailsPage } from '../../Pages/ProductDetailsPage';

test.describe('2. Browse products', () => {
  test('Customer browses, sorts, and inspects a product', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start from a fresh session and sign in as standard_user with secret_sauce.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.sortControl).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    // 2. Select Price (low to high) from Sort products.
    await inventoryPage.sortProducts('Price (low to high)');
    await expect(inventoryPage.firstProductName).toHaveText('Sauce Labs Onesie');
    await expect(inventoryPage.firstProductPrice).toHaveText('$7.99');

    // 3. Select Name (Z to A) from Sort products.
    await inventoryPage.sortProducts('Name (Z to A)');
    await expect(inventoryPage.firstProductName).toHaveText('Test.allTheThings() T-Shirt (Red)');

    // 4. Open Sauce Labs Backpack details.
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    const productDetailsPage = new ProductDetailsPage(page);
    await expect(productDetailsPage.productName).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.productDescription).toContainText('Sly Pack');
    await expect(productDetailsPage.productPrice).toHaveText('$29.99');
    await expect(productDetailsPage.addToCartButton).toBeVisible();

    // Return to the product catalog.
    await productDetailsPage.backToProducts();
    await expect(inventoryPage.productsHeading).toBeVisible();
  });
});
