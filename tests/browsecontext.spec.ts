import { test, expect,Locator, chromium } from '@playwright/test';

test('This test is for browser context ', async () => {
  
  const browser=await chromium.launch();
    const context=await browser.newContext();
    const newPage1=await context.newPage();
    const newPage2=await context.newPage();

  await newPage1.goto("https://playwright.dev/");
  await expect(newPage1).toHaveTitle('Fast and reliable end-to-end testing for modern web apps | Playwright');
    await newPage2.goto("https://www.selenium.dev/");
      await expect(newPage2).toHaveTitle('Selenium');

});
