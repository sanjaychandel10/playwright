import { test, expect, Locator } from '@playwright/test';
test.skip('work with dynamic pagination table', async ({ page }) => {
    await page.goto("https://datatables.net/");
    const taskManagerTable = page.locator("table#example");
    await expect(taskManagerTable).toBeVisible();

    const dropdownOption: Locator = page.locator("#dt-length-0");
    //const selectDropDownOption="25";
    const selectDropDownOption = "50";
    // await dropdownOption.click();
    await dropdownOption.selectOption({ label: selectDropDownOption });

    const dropdownRecordWithHF = page.locator("table#example tr");
    const dropdownOptionRecord = await dropdownRecordWithHF.count() - 2;
    console.log("dropdownOptionRecord:: ", dropdownOptionRecord);
    expect(parseInt(selectDropDownOption)).toEqual(dropdownOptionRecord);

    const recordInfo = page.locator("div#example_info");
    expect(await recordInfo.innerText()).toContain(selectDropDownOption);

})

test.skip('work with dynamic pagination table while searching data', async ({ page }) => {
    await page.goto("https://datatables.net/");
    const taskManagerTable = page.locator("table#example");
    await expect(taskManagerTable).toBeVisible();
    const dropdownOption: Locator = page.locator("#dt-search-0");
    //const searchData="Paul Byrd";
    const searchData = "Paul Byrd";
    await dropdownOption.fill(searchData);
    //await page.waitForTimeout(5000);
    const recordAfterSearch: Locator[] = await page.locator("table#example tr").all();
    let availableRecord = "";
    for (let record of recordAfterSearch.slice(1)) {
        availableRecord = await record.locator("td").first().innerText();
        console.log("availableRecord ::" + availableRecord);
        if (availableRecord.includes(searchData)) {

            expect(availableRecord).toContain(searchData);
            break;
        }
        else {
            expect(false).toBeFalsy();
        }
    }
})

test.only('work with dynamic pagination table to go on next page', async ({ page }) => {
    await page.goto("https://datatables.net/");
    const taskManagerTable = page.locator("table#example");
    await expect(taskManagerTable).toBeVisible();

    let next = true;
    while (next) {
        const nextButton: Locator = page.locator("button[data-dt-idx='next']");

        let nextButtonEnable = await nextButton.getAttribute("class");

        if (nextButtonEnable?.includes("disabled")) {
            next = false;
            break;

        }
        else {
            await nextButton.click();
        }

    }

})

