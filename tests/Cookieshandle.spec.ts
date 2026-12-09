//This script logs in once, saves the session cookies to a file, then reuses those cookies in a second test to skip the login.
import { test, expect, chromium } from "@playwright/test"
import fs from "fs"   //Node.js's file system module, used to read and write the cookie file.
const path = "tests/storage/cookies.json" //The file path where cookies will be saved and read from
//Runs the tests in this file one after another, in order, and skips the rest if one fails. This is needed because test 2 depends on the cookie file created by test 1.
test.describe.configure({ mode: 'serial' })
// Defines the test. The { } is an empty destructure, meaning no built-in fixtures (page, context) are used. That is why the browser is created manually.
test("store login credential cookies", async ({ }) => {

    const browser = await chromium.launch()  //Launches a Chromium browser (headless by default).
    const context = await browser.newContext()  // Creates a fresh browser context (like an incognito profile with its own cookies and storage).
    const page = await context.newPage()       //Opens a new tab in that context.

    await page.goto("https://sdetqa.vercel.app/login_app")

    await page.locator('[placeholder="Enter username"]').fill("admin")
    await page.locator('[placeholder="Enter password"]').fill("admin123")
    await page.locator('[value="cookie"]').nth(0).check()
    await page.locator('[type="submit"]').click()
    await expect(page.getByText('Dashboard')).toBeVisible()
    //Gets all cookies from the browser context as an array of objects (name, value, domain, path, expires, etc.).
    let cookies = await context.cookies()
    fs.writeFileSync(path, JSON.stringify(cookies, null, 2))  // Converts the cookies to a JSON string (null, 2 gives 2-space indentation) and writes it to cookies.json.

})

test("login by using stored cookies", async ({ }) => {

    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    const readfile = JSON.parse(fs.readFileSync(path, 'utf8'))  // Reads the file as text and parses it back into a JavaScript array of cookie objects.
    await context.addCookies(readfile)  // Injects the saved cookies into the new context, so the browser now looks like it is already logged in.
    await page.goto("https://sdetqa.vercel.app/login_app")
    await expect(page.getByText('Dashboard')).toBeVisible()
    await page.waitForTimeout(5000)
})