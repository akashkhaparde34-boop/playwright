
//page.frame()  --- not recommend cause it not autowaited it return null if delay to load page
//page.framelocator()   -- preferred -it has autowaited 
//page.frame()  // returns all the frames 

import { test, expect } from "@playwright/test"

test("frame handling", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")
    const frames = page.frames()
    console.log(frames.length) // return all count of frames 

    //approach 1 
    /*
    const frame1= page.frame({url : "https://ui.vision/demo/webtest/frames/frame_1"})
    

    if (frame1)   // if-else use because it may return null 
        {
            await frame1.locator('[name="mytext1"]').fill("Akash")

        }
        else
        {
         console.log("frame is not available")   
        }
*/
    //Approach 2  - framelocator()

    const frame2locator = page.frameLocator('[src="frame_2.html"]').locator('[name="mytext2"]')

    await frame2locator.fill("frame2")

    await page.waitForTimeout(5000)
})

test("child frame handling", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/")

    //const frames = page.frames()

    const framae3locator = page.frameLocator('[src="frame_3.html"]')
    const childframe = framae3locator.frameLocator('iframe')
    await childframe.getByRole('radio', { name: 'Hi, I am the UI.Vision IDE' }).check()   // check() to click/check radio button

    await page.waitForTimeout(5000)

})

test.only("nested frame", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/autoplay")
    // for frame here we use framelocator but for mutiple frame we have take position
    //  of frame eg first or nth for that we cannot use framelocator
    //const frame = page.frameLocator('iframe').first()   ---- deprecated  

    const frame = page.locator('iframe').nth(0).contentFrame()
    const innerframe = frame.frameLocator('iframe').locator("#innerInput")

    await innerframe.fill("Akash")

    await page.waitForTimeout(5000)
})
