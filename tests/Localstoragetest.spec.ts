
import { chromium, test, expect } from "@playwright/test"
test("local storage login", async ({ }) => {


    const browser = await chromium.launch()
    const context = await browser.newContext({ storageState: 'tests/storage/local_storage.json' })
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/login_app")

    await expect(page.getByText("Dashboard")).toBeVisible()

    await page.waitForTimeout(5000)

})
test("local storage3 login", async ({ }) => {


    const browser = await chromium.launch()
    const context = await browser.newContext({ storageState: 'tests/storage/local_storage3.json' })
    const page = await context.newPage()

    await page.goto("https://sdetqa.vercel.app/login_app")

    await expect(page.getByText("Dashboard")).toBeVisible()

    await page.waitForTimeout(5000)

}) 