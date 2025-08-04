import { test,expect } from '@playwright/test';

test.only('this will launch browser',async ({ page }) => {
await page.goto('http://www.automationpractice.pl/');
console.log( await page.title());
await expect(page).toHaveTitle('My Shop');
page.close();
    

});