// This script logs in as two different users, saves each user's session (cookies + localStorage) to its own file,
//  and reuses them later to skip the login.

import { chromium, test } from "@playwright/test"

async function localstorage() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/login_app")

    await page.locator('[placeholder="Enter username"]').fill("admin")
    await page.locator('[placeholder="Enter password"]').fill("admin123")
    //await page.locator('[value="cookie"]').nth(0).check()
    await page.locator('[value="localStorage"]').check()
    await page.locator('[type="submit"]').click()
    // await page.waitForSelector("getByText('Dashboard')", { state: "visible" })
    await context.storageState({ path: 'tests/storage/local_storage.json' }) // Saves the context's cookies and localStorage to a JSON file. Later tests can load it with storageState to start already logged in.
}

async function localstorage3() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/login_app")

    await page.locator('[placeholder="Enter username"]').fill("testuser1 ")
    await page.locator('[placeholder="Enter password"]').fill("testuser123 ")
    //await page.locator('[value="localStorage"]').check()
    await page.locator('[type="submit"]').click()
    await context.storageState({ path: 'tests/storage/local_storage3.json' })

}

test("calling function", async () => {

    await localstorage()
    await localstorage3()
})