import { test, expect, Locator, Page } from '@playwright/test';

async function fillAnyDate(targetYear: string, targetMonth: string, targetDate: string, page: Page, isFuture: boolean) {
    while (true) {
        const month = await page.locator(".ui-datepicker-month").textContent();
        const year = await page.locator(".ui-datepicker-year").textContent();
        if (month === targetMonth && year === targetYear) {
            break;
        }
        if (isFuture) {
            await page.locator(".ui-datepicker-next").click();
        }
        else {
            await page.locator(".ui-datepicker-prev").click();
        }
        
    }
    const dates: Locator[] = await page.locator(".ui-datepicker-calendar td").all();
        for (let dt of dates) {
           let datetext=await dt.innerText();
            if ( datetext === targetDate) {
                await dt.click();
                break;
            }

        }

}

test('this will launch browser and use dates', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const datePicker: Locator = page.locator("#datepicker");
    //datePicker.fill("07/07/2025");
    await datePicker.click();

    const year = '2023';
    const month = 'June';
    const date = '24';

    fillAnyDate(year, month, date, page, false);
    await page.waitForTimeout(2000);
    //page.close();


});