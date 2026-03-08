import { test, expect } from '@playwright/test';

test.describe('Login SauceDemo', () => {

  test('Login réussi avec identifiants valides', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('Login échoué avec mauvais mot de passe', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('mauvais_mdp');
    await page.locator('#login-button').click();
    await expect(page.locator('.error-message-container')).toBeVisible();
  });

});
