import type { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly heading: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByText('Checkout: Overview', { exact: true });
    this.paymentInformation = page.getByText('Payment Information:', { exact: true });
    this.shippingInformation = page.getByText('Shipping Information:', { exact: true });
    this.itemTotal = page.getByText(/^Item total:/);
    this.tax = page.getByText(/^Tax:/);
    this.total = page.getByText(/^Total:/);
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  orderItem(productName: string): Locator {
    return this.page.locator('.cart_item').filter({ hasText: productName });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
