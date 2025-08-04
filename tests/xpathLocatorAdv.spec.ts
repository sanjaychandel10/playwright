import { test, expect, Locator } from "@playwright/test"

test('xpath advance playwright locator', async ({ page }) => {
  await page.waitForTimeout(100000);
   await page.goto("https://www.w3schools.com/html/html_tables.asp");
    console.log(page.title())
    const contactUs: Locator = page.locator("");
  
    //self
  
    let self: Locator = page.locator("//table[@class='ws-table-all']//td[text()='Germany']/self::td");
    let selfContent=await self.textContent();
    console.log(selfContent);
    console.log(await expect(self).toHaveText('Germany'));

    //parent
  
    let parent: Locator = page.locator("//table[@class='ws-table-all']//td[text()='Germany']/parent::tr");
    let parentContent=await parent.textContent();
    console.log(parentContent);

    //child
  
  let child: Locator = page.locator("//table[@class='ws-table-all']//tr[2]/child::td");
  await expect(child).toHaveCount(2);
   
   //ancecestor
  
  let ancecestor: Locator = page.locator("//table[@class='ws-table-all']//td[text()='Germany']/ancestor::table");
  await expect(ancecestor).toHaveCount(1);

   //descendant
  
  let descendant: Locator = page.locator("//table[@class='ws-table-all']/descendant::td");
  await expect(descendant).toHaveCount(18);


   //following
  
  let following: Locator = page.locator("//table[@class='ws-table-all']//td[text()='Germany']/following::tr");
  await expect(following).toHaveCount(16);

  //following-sibling
  
  let followingSibling: Locator = page.locator("//table[@class='ws-table-all']//td[text()='Centro comercial Moctezuma']/following-sibling::*");
  await expect(followingSibling).toHaveCount(2);

   //preceding
  
  let preceding: Locator = page.locator("//td[normalize-space()='Germany']/preceding::tr");
  await expect(preceding).toHaveCount(1);

  //preceding-sibling
  
  let precedingSibling: Locator = page.locator("//td[normalize-space()='Germany']/preceding-sibling::td");
  await expect(precedingSibling).toHaveCount(2);

})

