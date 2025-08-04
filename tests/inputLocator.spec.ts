import { test, expect,Locator } from '@playwright/test';

test('test is for input text box', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/register');


const firstName:Locator=page.getByLabel("First name:")
await expect(firstName).toBeEditable();
await expect(firstName).toBeEnabled();
await expect(firstName).toBeVisible();
await firstName.fill("first Name");
console.log("enterered first name is==> "+await firstName.textContent()); // returing empty data
console.log("enterered first name using input is ==> "+await firstName.inputValue());
const validationFirstName: String| null=await firstName.getAttribute("data-val-required");
console.log("validation message is==> "+validationFirstName);
const lastName:Locator=page.getByLabel("Last name:")
await expect(lastName).toBeEditable();
await expect(lastName).toBeEnabled();
await expect(lastName).toBeVisible();
await lastName.fill("last Name");
console.log("enterered  last name is ==>"+await lastName.textContent()); // returing empty data
console.log("enterered  last name using input value is ==>"+await lastName.inputValue());
const validationLastName: String| null=await lastName.getAttribute("data-val-required");
console.log("validation message is==> "+validationLastName);

});

