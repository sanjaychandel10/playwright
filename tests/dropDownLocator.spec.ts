import { test, expect, Locator } from '@playwright/test';

test('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  //await page.locator("#country").selectOption("Japan");
  //await page.locator("#country").selectOption("australia");
  // await page.locator("#country").selectOption({label:'France'});

  await page.locator("#country").selectOption({ index: 6 });

  const countryLocator: Locator = page.locator("#country>option");
  await expect(countryLocator).toHaveCount(10);

  const country: string[] = (await page.locator("#country>option").allTextContents()).map(c => c.trim());
  for (const cnt of country) {
    console.log("Displayed countries are ::" + cnt)
  }

  expect(country).toContain('India')
  await page.waitForTimeout(10000);

});
