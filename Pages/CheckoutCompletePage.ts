import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationHeading: Locator;
  readonly dispatchMessage: Locator;
  readonly cartButton: Locator;
  readonly backHomeButton: Locator;

  constructor(private readonly page: Page) {
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchMessage = page.getByText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
      { exact: true },
    );
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
