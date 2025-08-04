import { test, expect, Locator } from '@playwright/test';

test('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');


  
  const animalCount: Locator = page.locator("#animals>option");
 // const col: string[] = (await page.locator("#colors>option").allTextContents()).map(c => c.trim());

  console.log(await animalCount.allTextContents())
  const animalOrgArray:string[]=(await page.locator("#animals>option").allTextContents()).map(c=>c.trim());
  console.log("animal orginal array list is::=> "+animalOrgArray);

    const animalPreSortedArray:string[]=[...animalOrgArray];
  const animalSortedArray:string[]=[...animalOrgArray].sort();
console.log("animalPreSortedArray:: "+animalPreSortedArray);
  console.log("animalSortedArray::  "+animalSortedArray);

  expect(animalPreSortedArray).toEqual(animalSortedArray);

});
