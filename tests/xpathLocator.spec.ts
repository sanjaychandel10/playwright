import { test, expect, Locator } from "@playwright/test"

test('xpath playwright locator', async ({ page }) => {
  
   await page.goto("https://demowebshop.tricentis.com/");
    console.log(page.title())
    const contactUs: Locator = page.locator("//div[@class='column follow-us']//li");
    
  let textContactUs=  await contactUs.allTextContents();
    for(let tx of textContactUs)
    {
        console.log(tx);
    }
  
    let lastContactUs: Locator = page.locator("//div[@class=\'column follow-us\']//li[last()]");
    let textLastContactUs=await lastContactUs.textContent();
    console.log(textLastContactUs);
})

test('xpath dynamic playwright locator', async ({ page }) => {
  
   await page.goto("https://testautomationpractice.blogspot.com/");
    console.log(page.title())
 let startStopButton:Locator= page.getByRole('button',{name:/START|STOP/})
 await startStopButton.click();
    console.log(await page.locator("//button[starts-with(@class,'st')]").isVisible());
    console.log(await page.locator("//button[@class='start' or @class='stop']").isVisible());

   
})