// create >> retrieve >> update >>> delete 

import { test, expect } from "@playwright/test"
import fs from "fs"
test("test crud operation", async ({ request }) => {



    function readJson(filepath: string) {
        return JSON.parse(fs.readFileSync(filepath, 'utf-8'))

    }
    const BASEURL = "https://restful-booker.herokuapp.com"

    const createpayload = readJson("tests/storage/01_create_api.json")

    const createresponse = await request.post(`${BASEURL}/booking`, { data: createpayload })

    const createresponsepayload = await createresponse.json()

    //console.log(`${created load}createresponsepayload)

    const bookingid = createresponsepayload.bookingid
    console.log(bookingid)

    //GET API

    const getresponse = await request.get(`${BASEURL}/booking/${bookingid}`)
    const getresponsepayload = await getresponse.json()
    //console.log(getresponsepayload)

    // create token 
    const tokenpayload = readJson("tests/storage/token.json")

    const tokenresponse = await request.post(`${BASEURL}/auth`, { data: tokenpayload })
    const tokenresponsepayload = await tokenresponse.json()
    //console.log(tokenresponsepayload)

    const token = tokenresponsepayload.token  // extracted token 
    console.log(token)
    /*
    //partial update 
   const partialUpdatepayload = readJson("tests/storage/partial_update.json")
   const partialupdateresponse = await request.patch(`${BASEURL}/booking/${bookingid}`,
     {

         headers:
         {
             "Content-Type": "application/json",
             "Cookie": `token=${token}`
         },
         data: partialUpdatepayload
     })
   const partialresponse = await partialupdateresponse.json()
   console.log(partialresponse)
     
   // full update 
   const fullUpdatepayload = readJson("tests/storage/full_update.json")
   const fullupdateresponse = await request.put(`${BASEURL}/booking/${bookingid}`,
       {
           headers:
           {
               "Cookie": `token=${token}`
           },
           data: fullUpdatepayload
       })
   const fullresponse = await fullupdateresponse.json()
   console.log(fullresponse)
    */
    // delete booking 

    const deletebookingpayload = await request.delete(`${BASEURL}/booking/${bookingid}`,
        {

            headers:
            {
                "Cookie": `token=${token}`
            },
        })
    //const deletebookingresponse = await deletebookingpayload.json()  // this we can't use because -The DELETE endpoint on restful-booker doesn't return JSON ,It responds with a plain-text body (Created) and status 201
    //console.log(deletebookingresponse)
    expect(deletebookingpayload.status()).toBe(201)
    expect(deletebookingpayload.statusText()).toBe("Created")

    // Verify the booking is really deleted/gone
    const verifyResponse = await request.get(`${BASEURL}/booking/${bookingid}`);
    expect(verifyResponse.status()).toBe(404);
    expect(verifyResponse.statusText()).toBe("Not Found")


})


