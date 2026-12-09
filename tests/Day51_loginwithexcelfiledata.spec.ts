//This script runs the same login test once for every row in an Excel file (valid, wrong, and empty credentials) and checks the expected result for each.
//Login data is read from an Excel file instead of being written inside the code.
//install dependency by running this code -  npm install xlsx
import { test, expect } from "@playwright/test"    //Imports "test" (to define a test case) and "expect" (to write assertions/checks) from Playwright.
import fs from "fs"                                //Node.js's file system module. Not used in this script, so you can delete this line.
import * as XLSX from 'xlsx'                       //Imports the xlsx library, used to read Excel files and convert them into JavaScript data.

//Save the excel file as Excel Workbook (*.xlsx) and paste it in the tests/storage folder. Close the file before running the test.
const excelpath = "tests/storage/logindataexcel.xlsx"   //The file path where the credentials are stored and read from.
const workbook = XLSX.readFile(excelpath)               //Opens the Excel file and loads the whole workbook (all sheets) into memory.
const sheetname = workbook.SheetNames[0]                 //Gets the name of the first sheet in the workbook (SheetNames is a list of all sheet names).
const worksheet = workbook.Sheets[sheetname]             //Gets the actual sheet data using that sheet name.

//Converts the sheet into an array of objects, one object per row, and stores it in logindata. Row 1 (header) becomes the property names (email, password, validity). "any" means TypeScript does not check its type.
//{ defval: "" } means an empty cell becomes "" (empty text) instead of being missing, so fill() does not fail on the empty row.
const logindata: any = XLSX.utils.sheet_to_json(worksheet,{ defval: "" })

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