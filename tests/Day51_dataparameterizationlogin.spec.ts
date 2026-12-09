//This script runs the same login test 3 times with different data (valid, wrong, and empty credentials) and checks the expected result for each.
import { test, expect } from "@playwright/test"  //Imports "test" (to define a test case) and "expect" (to write assertions/checks) from Playwright.
//Test data table: each row is [email, password, expected result]. string[][] means an array of arrays of text.

const logindata: string[][] = [

    ["akashkhaparde34@gmail.com", "Mypass@", "valid"],   //Row 1: correct credentials, login should succeed.
    ["invaliduser@gmail.com", "test123", "invalid"],     //Row 2: wrong credentials, login should fail.
    ["", "", "invalid"]                                  //Row 3: empty fields, login should fail.
]
//Loops over each row and unpacks it into 3 variables (email, password, validity). The loop runs 3 times, so 3 tests are created.
for (const [email, password, validity] of logindata) {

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