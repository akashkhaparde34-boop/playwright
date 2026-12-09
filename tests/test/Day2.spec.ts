import { test, expect } from "@playwright/test"
import { Day2 } from "../page/Day2"

test("day2 test case", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app#")
    const day2 = new Day2(page)

    await day2.day2titlevalue()

    await expect(day2.titlevalue).toHaveText('4,821Total Runs')
})