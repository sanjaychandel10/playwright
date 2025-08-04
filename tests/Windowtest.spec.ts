import {test, expect, chromium} from '@playwright/test'
import { waitForDebugger } from 'inspector';
test('this is test for popups',async()=>{
    const browser=await chromium.launch();
    const context=await browser.newContext();
    const parentPage=await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/");

  const [chilPage]=  await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()]);

  const allPages= await context.pages();
  console.log("Child tab title :: ", await chilPage.title());
 console.log("Parent tab title :: ", await parentPage.title());

   console.log("Child tab title :: ", await allPages[1].title());
 console.log("Parent tab title :: ", await allPages[0].title());

});
