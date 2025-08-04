import { test,expect } from '@playwright/test';
import { url } from 'inspector';

test('this will test frames on the page',async ({ page }) => {

await page.goto('https://ui.vision/demo/webtest/frames/');
const frames=page.frames();
console.log(frames.length);

const frameFirst=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"});
if(frameFirst)
{
   await frameFirst.locator("[name='mytext1']").fill("test");
}
else{
    console.log("Frame not found");
}

});

test('this will test frames on the page approch2',async ({ page }) => {
await page.goto('https://ui.vision/demo/webtest/frames/');
const frames=page.frames();
console.log(frames.length);
await page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']").fill("test");
});

test.only('this will test child frames on the page',async ({ page }) => {
await page.goto('https://ui.vision/demo/webtest/frames/');
const parentFrame=page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3.html"});

if(parentFrame)
{
    /*
   await parentFrame.locator("[name='mytext3']").fill("Welcome");
    const childFrames=parentFrame.childFrames();
    console.log(childFrames.length);
    const radio=childFrames[0].getByLabel("I am a human");
    await radio.check();
    await expect(radio).toBeChecked();
    */
    
   await parentFrame.locator("[name='mytext3']").fill("Welcome");
          const childFrames= parentFrame.childFrames();
          console.log("Child frames inside the Frame 3:", childFrames.length); // only 1 child frame exist
          const radio=childFrames[0].getByLabel("I am a human");
          await radio.check(); // select radio button
           await expect(radio).toBeChecked();// assertion
           
}
else
{
 console.log("Frame 3 not Found");
}

});
