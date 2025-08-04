import { test,expect } from '@playwright/test';

//test.describe.configure({mode:'serial'})
test.describe.configure({mode:'parallel'})
//test.describe.configure({mode:'default'})

test.describe('smoke',()=>{
test('this will launch browser1',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

})


test('this will launch browser2',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

})
})

test.describe('regression',()=>{

    test('this will launch browser3',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});

test('this will launch browser',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});
})

test.describe('master',()=>{


test('this will launch browser4',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});

test('this will launch browser5',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});

test('this will launch browser6',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});

});