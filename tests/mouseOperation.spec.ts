import {test,expect} from '@playwright/test';

test.skip('This is test for right click',async({page})=>{
   await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");
    await page.locator('span.context-menu-one.btn.btn-neutral').click({button:"right"});
   await expect(page.locator('//li[@class="context-menu-item context-menu-icon context-menu-icon-copy"]')).toBeVisible();

});


test.skip('This is test for double click',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   await page.locator('#field1').fill('test field1');
    await page.locator("button[ondblclick='myFunction1()']").dblclick();
   (await page.locator('#field2').innerText()).includes("test field1");

});

test.skip('This is test for mouse hover',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   await page.locator('button.dropbtn').hover();
    await page.locator("div.dropdown-content a:nth-child(1)").dblclick();
});

test.skip('This is test for drag and drop',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   const source= page.locator('div#draggable');
   const target= page.locator('div#droppable');
    await source.dragTo(target);
   
});


test('This is test for drag and drop using another approach',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   await page.locator('div#draggable').hover();
    await page.mouse.down()
   await page.locator('div#droppable').hover();
   await page.mouse.up();
   
});