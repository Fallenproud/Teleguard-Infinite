import { test, expect } from '@playwright/test';

test('TeleGuard Navigation Flow', async ({ page }) => {
  // Go to login page
  await page.goto('http://localhost:5173/');

  // Expect title
  await expect(page).toHaveTitle(/TeleGuard/);

  // Click "Generate Secure ID" (which navigates to /vault)
  await page.click('text=Generate Secure ID');

  // Expect URL to be /vault
  await expect(page).toHaveURL(/.*\/vault/);

  // Check for Vault specific element
  await expect(page.locator('text=Vault Capacity')).toBeVisible();

  // Navigate to a random page to check 404 handler
  await page.goto('http://localhost:5173/random-page');

  // Expect "Module Unavailable" text from ComingSoon component
  await expect(page.locator('text=Module Unavailable')).toBeVisible();
});
