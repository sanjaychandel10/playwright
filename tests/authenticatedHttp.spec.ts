import { test,expect, chromium} from "@playwright/test";
import exp from "constants";

test('Authentication using Http Approach 1',async({page})=>{
    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState();
  await expect(page.locator('text=Congratulations')).toBeVisible();

});


test.only('Authentication using Http Approach 2',async()=>{
   const browser= await chromium.launch();
   const newCon=await browser.newContext({httpCredentials:{username:'admin',password:'admin'}});
   const page=await newCon.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth");
    await page.waitForLoadState();
  await expect(page.locator('text=Congratulations')).toBeVisible();

});