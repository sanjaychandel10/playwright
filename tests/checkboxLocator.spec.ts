import { test, expect, Locator } from '@playwright/test';

test.skip('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const daysLocator: Locator[] = days.map(index => page.getByLabel(index));

  for (const day of daysLocator) {
    await day.check();
  }

});


test.skip('test is for selecting a few checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const daysLocator: Locator[] = days.map(index => page.getByLabel(index));

  for (const day of daysLocator.slice(-3)) {
    await day.check();
    await expect(day).toBeChecked();

  }


  for (const day of daysLocator.slice(-3)) {
    await day.uncheck();
    await expect(day).not.toBeChecked();

  }

  for (const day of daysLocator) {
    if (await day.isChecked()) {
      await day.uncheck();
      await expect(day).not.toBeChecked();
    }
    else {

      await day.check();
      await expect(day).toBeChecked();
    }
  }

  const indexs: number[] = [1, 3, 5]

  for (const i of indexs) {
    await daysLocator[i].check();
    await expect(daysLocator[i]).toBeChecked();

  }

  const custumDayName: string = "Fridy"

  for (const cday of days) {

    if (cday === custumDayName) {
      await page.getByLabel(custumDayName).uncheck();
      console.log("selected days is ==>" + await page.getByLabel(custumDayName).isChecked());
    }

    await page.waitForTimeout(5000);
  }

});




test('test is for selecting a particular checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const daysLocator: Locator[] = days.map(index => page.getByLabel(index));
  const custumDayName: string = "Saturday"
  for (const cday of days) {
    if (cday === custumDayName) {
      await page.getByLabel(custumDayName).check();
      console.log("selected days is ==>" + await page.getByLabel(custumDayName).isChecked());
    }
    await page.waitForTimeout(1000);
  }

});

