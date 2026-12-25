import { test, expect } from '@playwright/test';

test('search for Playwright on Google', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.getByRole('combobox', { name: 'Search' }).fill('Playwright');
  await page.getByRole('combobox', { name: 'Search' }).press('Enter');

  await expect(page.getByRole('link', { name: /Playwright/i }).first()).toBeVisible();
});
