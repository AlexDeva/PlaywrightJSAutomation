import { BasePage } from '../base.page.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.productNames = page.getByText(/^(Sauce Labs|Test\.allTheThings\(\))/);
    this.sortSelect = page.getByRole('combobox');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.cartLink = page.getByRole('button', { name: /^Cart/ });
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async sortByNameAscending() {
    await this.sortSelect.selectOption('az');
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
