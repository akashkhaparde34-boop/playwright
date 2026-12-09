
// this script is for login webwepage but skip login functionality by using session storage 

import { test, chromium, expect } from "@playwright/test"
import fs from 'fs'
test("session storage login", async ({ }) => {

    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    const sessionlogindata = JSON.parse(fs.readFileSync('tests/storage/session_storage.json', 'utf8'))

    await context.addInitScript((storage) => {
        for (const key in storage) {
            sessionStorage.setItem(key, storage[key])
        }
    }, sessionlogindata)

    await page.goto("https://sdetqa.vercel.app/login_app")

    await expect(page.getByText("Dashboard")).toBeVisible()

    await page.waitForTimeout(7000)

})
