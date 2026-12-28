import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly heading: Locator;
  readonly cartButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Your Cart', { exact: true });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  cartItem(productName: string): Locator {
    return this.page.locator('.cart_item').filter({ hasText: productName });
  }

  quantity(productName: string): Locator {
    return this.cartItem(productName).locator('.cart_quantity');
  }

  price(productName: string): Locator {
    return this.cartItem(productName).getByText(/^\$[\d.]+$/);
  }

  async removeItem(productName: string): Promise<void> {
    await this.cartItem(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
