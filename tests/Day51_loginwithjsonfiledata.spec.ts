//This script runs the same login test 3 times with different data (valid, wrong, and empty credentials) and checks the expected result for each.
//its takes login stored credential data from json file 
import { test, expect } from "@playwright/test"
import fs from "fs"


const jsonpath = "tests/storage/logincredjson.json"    //The file path where crednetial will be saved and read from
const logincred = JSON.parse(fs.readFileSync(jsonpath, 'utf-8')) //It reads the JSON file at jsonpath as text and converts that text into a JavaScript array/object stored in logincred.
// if (!Array.isArray(logincred)) {
//     throw new Error("JSON must be an array, but got: " + JSON.stringify(logincred))
// }
for (const [email, password, validity] of logincred) {

    //Defines one test per row. The backticks build a unique test name using the row's email and password. { page } is the built-in browser tab given to each test.
    test(`Data paremeterization login ${email} and ${password}`, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/login")      //Opens the login page.
        await page.locator("#Email").fill(email)                        //Finds the Email box by its id and types the email from the current row.
        await page.locator("#Password").fill(password)                  //Finds the Password box by its id and types the password from the current row.
        await page.locator('[value="Log in"]').click()                  //Finds the button whose value attribute is "Log in" and clicks it.


        //Checks the third column of the current row to decide which result to verify.

        if (validity === 'valid') {
            const logouttext = page.locator('.ico-logout')       //Finds the "Log out" link by its class. No await needed because a locator is only a reference, not an action.
            await expect(logouttext).toBeVisible()              //Asserts the Log out link is visible, which proves the login succeeded.

        }

        else {

            const error = page.locator('.validation-summary-errors')   //Finds the red error message box by its class.
            await expect(error).toBeVisible()                  //Asserts the error message is visible, which proves the login was rejected.
        }
    })
}