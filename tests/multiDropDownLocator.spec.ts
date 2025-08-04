import { test, expect, Locator } from '@playwright/test';

test('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');


  //await page.locator("#colors").selectOption([{ index: 1 },{ index: 2 },{ index: 3 }]);
  //await page.locator("#colors").selectOption(["Blue","Green","White"]);
  //await page.locator("#colors").selectOption([{ label: 'Green'},{label:'White'}]);
  await page.locator("#colors").selectOption(["blue", "green", "red"]);
 // await page.locator("#colors").selectOption(["blue"]);

  const colCount: Locator = page.locator("#colors>option");
  const col: string[] = (await page.locator("#colors>option").allTextContents()).map(c => c.trim());

  expect(colCount).toHaveCount(7);

  for (const cc of col) {
    console.log("All colors are ::" + cc);
  }

  expect(col).toContain("Green");
  await page.waitForTimeout(10000);

});
