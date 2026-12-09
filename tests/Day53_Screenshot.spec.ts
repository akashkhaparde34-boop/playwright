import { test, expect } from "@playwright/test"

// Runs before every test: opens the McAfee homepage.
// "domcontentloaded" waits only for the HTML to be parsed (faster than the default "load",
// which also waits for images, stylesheets, etc.)
test.beforeEach(async ({ page }) => {
    await page.goto("https://www.mcafee.com/", { waitUntil: "domcontentloaded" })
})

// Test case 1: Screenshot of the visible viewport only (what you see without scrolling)
test("screenshot of page", async ({ page }) => {
    await page.screenshot({ path: 'ScreenshotTestScript/01_page_screenshot of page.png' })
})

// Test case 2: Full-page screenshot
// fullPage: true captures the entire scrollable page, top to bottom
test("screenshot of full page", async ({ page }) => {
    await page.screenshot({
        path: 'ScreenshotTestScript/02_full_screenshot of page.png',
        fullPage: true
    })
})

// Test case 3: Screenshot with reduced quality (smaller file size)
// "quality" (0-100) works only for JPEG, not PNG. The .jpg extension makes Playwright save as JPEG.
// quality: 10 gives a heavily compressed, low-quality image
test("quality screenshot", async ({ page }) => {
    await page.screenshot({
        path: 'ScreenshotTestScript/03_quality_page_screenshot of page.jpg',
        quality: 10
    })
})

// Test case 4: Screenshot of a specific rectangular region (dimension-wise)
// clip defines the area to capture, in pixels from the top-left of the page:
// x, y = starting point; width, height = size of the area
test("dimension screenshot", async ({ page }) => {
    await page.screenshot({
        path: 'ScreenshotTestScript/04_dimension_page_screenshot of page.png',
        clip: {
            x: 100,       // 100px from the left edge
            y: 100,       // 100px from the top edge
            width: 200,   // capture 200px wide
            height: 200   // capture 200px tall
        }
    })
})

// Test case 5: Screenshot of a single element (locator)
// Finds the element by its alt text ("McAfee", typically the logo image) and captures only that element
test("locator screenshot", async ({ page }) => {
    const McAfee = page.getByAltText('McAfee')
    await McAfee.screenshot({ path: 'ScreenshotTestScript/05_locator_page_screenshot of page.jpg' })
})


// Test case 6: Masked screenshot
// Takes a viewport screenshot but covers the given element(s) with a solid colored box.
// Useful for hiding dynamic or sensitive content (logos, ads, timestamps, user data).
test("Masked screenshot", async ({ page }) => {
    // Locator for the element to hide (the McAfee image)
    const McAfee = page.getByAltText('McAfee')

    await page.screenshot({
        path: 'ScreenshotTestScript/06_Masked_page_screenshot of page.png',

        // mask: array of locators to cover. Default mask color is pink (#FF00FF).
        // Can be changed with the maskColor option, e.g. maskColor: '#000000e8'
        mask: [McAfee]
    })
})

// Test case 7: Screenshot with transparent background and animations disabled
test("transparent background and animation disable screenshot", async ({ page }) => {
    await page.screenshot({
        path: 'ScreenshotTestScript/07_background_page_screenshot of page.png',

        // omitBackground: true makes the default white page background transparent.
        // Works only for PNG (JPEG has no transparency). Pages that set their own
        // background color, like most websites, will still show it.
        omitBackground: true,

        // animations: "disabled" fast-forwards finite CSS animations/transitions to their end state
        // and cancels infinite ones, so the screenshot is stable and not captured mid-animation.
        animations: "disabled"
    })
})
// ---------------------------------------------------------------
// Test case 8: Screenshot with a dynamic (timestamp) file name
// ---------------------------------------------------------------
test("dynamic screenshot file name with timestamp", async ({ page }) => {
    // Date.now() returns the current time in milliseconds (e.g. 1796640000000).
    // It changes every run, so each file name is unique.
    const timestamp = Date.now()

    // Manual screenshot. Saved at the given path.
    // Because the name has a timestamp, the old screenshot is NOT overwritten.
    await page.screenshot({
        path: `ScreenshotTestScript/08dynamictimestamp_${timestamp}.png`,
    })
})

// ---------------------------------------------------------------
// Test case 9: Use the test title in the file name
// ---------------------------------------------------------------
// The second argument `testinfo` gives details about the running test
// (title, retry count, project name, output path, etc.).
test("extract file name", async ({ page }, testinfo) => {

    const timestamp = Date.now()

    // testinfo.title = the test name ("extract file name").
    // Result: ScreenshotTestScript/extract file name_1796640000000.png
    // Tip: the title has spaces, so consider replacing them with "_".
    let filename = `ScreenshotTestScript/${testinfo.title}_${timestamp}.png`

    // Take the screenshot and save it at that path.
    await page.screenshot({ path: filename })
})

// Test case 10: Save the screenshot AND attach it to the HTML report
test.only("attached screenshot to report", async ({ page }, testinfo) => {

    const timestamp = Date.now()

    // Build a unique file name using the test title + timestamp.
    let filename = `ScreenshotTestScript/${testinfo.title}_${timestamp}.png`

    // Save the screenshot to disk.
    await page.screenshot({ path: filename })

    // Attach the saved file to the test report.
    //   1st argument: name shown in the report ("image screenshot")
    //   path:         file to attach
    //   contentType:  file type, so the report shows it as an image
    // Open it with: npx playwright show-report -> open the test -> Attachments.
    await testinfo.attach("image screenshot", { path: filename, contentType: 'image/png' })
})