import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://www.automationpractice.pl/index.php');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('link', { name: ' .' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Blog' }).click();
  const page1 = await page1Promise;
  await page.getByRole('link', { name: ' .' }).click();
});