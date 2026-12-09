import { Locator, Page } from "@playwright/test";

export class Day52 {
    private readonly email: Locator
    private readonly password: Locator
    private readonly submit: Locator
    private readonly logoutText: Locator
    private readonly error: Locator



    constructor(page: Page) {
        this.email = page.locator("#Email")
        this.password = page.locator("#Password")
        this.submit = page.locator('[value="Log in"]')
        this.logoutText = page.locator('.ico-logout')
        this.error = page.locator('.validation-summary-errors')

    }

    async login(email: string, password: string, validity: string) {
        await this.email.fill(email)
        await this.password.fill(password)
        await this.submit.click()
    }
    getvalidation(): { logoutText: Locator, error: Locator } {
        return {
            logoutText: this.logoutText,
            error: this.error
        }

    }
}