import { test, expect } from '@playwright/test';



test('Upload single and multi', async ({ page}) => {

await page.goto('https://testautomationpractice.blogspot.com/');

await page.locator('#singleFileInput').setInputFiles("resources/SanjayKumar_Resume2.docx");
await page.locator('#singleFileForm button').click();

const text=await page.locator("#singleFileStatus").innerText();
 expect(text.includes("SanjayKumar_Resume2.docx"));
});

test.only('Upload multiple and multi', async ({ page}) => {

await page.goto('https://testautomationpractice.blogspot.com/');

await page.locator('#multipleFilesInput').setInputFiles(["resources/SanjayKumar_Resume2.docx","resources/dialogs.spec.ts"]);
await page.locator("button:has-text('Upload Multiple Files')").click();

const text=await page.locator("#multipleFilesInput").innerText();
 expect(text.includes("SanjayKumar_Resume2.docx"));
  expect(text.includes("dialogs.spec.ts"));
});