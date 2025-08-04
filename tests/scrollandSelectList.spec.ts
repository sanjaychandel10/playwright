import {test,expect,Page} from '@playwright/test';

test('this is test for scroll and select',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('input#comboBox').click();

    const list=await page.locator('.option').all();
    for(let ll of list)
    {
        const listName=await ll.innerText();
        if(listName.includes('Item 100'))
        {
            await ll.click();
            break;
        }
    }
});

