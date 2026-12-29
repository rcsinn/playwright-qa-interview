
import { test, expect } from '@playwright/test';

test('Playwright browser launches and page assertion works', async ({ page }) => {
  await page.setContent('<h1>Hello Playwright</h1>');

  await expect(
    page.getByRole('heading', { name: 'Hello Playwright' })
  ).toBeVisible();
});
