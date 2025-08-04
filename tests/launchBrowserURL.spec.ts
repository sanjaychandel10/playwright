import { test,expect } from '@playwright/test';

test.only('this will launch browser',async ({ page }) => {
await page.goto('http://www.automationpractice.pl/');
console.log(page.url());
await expect(page).toHaveURL(/automationpractice/);
page.close();
    

});