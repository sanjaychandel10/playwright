import { test, expect, Locator } from '@playwright/test';
test('difference in inbuild method', async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");
    const productTitle = page.locator(".product-title")

    for (let i = 0; i < await productTitle.count(); i++) {
        console.log(await productTitle.nth(i).innerText());
    }
    console.log("*****************");
    for (let i = 0; i < await productTitle.count(); i++) {
        console.log(await productTitle.nth(i).textContent());
    }
    console.log("*****************");
    for (let i = 0; i < await productTitle.count(); i++) {
        const productName: string | null = await productTitle.nth(i).textContent();
        console.log(productName?.trim());
    }
    console.log("*****************");
    console.log(await productTitle.allInnerTexts());
    console.log("*****************");
    console.log(await productTitle.allTextContents());
    console.log("*****************");
    const arrayProductName: string[] = await productTitle.allTextContents();
    console.log(arrayProductName.map(pro => pro.trim()));
    console.log("*****************");
    const arrayAllProductName: Locator[] = await productTitle.all();
    for (let i of arrayAllProductName) {
        console.log(await i.textContent());
    }
    console.log("*****************");
    for (let i of arrayAllProductName) {
        console.log(await i.innerText());
    }
})