import { test, expect } from '@playwright/test';
import fs from 'fs';


test('Download Text file and verify it exists', async ({ page}) => {

await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');

await page.locator('#inputText').fill('Welcome Text');
await page.locator('#generateTxt').click();


const [downloadFile]=await Promise.all([page.waitForEvent('download'),page.locator("#txtDownloadLink").click()]);

const filepath="downloads/file.txt";
await downloadFile.saveAs(filepath);

const fileAvailable=fs.existsSync(filepath);
expect(fileAvailable).toBeTruthy();


if(fileAvailable)
{
    fs.unlinkSync(filepath);
}
    

});

test.only('Download pdf file and verify if exists ', async ({ page}) => {

await page.goto('https://testautomationpractice.blogspot.com/p/download-files_25.html');

await page.locator('#inputText').fill('Welcome Text');
await page.locator('#generatePdf').click();


const [downloadFile]=await Promise.all([page.waitForEvent('download'),page.locator("#pdfDownloadLink").click()]);

const filepath="downloads/file.pdf";
await downloadFile.saveAs(filepath);

const fileAvailable=fs.existsSync(filepath);
expect(fileAvailable).toBeTruthy();


if(fileAvailable)
{
    fs.unlinkSync(filepath);
}
    

});