
import { test, expect } from '@playwright/test';

test('keyboard actions on web page', async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");

await page.locator('#input1').focus();
await page.keyboard.insertText('Hello World');

await page.keyboard.down('Control');
await page.keyboard.press('A');
await page.keyboard.up('Control');

await page.keyboard.down('Control');
await page.keyboard.press('C');
await page.keyboard.up('Control');


await page.keyboard.press('Tab');
await page.keyboard.press('Tab');

await page.keyboard.down('Control');
await page.keyboard.press('V');
await page.keyboard.up('Control');

await page.keyboard.press('Tab');
await page.keyboard.press('Tab');

await page.keyboard.down('Control');
await page.keyboard.press('V');
await page.keyboard.up('Control');

});


test.only('keyboard actions on web page in another way', async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");

await page.locator('#input1').focus();
await page.keyboard.insertText('Hello World');

await page.keyboard.press('Control+A');
await page.keyboard.press('Control+C');
await page.keyboard.press('Tab');
await page.keyboard.press('Tab');

await page.keyboard.press('Control+V');

await page.keyboard.press('Tab');
await page.keyboard.press('Tab');

await page.keyboard.press('Control+V');


});