import { test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { InventoryPage } from '../../Pages/InventoryPage';
import { CartPage } from '../../Pages/CartPage';
import { CheckoutInformationPage } from '../../Pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../Pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../Pages/CheckoutCompletePage';

function parseCurrency(text: string | null): number {
  const match = text?.match(/\$([\d.]+)/);
  if (!match) {
    throw new Error(`Expected a currency value, received: ${text ?? 'no text'}`);
  }
  return Number(match[1]);
}

test.describe('5. Place an order', () => {
  test('Customer reviews and completes a purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Start fresh, sign in, add Sauce Labs Backpack, open cart, select Checkout, and enter Alex Morgan, ZIP 10001.
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cartPage = new CartPage(page);
    await cartPage.checkout();

    const checkoutInformationPage = new CheckoutInformationPage(page);
    await checkoutInformationPage.fillCustomerInformation('Alex', 'Morgan', '10001');
    await checkoutInformationPage.continue();

    const checkoutOverviewPage = new CheckoutOverviewPage(page);
    await expect(checkoutOverviewPage.heading).toBeVisible();
    await expect(checkoutOverviewPage.orderItem('Sauce Labs Backpack')).toBeVisible();
    await expect(checkoutOverviewPage.paymentInformation).toBeVisible();
    await expect(checkoutOverviewPage.shippingInformation).toBeVisible();
    await expect(checkoutOverviewPage.itemTotal).toHaveText('Item total: $29.99');
    await expect(checkoutOverviewPage.tax).toHaveText('Tax: $2.40');
    await expect(checkoutOverviewPage.total).toHaveText('Total: $32.39');

    // 2. Verify the total equals subtotal plus tax, then select Finish.
    const itemTotal = parseCurrency(await checkoutOverviewPage.itemTotal.textContent());
    const tax = parseCurrency(await checkoutOverviewPage.tax.textContent());
    const total = parseCurrency(await checkoutOverviewPage.total.textContent());
    expect(total).toBeCloseTo(itemTotal + tax, 2);
    await checkoutOverviewPage.finish();

    const checkoutCompletePage = new CheckoutCompletePage(page);
    await expect(checkoutCompletePage.confirmationHeading).toBeVisible();
    await expect(checkoutCompletePage.dispatchMessage).toBeVisible();
    await expect(checkoutCompletePage.cartButton).toHaveAccessibleName('Cart, empty');

    // 3. Select Back Home.
    await checkoutCompletePage.backHome();
    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
  });
});
