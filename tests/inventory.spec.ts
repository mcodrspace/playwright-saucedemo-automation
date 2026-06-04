import { test, expect } from '@playwright/test';

test.describe('Inventory', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
  });

  test('should display inventory items', async ({ page }) => {
    await expect(page.locator('[data-test="title"]'))
      .toHaveText('Products');

    await expect(page.locator('[data-test="shopping-cart-link"]'))
      .toBeVisible();

    await expect(page.locator('[data-test="inventory-item"]'))
      .toHaveCount(6);
  });

});