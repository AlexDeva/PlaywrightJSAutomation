import { BasePage } from '../base.page.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.getByText(/^(Sauce Labs|Test\.allTheThings\(\))/);
    this.removeButtons = page.getByRole('button', { name: 'Remove' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async removeFirstItem() {
    await this.removeButtons.first().click();
  }

  async startCheckout() {
    await this.checkoutButton.click();
  }
}
