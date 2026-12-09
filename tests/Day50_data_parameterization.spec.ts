import { test, expect } from "@playwright/test"

const dataset: string[] = ['laptop', 'Gift Card', 'Computer', 'smartphone']

for (const saerchitem of dataset) {
    // It defines a Playwright test whose title is built dynamically from the variable saerchitem, so a loop over a data set creates one uniquely named test per value.
    test(`Data parameterization ${saerchitem}`, async ({ page }) => {  // >> to send every time dynamically unique name for each loop of search item ,we have to write like this 
        await page.goto("https://demowebshop.tricentis.com/")
        await page.locator('input#small-searchterms').fill(saerchitem)
        await page.locator('input[value="Search"]').click()

        await page.waitForTimeout(5000)
    })



}