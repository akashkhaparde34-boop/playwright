import { test, expect } from "@playwright/test"

// // test("sign up", async ({ page }) => {

// //     await page.goto("http://localhost:3000/")
// //     await page.locator('.switch-link').click()

// //     // const title = page.locator('.tagline')
// //     //  expect(title).toBeVisible()
// //     const createacc = page.getByText('Create Account')  //Login
// //     expect(createacc).toBeVisible()


// //     await page.locator('#registerFirstName').fill("vijay")
// //     await page.locator('#registerLastName').fill("salgoankar")
// //     await page.locator('#registerEmail').fill("vijaysal@gmail.com")
// //     await page.locator('#registerPhone').fill("8574859658")
// //     await page.locator('#registerPassword').fill("vijay@56")
// //     await page.locator("button[type ='submit']").click()



//     await page.waitForTimeout(5000)
// })

//import { test, expect } from "@playwright/test"
//import fs from "fs"
import * as XLSX from 'xlsx'

const excelpath = "tests/storage/ecommerceAmol.xlsx"
const workbook = XLSX.readFile(excelpath)
const sheetname = workbook.SheetNames[0]
const worksheet = workbook.Sheets[sheetname]

const logindata: any = XLSX.utils.sheet_to_json(worksheet, { defval: "" })

for (const data of logindata) {
    test(`sign up ${data.First_name},${data.Last_Name},${data.Email},${data.Phone_no},${data.Password},${data.status}`, async ({ page }) => {
        await page.goto("http://localhost:3000/")
        await page.locator('.switch-link').click()
        await page.locator('#registerFirstName').fill(data.First_name)
        await page.locator('#registerLastName').fill(data.Last_Name)
        await page.locator('#registerEmail').fill(data.Email)
        await page.locator('#registerPhone').fill(String(data.Phone_no))
        await page.locator('#registerPassword').fill(data.Password)
        await page.locator("button[type ='submit']").click()

        if (data.status === 'Done') {
            const login = page.getByText('Login')  //
            await expect(login).toBeVisible()
        }
        else {
            const errormsg = page.locator('#registerMessage')
            await expect(errormsg).toBeVisible()
        }
        //await page.pause()
    })
}