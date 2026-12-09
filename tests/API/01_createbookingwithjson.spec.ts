import { test, expect } from "@playwright/test"

import fs from "fs"
test("create booking json", async ({ request }) => {

    //Read file → send it to API → get response → extract booking → verify it matches what you sent.

    const jsonFilepath = "tests/storage/01_create_api.json"
    const requestpayload = JSON.parse(fs.readFileSync(jsonFilepath, "utf-8"))
    const BASEURL = "https://restful-booker.herokuapp.com"
    const response = await request.post(`${BASEURL}/booking`, { data: requestpayload })
    const responsepayload = await response.json()
    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")
    const bookingobject = responsepayload.booking
    expect(bookingobject).toMatchObject(requestpayload)

})