import { test, expect,Locator, chromium } from '@playwright/test';

test('This test is for handling windows tabs', async () => {
  
  const browser=await chromium.launch();
    const context=await browser.newContext();
    const parentPage=await context.newPage();

  await parentPage.goto("https://testautomationpractice.blogspot.com/");

  await Promise.all([parentPage.waitForEvent('popup'),await parentPage.locator('#PopUp').dblclick()]);
   
  const numberofAllPopup= context.pages();
  console.log("Number of pages ares" , numberofAllPopup.length);
  console.log( numberofAllPopup[0].url());
  console.log( numberofAllPopup[1].url());


  for(let pp of numberofAllPopup)
  {
    const popupTitle=await pp.title();
      if(popupTitle.includes('Playwright'))
      {
          await pp.locator('.getStarted_Sjon').click();
          pp.close();
      }
  }
      

});