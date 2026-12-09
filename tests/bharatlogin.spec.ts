import { test, expect } from "@playwright/test"
//import { json } from "node:stream/consumers"
import fs from "fs"


const jsonak = "tests/storage/loginbharat.json"
const logincredial = JSON.parse(fs.readFileSync(jsonak, 'utf-8')) ///It reads the JSON file  


for (const [email, password, validity] of logincredial) {
    test(`logindtawithjson ${email} and ${password}`, async ({ page }) => {

        await page.goto("http://localhost:3000/")
        await page.locator('#loginEmail').fill(email)
        await page.locator('#loginPassword').fill(password)
        await page.locator("button[type='submit']").click()

        if (validity === 'valid') {
            const logout = page.locator('#logoutButton')
            await expect(logout).toBeVisible()
            //await page.pause()
        }
        else {
            // console.log("test case fail")
            const errormessage = page.locator('#loginMessage')
            await expect(errormessage).toBeVisible()

        }
        // await page.pause()
    })

}
