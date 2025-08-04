import { test, expect } from '@playwright/test';
test.slow();
test('test', async ({ page }) => {
  await page.goto('http://www.automationpractice.pl/index.php');
  await page.locator('#block_top_menu').getByRole('link', { name: 'Women' }).click();
  await page.getByLabel('Sort by').selectOption('price:asc');
  await page.getByRole('link', { name: 'Quick view' }).click();
  await page.frameLocator('iframe[name="fancybox-frame1754124908831"]').locator('#thumbnail_21').getByRole('link', { name: 'Printed Chiffon Dress' }).click();
  await page.frameLocator('iframe[name="fancybox-frame1754124908831"]').locator('#thumbnail_22').getByRole('link', { name: 'Printed Chiffon Dress' }).click();
  await page.frameLocator('iframe[name="fancybox-frame1754124908831"]').locator('#thumbnail_23').getByRole('link', { name: 'Printed Chiffon Dress' }).click();
  await expect(page.frameLocator('iframe[name="fancybox-frame1754124908831"]').locator('#product_payment_logos img')).toBeVisible();
});