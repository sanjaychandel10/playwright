import { test, expect, Locator } from '@playwright/test';

test('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');


  
  const animalCount: Locator = page.locator("#colors>option");
 // const col: string[] = (await page.locator("#colors>option").allTextContents()).map(c => c.trim());

  console.log(await animalCount.allTextContents())
  const colorsOrgArray:string[]=(await page.locator("#colors>option").allTextContents()).map(c=>c.trim());
  console.log("animal orginal array list is::=> "+colorsOrgArray);

    const colorsPreSortedArray:string[]=[...colorsOrgArray];
  const colorsSortedArray:string[]=[...colorsOrgArray].sort();
console.log("animalPreSortedArray:: "+colorsPreSortedArray);
  console.log("animalSortedArray::  "+colorsSortedArray);

  expect(colorsPreSortedArray).toEqual(colorsSortedArray);

});
