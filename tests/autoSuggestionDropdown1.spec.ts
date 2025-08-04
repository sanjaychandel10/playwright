import { expect, test, Locator } from "@playwright/test";

test('test for auto suggestion drop down', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    page.getByRole('button', { name: "Login" }).click();
    await page.getByText("PIM").click();
    await page.locator("form i").nth(2).click();
    await page.waitForTimeout(10000);
    const jobTitle: Locator = page.locator("div[role='listbox'] span");
    const jobRoleCount: number = await jobTitle.count();
    const jobRole = "QA Lead";
    let suggestionList = await jobTitle.allTextContents();
    console.log("All jobs titles are ::=>" + suggestionList);
    for (let i = 0; i < jobRoleCount; i++) {
        console.log("All one by one Job titles are:: " + await jobTitle.nth(i).textContent());
    }
    for (let i = 0; i < jobRoleCount; i++) {
        const target = await jobTitle.nth(i).innerText();
        if (target == jobRole) {
            await jobTitle.nth(i).click();
            break;
        }
    }
    const selectedRole = await page.locator(".oxd-select-text-input").nth(2).innerText();
    expect(selectedRole).toContain(jobRole);
})