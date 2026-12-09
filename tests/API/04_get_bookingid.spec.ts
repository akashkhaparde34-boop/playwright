import { test, expect } from "@playwright/test"


test("create booking", async ({ request }) => {
    const BASEURL = "https://restful-booker.herokuapp.com"


    const firstname = "Josh"
    const lastname = "Allen"

    const response = await request.get(`${BASEURL}/booking`, {

        params: {
            firstname,
            lastname
        }
    })
    const getresponse = await response.json()
    console.log(getresponse)

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")
})