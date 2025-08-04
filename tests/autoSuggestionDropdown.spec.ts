import { expect,test,Locator } from "@playwright/test";

test('test for auto suggestion drop down',async({page})=>{
    await page.goto("https://www.flipkart.com/");

    await page.locator("._2SmNnR .Pke_EE").fill("pho");
   await page.waitForTimeout(2000);
    const dropdown:Locator=page.locator("ul>li")
    let linkCount=await dropdown.count();
    const selectOption="phone under 20000";
    for(let i =0;i<linkCount;i++)
    {
        console.log(await dropdown.nth(i).innerText());
        if(await dropdown.nth(i).innerText()==selectOption)
        {
            await dropdown.nth(i).click();
        }
    }

    const resultsText:Locator=page.locator(".BUOuZu");
    expect(await resultsText.innerText()).toContain(selectOption);
    console.log(await resultsText.innerText());

})