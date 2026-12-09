import { test, expect } from "@playwright/test"
import { Day52 } from "../page/Day52"
import fs from "fs"


const jsonpath = "tests/storage/logincredjson.json"    //The file path where crednetial will be saved and read from
const logincredential = JSON.parse(fs.readFileSync(jsonpath, 'utf-8'))

for (const { email, password, validity } of logincredential) {

    test(`Day52 test 56case ${email}`, async ({ page }) => {

        // for access env data 
        const url = process.env.URL
        // const email = process.env.EMAIL
        // const password = process.env.PASSWORD

        // const email = "akashkhaparde34@gmail.com"
        // const password = "Mypass@"

        // if (!url || !email || !password) {
        //     throw new Error("link or email or password not available")
        // }

        if (!url) {
            throw new Error("link not available")
        }

        await page.goto(url)
        const day52 = new Day52(page)
        await day52.login(email, password, validity)

        const assert = day52.getvalidation()

        if (validity === 'valid') {

            await expect(assert.logoutText).toBeVisible()              //Asserts the Log out link is visible, which proves the login succeeded.

        }

        else {
            await expect(assert.error).toBeVisible()                  //Asserts the error message is visible, which proves the login was rejected.
        }
    })
}