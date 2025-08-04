import { test, expect, Locator } from '@playwright/test';
test.skip('work with dynamic table cpu ', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const taskManagerTable = page.locator(".table");
    await expect(taskManagerTable).toBeVisible();

    const rows: Locator[] = await page.locator(".table tbody tr").all();
    let chromeData = "";
    for (let row of rows) {
        if (await row.locator("td").first().innerText() == "Chrome") {
            chromeData = await row.locator("td", { hasText: '%' }).innerText();
            break;
        }
    }
    console.log("Chrome console data is :: " + chromeData);
    const chromeHighlitedData = await page.locator("#chrome-cpu").innerText();
    console.log("chromeHighlitedData::=> " + chromeHighlitedData);
    expect(chromeHighlitedData).toContain(chromeData);


})
test.skip('work with dynamic table network speed', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const taskManagerTable = page.locator(".table");
    await expect(taskManagerTable).toBeVisible();

    const rows: Locator[] = await page.locator(".table tbody tr").all();
    let firefoxData = "";
    for (let row of rows) {
        if (await row.locator("td").first().innerText() == "Firefox") {
            firefoxData = await row.locator("td", { hasText: 'MB/s' }).innerText();
            break;
        }
    }
    console.log("Firefox data is :: " + firefoxData);
   
})
test.skip('work with dynamic table System speed', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const taskManagerTable = page.locator(".table");
    await expect(taskManagerTable).toBeVisible();

    const rows: Locator[] = await page.locator(".table tbody tr").all();
    let systemData = "";
    for (let row of rows) {
        if (await row.locator("td").first().innerText() == "System") {
            systemData = await row.locator("td", { hasText: 'Mbps' }).innerText();
            break;
        }
    }
    console.log("System data is :: " + systemData);

})

test('work with dynamic table Memory', async ({ page }) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const taskManagerTable = page.locator(".table");
    await expect(taskManagerTable).toBeVisible();

    const rows: Locator[] = await page.locator(".table tbody tr").all();
   
    let internetExplorerData = "";
    for (let row of rows) {
      
        if (await row.locator("td").first().innerText()=="Internet Explorer") {
            internetExplorerData = await row.locator("td", { hasText: /MB$/}).innerText();
            break;
        }
            
    }
    console.log("Internet Explorer data is :: " + internetExplorerData);

})