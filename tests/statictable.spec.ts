import { test, expect, Locator } from '@playwright/test';
test('work with static table', async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const productTitle = page.locator("table[name='BookTable']");
    await expect(productTitle).toBeVisible();
    const productTitleRowCount: Locator = page.locator("table[name='BookTable'] tr");
    expect(await productTitleRowCount.count()).toBe(7);
    const productTitleColumnCount = page.locator("table[name='BookTable'] th");
    expect(await productTitleColumnCount.count()).toBe(4);
    for (let i = 0; i < await productTitleRowCount.count(); i++) {
        if (i == 2) {
            console.log(await productTitleRowCount.nth(i).innerText());
        }
    }
    console.log(await productTitleRowCount.nth(3).allInnerTexts());
    const cellData: Locator = productTitleRowCount.locator("td");
    console.log("All Cell data is " + await cellData.count());
    for (let i = 0; i < await cellData.count(); i++) {
        if (i == 2) {
            console.log("Column cell data are", await productTitleRowCount.locator("td").nth(i).innerText());
        }
    }
    for (let i = 0; i < await productTitleRowCount.count(); i++) {

        if (i == 2) {
            console.log("Row cell data are ::" + i, await productTitleRowCount.nth(i).locator("td").allInnerTexts());
            expect(productTitleRowCount.nth(i).locator("td")).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);
        }
    }
    for (let i = 0; i < await cellData.count(); i++) {
        console.log("all table data is " + await cellData.nth(i).innerText());
    }
    const row: Locator[] = await productTitleRowCount.all();
    for (let c of row.slice(1)) {
        console.log("another way of showing data is:: " + (await c.locator("td").allInnerTexts()).join('\t'));
    }

    const col: Locator[] = await productTitleColumnCount.all();
    const book: string[] = [];
    for (let c of row.slice(1)) {
        const bookName = await c.locator('td').nth(0).innerText();
        const authorName = await c.locator('td').nth(1).innerText();

        if (authorName === 'Mukesh') {
            book.push(bookName);
        }
    }
    console.log("All desired book names are " + book);
    let finalPrice: number = 0;
    for (let c of row.slice(1)) {
        const price = await c.locator('td').nth(3).innerText();


        finalPrice = finalPrice + parseInt(price);

    }
    console.log("All book Price  " + finalPrice);

})
