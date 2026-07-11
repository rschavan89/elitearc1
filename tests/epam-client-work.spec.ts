import { test, expect } from '@playwright/test';

test('navigate to client work from services', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await page.getByRole('link', { name: 'Services' }).first().click({ force: true });

  await page.goto('https://www.epam.com/services');
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByRole('heading', { name: 'Client Work' })).toBeVisible();
});
