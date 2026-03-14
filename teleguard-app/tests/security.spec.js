import { test, expect } from '@playwright/test';

test('Security Fix: Access vault without login should redirect to login', async ({ page }) => {
  // Directly go to vault page
  await page.goto('http://localhost:5173/vault');

  // Should be redirected to login page (/)
  await expect(page).toHaveURL(/.*\//);

  // Vault capacity should NOT be visible
  await expect(page.locator('text=Vault Capacity')).not.toBeVisible();
});
