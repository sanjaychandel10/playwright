import { test, expect, Locator } from "@playwright/test"

test.skip('in build playwright getByAltText locator', async ({ page }) => {
    await page.goto("https://www.nopcommerce.com/en/partners");
    console.log(await page.title())
    console.log(await page.getByAltText("nopCommerce").isVisible());
    await page.getByAltText("nopCommerce").click();
    await page.close();

})


test.skip('in build playwright getByText locator', async ({ page }) => {
    await page.goto("https://www.nopcommerce.com/en");
    console.log(await page.title())
    const staticText: Locator = page.getByText("Small and medium business");
    const staticText1: Locator = page.getByText("Small and medium");
    const staticText2: Locator = page.getByText(/SMALL+\s+AND+\s+medium+\s+BUSINESS/i);
    console.log(await staticText.isVisible());
    await expect(staticText).toBeVisible();
    await expect(staticText1).toBeVisible();
    await expect(staticText2).toBeVisible();

})

test.skip('in build playwright getByRole locator', async ({ page }) => {
    await page.goto("https://www.nopcommerce.com/en");
    console.log(await page.title())
    const productLink: Locator = page.getByText("Product").first();
    await productLink.click();
    const IndustriesLink: Locator = page.getByText('Industries');
    await IndustriesLink.click();
     const b2BEcommerceLink: Locator = page.getByRole('link',{name:'B2B eCommerce'});
    await b2BEcommerceLink.click();
})

test.skip('in build playwright getByLabel locator', async ({ page }) => {
   // await page.goto("https://demo.nopcommerce.com/");
     await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");
    console.log(await page.title())
    //const registerLink: Locator = page.getByRole('link',{name:'Register'});
     //await registerLink.click();
    const yourPersonalDetails: Locator = page.getByText('Your Personal Details');
    await expect(yourPersonalDetails).toBeVisible();
    const firstNameLabel: Locator = page.getByLabel('First name:');
    await firstNameLabel.fill("first name");
    const lastNameLabel: Locator = page.getByLabel('Last name:');
    await lastNameLabel.fill("last name");
    const emailLabel: Locator = page.getByLabel('Email:');
    await emailLabel.fill("test@test.com");
    const companyLabel: Locator = page.getByLabel('Company name:');
    await companyLabel.fill("test");

})

test.skip('in build playwright getByPlaceholder locator', async ({ page }) => {
  
    await page.goto("https://demo.nopcommerce.com/register?returnUrl=%2F");
    console.log(await page.title())
    const searchStore: Locator = page.getByPlaceholder('Search store');
    await searchStore.fill("Macbook");
   
})

test.skip('in build playwright getByTitle locator', async ({ page }) => {
  
   await page.goto("file:///Users/kanishk/Downloads/ClassDemos/app.html");
    console.log(page.title())
    const homeTitle: Locator = page.getByTitle('Home page link');
   await expect(homeTitle).toBeVisible();
   const htmlTitle: Locator = page.getByTitle('HyperText Markup Language');
   await expect(htmlTitle).toBeVisible();
})

test('in build playwright getByTestId locator', async ({ page }) => {
  
   await page.goto("file:///Users/kanishk/Downloads/ClassDemos/app.html");
    console.log(page.title())
    const emailAddress: Locator = page.getByTestId('profile-email');
   await expect(emailAddress).toBeVisible();
   const nameTitle: Locator = page.getByTestId('product-price').first();
   await expect(nameTitle).toBeVisible();
})