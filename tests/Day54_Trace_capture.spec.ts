import { test, expect, chromium } from "@playwright/test"
//import { trace } from "node:console"

test("trace capture", async ({ }, testinfo) => {

    const browser = await chromium.launch()

    const context = await browser.newContext()

    const page = await context.newPage()

    await context.tracing.start({

        screenshots: true,
        snapshots: true,
        sources: true
    })
    await page.goto("https://demowebshop.tricentis.com/")
    const inputbox = page.locator("input#newsletter-email")
    await inputbox.fill("product")
    const newsletter = page.locator(".newsletter-subscribe-button")
    await newsletter.click()


    const tracepath = `trace/trace-${Date.now()}.zip`

    await context.tracing.stop({

        path: tracepath

    })

    await testinfo.attach('trace view', {
        path: tracepath
    })
    await context.close()
    await browser.close()
})