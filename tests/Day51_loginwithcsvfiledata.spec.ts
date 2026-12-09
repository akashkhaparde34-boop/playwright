//This script runs the same login test once for every row in a CSV file (valid, wrong, and empty credentials) and checks the expected result for each.
//Login data is read from a CSV file instead of being written inside the code.
//install dependency by run coe-  npm install csv-parse 
import { test, expect } from "@playwright/test"    //Imports "test" (to define a test case) and "expect" (to write assertions/checks) from Playwright.
import fs from "fs"                                //Node.js's file system module, used to read the CSV file.
import { parse } from "csv-parse/sync"             //Imports the "parse" function of the csv-parse library, which converts CSV text into JavaScript objects (sync = waits until done).
//save excel file with fille type as - CSV (Comma delimited) (*.csv) and paste in folder by open storage click on reveal in file explorer
const csvnpath = "tests/storage/logindata.csv"     //The file path where the credentials are stored and read from.
const csvfiledata = fs.readFileSync(csvnpath, 'utf8')   //Reads the CSV file as plain text (one long string).

//Converts the CSV text into an array of objects, one object per row, and stores it in logindata. "any" means TypeScript does not check its type.
const logindata: any = parse(csvfiledata, {
    columns: true,            //Uses the first row of the CSV as property names (email, password, validity), so each row becomes { email, password, validity }.
    skip_empty_lines: true    //Ignores blank lines in the file so they don't create empty rows.
})

//Loops over each row object. The loop runs once per row, so one test is created per row.
for (const data of logindata) {

    //Defines one test per row. The backticks build a unique test name using the row's email and password. { page } is the built-in browser tab given to each test.
    test(`Data paremeterization login ${data.email} and ${data.password}`, async ({ page }) => {
        await page.goto("https://demowebshop.tricentis.com/login")      //Opens the login page.
        await page.locator("#Email").fill(data.email)                   //Finds the Email box by its id and types the email from the current row.
        await page.locator("#Password").fill(data.password)             //Finds the Password box by its id and types the password from the current row.
        await page.locator('[value="Log in"]').click()                  //Finds the button whose value attribute is "Log in" and clicks it.

        //Checks the validity column of the current row to decide which result to verify.
        if (data.validity === 'valid') {
            const logouttext = page.locator('.ico-logout')       //Finds the "Log out" link by its class. No await needed because a locator is only a reference, not an action.
            await expect(logouttext).toBeVisible()               //Asserts the Log out link is visible, which proves the login succeeded.
        }

        //Runs for every row marked "invalid".
        else {
            const error = page.locator('.validation-summary-errors')   //Finds the red error message box by its class.
            await expect(error).toBeVisible()                          //Asserts the error message is visible, which proves the login was rejected.
        }
    })
}