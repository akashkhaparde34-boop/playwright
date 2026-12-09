import { test, expect } from "@playwright/test"
import fs from "fs"
import { faker } from '@faker-js/faker'
import { DateTime } from 'luxon'
test("create booking test", async ({ request }) => {


    const BASEURL = "https://restful-booker.herokuapp.com"

    const firstname = faker.person.firstName()
    const lastname = faker.person.lastName()
    const totalprice = faker.number.int({ min: 200, max: 600 })
    const depositpaid = faker.datatype.boolean()
    const checkin = DateTime.now().toFormat("yyyy-mm-dd")
    const checkout = DateTime.now().plus({ day: 7 }).toFormat("yyyy-mm-dd")
    const additionalneeds = "test"


    const requestpayload = {

        firstname: firstname,
        lastname: lastname,
        totalprice: totalprice,
        depositpaid: depositpaid,
        bookingdates: {
            checkin: checkin,
            checkout: checkout
        },
        additionalneeds: additionalneeds
    }
    const response = await request.post(`${BASEURL}/booking`, { data: requestpayload })
    const responsepayload = await response.json()
    console.log(responsepayload)

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")

})