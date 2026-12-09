// 1- scroll by Pixel 
//2  - scroll to specific elememt 
// 3 - bottom of the document 
// 4 - scroll infinite time -> logic 


// 1 - scroll by pixel
import { test, expect } from "@playwright/test"

test("scroll by pixel", async ({ page }) => {

    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

    await page.evaluate(() => window.scrollTo(0, 600))

    await page.waitForTimeout(5000)

    const scrollpixelvalue = await page.evaluate(() => window.scrollY)

    console.log(scrollpixelvalue)
})
// 2 - scroll to specific element 

test("scroll to specific element", async ({ page }) => {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

    const flag = page.getByAltText("Flag of Canada")

    await flag.scrollIntoViewIfNeeded()
    await expect(flag).toBeVisible()
    await page.waitForTimeout(5000)


})

// 3 - scroll to bottom of the document 
test("scroll to bottom of element", async ({ page }) => {
    await page.goto("https://www.worldometers.info/geography/flags-of-the-world/")

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))  // this use to scroll to bottom of the page

    await page.waitForTimeout(5000)

})
// // 4 - scroll infinite time -> logic 

test("scroll infinite time", async ({ page }) => {
    await page.goto("https://www.booksbykilo.in/children-books")


    while (true) {
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
        await page.waitForTimeout(5000)

    }

})

//-----------------------BY using for loop for fixed  pixel ----------------
//Use a for loop with a fixed number of iterations. Each pass scrolls a set number of pixels, so the test ends on its own.
//Scroll down to 5000px total, in steps of 500px

test.only("scroll 5000 pixels with for loop", async ({ page }) => {
    await page.goto("https://www.youtube.com/", {
        waitUntil: "domcontentloaded",
    });

    for (let i = 0; i < 2; i++) {          // 10 steps x 500px = 5000px
        await page.evaluate(() => window.scrollBy(0, 100));
        await page.waitForTimeout(5000);       // short pause so lazy content can load
    }

    const scrollY = await page.evaluate(() => window.scrollY);
    console.log("Scrolled to:", scrollY);
    expect(scrollY).toBeGreaterThan(0);
});