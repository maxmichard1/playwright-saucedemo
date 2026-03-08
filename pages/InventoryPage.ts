import { Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addProductToCart(productName: string) {
    await this.page.locator(`[data-test="add-to-cart-${productName}"]`).click();
  }

  async removeProductFromCart(productName: string) {
    await this.page.locator(`[data-test="remove-${productName}"]`).click();
  }

  async getCartCount() {
    return this.page.locator('.shopping_cart_badge').textContent();
  }
}
