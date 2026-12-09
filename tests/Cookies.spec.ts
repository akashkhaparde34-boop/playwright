import { test, expect, chromium } from "@playwright/test"

test("Cookies", async ({ }) => {

    //browser => context => page
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://playwright.dev/")

    // add cookies 
    await context.addCookies([
        {
            name: 'text',             // manual adding cookies 
            value: 'value',
            domain: 'playwright.dev',
            path: '/',
        },                             // use , to add more cookies
        {
            name: 'val',
            value: 'text',
            url: 'https://www.example.com',

        }

    ])
    let cookies = await context.cookies()  // Fetches all cookies currently stored in the browser context and saves them in the cookies array.
    // to print cookies 
    console.log("cookies", cookies)

    //Deletes all cookies from the context
    await context.clearCookies()

    //Reads the cookies again into the same variable.
    cookies = await context.cookies()

    //Prints the new result, which should be an empty array: []
    console.log("after clearing cookies", cookies)
})