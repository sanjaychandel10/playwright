import { test,expect } from '@playwright/test';

test.only('this will launch browser',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});