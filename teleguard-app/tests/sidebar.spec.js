import { test, expect } from '@playwright/test';

test.describe('Sidebar Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Go to login page
    await page.goto('/');
    // Click "Generate Secure ID" (which navigates to /vault)
    // Using getByRole for better robustness
    await page.getByRole('button', { name: 'Generate Secure ID' }).click();
    // Ensure we are in the app
    await expect(page).toHaveURL(/.*\/vault/);
  });

  test('should render all navigation items', async ({ page }) => {
    const navItems = ['All Files', 'Documents', 'Media', 'Keys', 'Received'];
    const sidebar = page.locator('aside');
    for (const item of navItems) {
      await expect(sidebar.getByText(item)).toBeVisible();
    }
  });

  test('should navigate to Documents and update active state', async ({ page }) => {
    const sidebar = page.locator('aside');
    const documentsLink = sidebar.getByRole('link', { name: 'Documents' });
    const allFilesLink = sidebar.getByRole('link', { name: 'All Files' });

    // Click Documents
    await documentsLink.click();
    await expect(page).toHaveURL(/.*\/documents/);

    // Verify Documents is active (checking for both bg and text color classes)
    await expect(documentsLink).toHaveClass(/bg-primary\/10/);
    await expect(documentsLink).toHaveClass(/text-primary/);

    // Verify All Files is NOT active
    await expect(allFilesLink).not.toHaveClass(/bg-primary\/10/);
    await expect(allFilesLink).not.toHaveClass(/text-primary/);
  });

  test('should switch active state when clicking different links', async ({ page }) => {
    const sidebar = page.locator('aside');
    const documentsLink = sidebar.getByRole('link', { name: 'Documents' });
    const allFilesLink = sidebar.getByRole('link', { name: 'All Files' });

    // Initially All Files should be active (since we are at /vault)
    await expect(allFilesLink).toHaveClass(/bg-primary\/10/);

    // Click Documents
    await documentsLink.click();
    await expect(documentsLink).toHaveClass(/bg-primary\/10/);
    await expect(allFilesLink).not.toHaveClass(/bg-primary\/10/);

    // Click All Files back
    await allFilesLink.click();
    await expect(allFilesLink).toHaveClass(/bg-primary\/10/);
    await expect(documentsLink).not.toHaveClass(/bg-primary\/10/);
  });
});
