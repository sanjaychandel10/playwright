import { test, expect } from '@playwright/test';
test.slow();
test('test for auto wait', async ({ page }) => {
  await page.goto('https://playwright.dev/',{timeout:1000});

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Playwrigh",{timeout:1000});
});

test('get started link', async ({ page }) => {
    test.setTimeout(30000);
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click({force:true});

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible({timeout:1000});
});
