import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Panier SauceDemo', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Ajouter un produit au panier', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    const count = await inventoryPage.getCartCount();
    expect(count).toBe('1');
  });

  test('Supprimer un produit du panier', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductToCart('sauce-labs-backpack');
    await inventoryPage.removeProductFromCart('sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

});