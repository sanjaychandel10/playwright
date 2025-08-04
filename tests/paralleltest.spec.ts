import { test,expect } from '@playwright/test';

//test.describe.configure({mode:'serial'})
test.describe.configure({mode:'parallel'})
//test.describe.configure({mode:'default'})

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


test('this will launch browser7',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});


test('this will launch browser8',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});

test('this will launch browser9',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});


test('this will launch browser10',async ({ page }) => {
    await page.goto('https://gmail.com/');
    console.log( await page.title());
await expect(page).toHaveTitle('Gmail');
    await page.locator("input#identifierId").fill("test");

});