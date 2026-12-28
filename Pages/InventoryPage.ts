import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly productsHeading: Locator;
  readonly sortControl: Locator;
  readonly cartButton: Locator;
  readonly firstProductName: Locator;
  readonly firstProductPrice: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.sortControl = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.firstProductName = page.locator('.inventory_item_name').first();
    this.firstProductPrice = page.locator('.inventory_item_price').first();
  }

  async sortProducts(option: string): Promise<void> {
    await this.sortControl.selectOption({ label: option });
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.productCard(productName)
      .getByRole('button', { name: `View details for ${productName}`, exact: true })
      .first()
      .click();
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productActionButton(productName, 'Add to cart').click();
  }

  productActionButton(productName: string, action: 'Add to cart' | 'Remove'): Locator {
    return this.productCard(productName).getByRole('button', { name: action, exact: true });
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  private productCard(productName: string): Locator {
    return this.page.locator('.inventory_item').filter({ hasText: productName });
  }
}
