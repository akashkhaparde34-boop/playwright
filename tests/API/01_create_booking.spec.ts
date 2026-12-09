import { test, expect } from "@playwright/test"

test("create booking", async ({ request }) => {
    const BASEURL = "https://restful-booker.herokuapp.com"

    const requestpayload = {

        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"

    }
    const response = await request.post(`${BASEURL}/booking`, { data: requestpayload })

    const responsepayload = await response.json()

   // console.log(responsepayload)

    expect(response.status()).toBe(200)
    expect(response.statusText()).toBe("OK")

    expect (responsepayload).toHaveProperty("booking")
    expect (responsepayload).toHaveProperty("bookingid")

    const bookingobject = responsepayload.booking
/*    
    expect (bookingobject).toMatchObject({   // we can match any one single value or all value also 
        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
       // "depositpaid": true,
       // "bookingdates": {
         //   "checkin": "2018-01-01",
          //  "checkout": "2019-01-01" },
        "additionalneeds": "Breakfast"
    })
*/
    const bookdateobj = bookingobject.bookingdates
    expect(bookdateobj).toMatchObject({
      
        //"checkin": "2018-01-01",
        "checkout": "2019-01-01",
       

    })
})