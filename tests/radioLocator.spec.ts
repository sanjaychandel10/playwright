import { test, expect,Locator } from '@playwright/test';

test('test is for radio button checkbox box', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/register');

const male:Locator=page.getByLabel("Male",{ exact: true })
await expect(male).toBeVisible();
await male.check();
console.log("male is selected ==> "+await male.isChecked());


const female:Locator=page.getByLabel("Female",{ exact: true });
await expect(female).toBeVisible();
await female.check();
console.log("female is selected ==> "+await female.isChecked());
console.log("male is not selected ==> "+await male.isChecked());
});

