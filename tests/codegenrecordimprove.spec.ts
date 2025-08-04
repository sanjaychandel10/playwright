import { test, expect,chromium } from '@playwright/test';

test('test', async ({  }) => {
  //test.slow();
    const browser=await chromium.launch();
      const context=await browser.newContext();
      const page=await context.newPage();
  await page.goto('http://www.automationpractice.pl/index.php');
  await page.getByRole('link', { name: 'Sign in' }).click();
 // await page.getByRole('link', { name: ' .' }).click();
  await Promise.all([page.waitForEvent('popup'), await page.getByRole('link', { name: 'Blog' }).click()]);

  for(let i=0;i<context.pages.length;i++)
  {
    await context[i].close();
  }
  
});
