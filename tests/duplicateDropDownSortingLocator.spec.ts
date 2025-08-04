import { test, expect, Locator } from '@playwright/test';

test('test is for selecting checkbox box', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  
  const animalCount: Locator = page.locator("#colors>option");
 // const col: string[] = (await page.locator("#colors>option").allTextContents()).map(c => c.trim());

  console.log(await animalCount.allTextContents())
  const colorsOrgArray:string[]=(await page.locator("#colors>option").allTextContents()).map(c=>c.trim());
  console.log("animal orginal array list is::=> "+colorsOrgArray);



const mySet=new Set<string>;
const duplicateData:string[]=[];

for(const cc of colorsOrgArray)
{
 if(mySet.has(cc))
 {
  duplicateData.push(cc);
 }
  mySet.add(cc);  
}
console.log("Duplicate data is ::=> "+ duplicateData);
console.log("Unique data is::=>");
mySet.forEach(x=>console.log(x));

});
