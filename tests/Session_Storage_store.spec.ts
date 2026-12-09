
import { chromium, test } from "@playwright/test"
import fs from 'fs'
async function Sessiondata() {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/login_app")

    await page.locator('[placeholder="Enter username"]').fill("admin")
    await page.locator('[placeholder="Enter password"]').fill("admin123")
    await page.locator('[value="sessionStorage"]').click()
    await page.locator('[type="submit"]').click()
    // await page.waitForSelector("getByText('Dashboard')", { state: "visible" })

    //create function of page.evaluate on evaluate has session storage method to storage session 
    const sessionfile = await page.evaluate(() => {

        return sessionStorage
    })
    fs.writeFileSync("tests/storage/session_storage.json", JSON.stringify(sessionfile))
}
test("store session data", async () => {


    await Sessiondata()
})