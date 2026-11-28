import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/saucedemo/cart.page.js';
import { CheckoutPage } from '../pages/saucedemo/checkout.page.js';
import { InventoryPage } from '../pages/saucedemo/inventory.page.js';
import { LoginPage } from '../pages/saucedemo/login.page.js';
import { PlaygroundPage } from '../pages/playground/playground.page.js';

export const test = base.extend({
  sauceLoginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  playgroundPage: async ({ page }, use) => {
    await use(new PlaygroundPage(page));
  },
});

export { expect };
