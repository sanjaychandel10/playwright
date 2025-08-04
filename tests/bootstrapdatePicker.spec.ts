import { test, expect, Locator, Page } from '@playwright/test';

async function fillAnyDate(targetYear: string, targetMonth: string, targetDate: string, page: Page, isFuture: boolean) {
    while (true) {
        const monthYear = await page.locator("h3[aria-live='polite']").nth(0).innerText();
       const currentMonth=monthYear?.split(" ")[0];
        const currentYear=monthYear?.split(" ")[1];
       // const year = await page.locator(".ui-datepicker-year").textContent();
        if (targetMonth === currentMonth && targetYear === currentYear) {
            break;
        }
       else{
        if(await page.locator("button[aria-label='Next month']").isVisible())
        {
            await page.locator("button[aria-label='Next month']").click();
        }
    }
       
        
    }
    const dates: Locator[] = await page.locator(".c37f87f9d2 td").all();
        for (let dt of dates) {
           let datetext=await dt.innerText();
            if ( datetext === targetDate) {
                await dt.click();
                break;
            }
        }
}

test('this will launch browser and use dates', async ({ page }) => {
    await page.goto('https://www.booking.com/');
    const datePicker: Locator = page.locator("[data-testid='date-display-field-start']");
    //datePicker.fill("07/07/2025");
    await datePicker.click();

    const year = '2026';
    const month = 'September';
    const date = '24';
      const year1 = '2026';
    const month1 = 'September';
    const date1 = '31';

    fillAnyDate(year, month, date, page, true);
    fillAnyDate(year1, month1, date1, page, true);
    await page.waitForTimeout(2000);
    //page.close();

});