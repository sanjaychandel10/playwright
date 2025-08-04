import { test, expect } from '@playwright/test';

test('Find A Book in the page', async ({ page }) => {
    await page.goto('https://www.booksbykilo.in/new-books');
    test.setTimeout(150000);

    let previousHeight = 0;
    let bookFound = false;

    while (true) {
        const bookName = await page.locator('div.cart_img_div+h3').allInnerTexts();

        if (bookName.includes("Bad Panda")) {
            bookFound = true;
            expect(bookFound).toBeTruthy();
            break;
        }

        page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        });

        await page.waitForTimeout(3000);
        const currentHeight = await page.evaluate(() => {
            return document.body.scrollHeight;
        });

        if (currentHeight === previousHeight) {
            break;
        }
        console.log("currentHeight", currentHeight);
        console.log("previousHeight", previousHeight);
        previousHeight = currentHeight;

    }
    if (!bookFound) {
        console.log('Book Not Found!');
    }

});