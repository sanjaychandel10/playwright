import { test,expect } from '@playwright/test';

test('this test will handle alert',async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
page.on('dialog',(dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toContain('I am an alert box!');
    console.log(dialog.type());
    expect(dialog.type()).toContain('alert');
    dialog.accept();
});
await page.locator("#alertBtn").click();

});

test('this test will handle confim alerts for okay',async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
page.on('dialog',(dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toContain('Press a button!');
    console.log(dialog.type());
    expect(dialog.type()).toContain('confirm');
    dialog.accept();
});
await page.locator("#confirmBtn").click();
const confirmationText= page.locator("#demo");
await expect(confirmationText).toHaveText("You pressed OK!");

});

test('this test will handle confim alerts for cancel',async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
page.on('dialog',(dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toContain('Press a button!');
    console.log(dialog.type());
    expect(dialog.type()).toContain('confirm');
    dialog.dismiss();
});
await page.locator("#confirmBtn").click();
const confirmationText= page.locator("#demo");
await expect(confirmationText).toHaveText("You pressed Cancel!");

});

test('this test will handle prompt alerts for okay',async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
page.on('dialog',(dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toContain('Please enter your name:');
    console.log(dialog.type());
    expect(dialog.type()).toContain('prompt');
    console.log(dialog.defaultValue());
    dialog.accept("Test");
});
await page.locator("#promptBtn").click();
const confirmationText= page.locator("#demo");
await expect(confirmationText).toHaveText("Hello Test! How are you today?");

});

test('this test will handle prompt alerts for cancel',async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
page.on('dialog',(dialog) => {
    console.log(dialog.message());
    expect(dialog.message()).toContain('Please enter your name:');
    console.log(dialog.type());
    expect(dialog.type()).toContain('prompt');
    console.log(dialog.defaultValue());
    dialog.dismiss();
});
await page.locator("#promptBtn").click();
const confirmationText= page.locator("#demo");
await expect(confirmationText).toHaveText("User cancelled the prompt.");

});

