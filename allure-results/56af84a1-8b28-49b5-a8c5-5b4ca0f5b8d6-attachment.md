# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test\Day2.spec.ts >> day2 test case
- Location: tests\test\Day2.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTitle('4,821 Total Runs')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic: action performed!
  - banner [ref=e2]:
    - generic [ref=e3]: Playwright Practice Lab
    - heading "Master Locator Strategies" [level=1] [ref=e6]
    - paragraph [ref=e7]: A hands-on reference page with real elements for every Playwright locator method. Build your tests against elements that actually exist.
    - generic [ref=e8]:
      - generic [ref=e9]: getByRole()
      - generic [ref=e10]: getByText()
      - generic [ref=e11]: getByLabel()
      - generic [ref=e12]: getByPlaceholder()
      - generic [ref=e13]: getByAltText()
      - generic [ref=e14]: getByTitle()
      - generic [ref=e15]: getByTestId()
  - main [ref=e16]:
    - generic [ref=e17]:
      - generic [ref=e18]:
        - generic [ref=e19]: "01"
        - generic [ref=e20]:
          - heading "Role-based Locators" [level=2] [ref=e21]
          - text: getByRole()
      - generic [ref=e22]:
        - generic [ref=e23]: "await page.getByRole('button', { name: 'Sign In' }).click();"
        - paragraph [ref=e24]:
          - text: "Navigation (role:"
          - code [ref=e25]: link
          - text: )
        - navigation "Main Navigation" [ref=e26]:
          - link "Dashboard" [ref=e27] [cursor=pointer]:
            - /url: "#"
          - link "Projects" [ref=e28] [cursor=pointer]:
            - /url: "#"
          - link "Reports" [ref=e29] [cursor=pointer]:
            - /url: "#"
          - link "Settings" [ref=e30] [cursor=pointer]:
            - /url: "#"
        - paragraph [ref=e31]:
          - text: "Headings (role:"
          - code [ref=e32]: heading
          - text: )
        - heading "Welcome to the Dashboard" [level=2] [ref=e33]
        - heading "Your projects at a glance" [level=3] [ref=e34]
        - paragraph [ref=e35]:
          - text: "Buttons (role:"
          - code [ref=e36]: button
          - text: )
        - generic [ref=e37]:
          - button "Sign In" [ref=e38] [cursor=pointer]
          - button "Create Account" [ref=e39] [cursor=pointer]
          - button "Delete" [ref=e40] [cursor=pointer]
          - button "Save Changes" [ref=e41] [cursor=pointer]
        - paragraph [ref=e42]:
          - text: "Checkboxes & Radio (role:"
          - code [ref=e43]: checkbox
          - text: /
          - code [ref=e44]: radio
          - text: )
        - generic [ref=e45]:
          - generic [ref=e46] [cursor=pointer]:
            - checkbox "Subscribe to newsletter" [ref=e47]
            - text: Subscribe to newsletter
          - generic [ref=e48] [cursor=pointer]:
            - checkbox "Enable notifications" [checked] [ref=e49]
            - text: Enable notifications
          - generic [ref=e50] [cursor=pointer]:
            - radio "Free Plan" [ref=e51]
            - text: Free Plan
          - generic [ref=e52] [cursor=pointer]:
            - radio "Pro Plan" [checked] [ref=e53]
            - text: Pro Plan
        - paragraph [ref=e54]:
          - text: "Table (role:"
          - code [ref=e55]: table
          - text: )
        - table [ref=e56]:
          - rowgroup [ref=e57]:
            - row [ref=e58]:
              - columnheader "Name" [ref=e59]
              - columnheader "Status" [ref=e60]
              - columnheader "Score" [ref=e61]
              - columnheader "Action" [ref=e62]
          - rowgroup [ref=e63]:
            - row [ref=e64]:
              - cell "Alpha Test Suite" [ref=e65]
              - cell "● Active" [ref=e66]
              - cell "98%" [ref=e68]
              - cell [ref=e69]:
                - button "Run" [ref=e70] [cursor=pointer]
            - row [ref=e71]:
              - cell "Beta Integration" [ref=e72]
              - cell "● Pending" [ref=e73]
              - cell "72%" [ref=e75]
              - cell [ref=e76]:
                - button "Run" [ref=e77] [cursor=pointer]
            - row [ref=e78]:
              - cell "Gamma E2E Flow" [ref=e79]
              - cell "● Error" [ref=e80]
              - cell "41%" [ref=e82]
              - cell [ref=e83]:
                - button "Run" [ref=e84] [cursor=pointer]
    - generic [ref=e85]:
      - generic [ref=e86]:
        - generic [ref=e87]: "02"
        - generic [ref=e88]:
          - heading "Text-based Locators" [level=2] [ref=e89]
          - text: getByText()
      - generic [ref=e90]:
        - generic [ref=e91]: await page.getByText('Welcome, John!').isVisible();
        - generic [ref=e92]:
          - generic [ref=e93]:
            - paragraph [ref=e94]: Welcome, John! 👋
            - paragraph [ref=e95]:
              - text: You have
              - strong [ref=e96]: 3 pending tasks
              - text: and
              - strong [ref=e97]: 12 passing tests
              - text: today.
          - generic [ref=e98]:
            - generic [ref=e99]:
              - paragraph [ref=e100]: Latest Build
              - paragraph [ref=e101]: "Build #4821 Passed"
            - generic [ref=e102]:
              - paragraph [ref=e103]: Environment
              - paragraph [ref=e104]: Production Ready
          - generic [ref=e105]:
            - paragraph [ref=e106]: Fruit list (for list item filtering)
            - list [ref=e107]:
              - listitem [ref=e108]: Apple
              - listitem [ref=e109]: Banana
              - listitem [ref=e110]: Orange
              - listitem [ref=e111]: Mango
          - generic [ref=e112]:
            - generic [ref=e113]: ℹ️
            - generic [ref=e114]:
              - text: Your free trial expires in
              - strong [ref=e115]: 7 days
              - text: . Upgrade to Pro to keep all features.
    - generic [ref=e116]:
      - generic [ref=e117]:
        - generic [ref=e118]: "03"
        - generic [ref=e119]:
          - heading "Label-based Locators" [level=2] [ref=e120]
          - text: getByLabel()
      - generic [ref=e121]:
        - generic [ref=e122]: await page.getByLabel('Email Address').fill('test@example.com');
        - generic [ref=e123]:
          - generic [ref=e124]:
            - generic [ref=e125]:
              - generic [ref=e126]: First Name
              - textbox "First Name" [ref=e127]
            - generic [ref=e128]:
              - generic [ref=e129]: Last Name
              - textbox "Last Name" [ref=e130]
          - generic [ref=e131]:
            - generic [ref=e132]:
              - generic [ref=e133]: Email Address
              - textbox "Email Address" [ref=e134]
            - generic [ref=e135]:
              - generic [ref=e136]: Phone Number
              - textbox "Phone Number" [ref=e137]
          - generic [ref=e138]:
            - generic [ref=e139]:
              - generic [ref=e140]: Password
              - textbox "Password" [ref=e141]
            - generic [ref=e142]:
              - generic [ref=e143]: Confirm Password
              - textbox "Confirm Password" [ref=e144]
          - generic [ref=e145]:
            - generic [ref=e146]:
              - generic [ref=e147]: Country
              - combobox "Country" [ref=e148]:
                - option "Select a country" [selected]
                - option "India"
                - option "United States"
                - option "United Kingdom"
                - option "Australia"
            - generic [ref=e149]:
              - generic [ref=e150]: Role
              - combobox "Role" [ref=e151]:
                - option "Developer" [selected]
                - option "QA Engineer"
                - option "Product Manager"
          - generic [ref=e152]:
            - generic [ref=e153]: Bio
            - textbox "Bio" [ref=e154]:
              - /placeholder: Tell us about yourself...
          - generic [ref=e155]:
            - button "Submit Registration" [ref=e156] [cursor=pointer]
            - button "Clear Form" [ref=e157] [cursor=pointer]
    - generic [ref=e158]:
      - generic [ref=e159]:
        - generic [ref=e160]: "04"
        - generic [ref=e161]:
          - heading "Placeholder-based Locators" [level=2] [ref=e162]
          - text: getByPlaceholder()
      - generic [ref=e163]:
        - generic [ref=e164]: await page.getByPlaceholder('Search tests...').fill('login');
        - generic [ref=e165]:
          - searchbox "Search tests..." [ref=e166]
          - generic [ref=e167]:
            - textbox "Enter your username" [ref=e169]
            - textbox "name@company.com" [ref=e171]
          - generic [ref=e172]:
            - textbox "API key (e.g. sk-...)" [ref=e174]
            - textbox "https://your-site.com" [ref=e176]
          - textbox "Paste your test script here..." [ref=e177]
          - generic [ref=e178]:
            - textbox "City" [ref=e180]
            - textbox "ZIP / Postal code" [ref=e182]
            - textbox "Country code (e.g. IN)" [ref=e184]
    - generic [ref=e185]:
      - generic [ref=e186]:
        - generic [ref=e187]: "05"
        - generic [ref=e188]:
          - heading "Alt-Text Locators" [level=2] [ref=e189]
          - text: getByAltText()
      - generic [ref=e190]:
        - generic [ref=e191]: await page.getByAltText('Playwright logo').isVisible();
        - generic [ref=e192]:
          - generic [ref=e193]:
            - img "Playwright logo" [ref=e194]
            - paragraph [ref=e195]: alt="Playwright logo"
          - generic [ref=e196]:
            - img "Ant carrying food" [ref=e197]
            - paragraph [ref=e198]: alt="Ant carrying food"
          - generic [ref=e199]:
            - img "Red apple fruit" [ref=e200]
            - paragraph [ref=e201]: alt="Red apple fruit"
          - generic [ref=e202]:
            - img "Puppy on a boat" [ref=e203]
            - paragraph [ref=e204]: alt="Puppy on a boat"
          - generic [ref=e205]:
            - img "Test automation icon" [ref=e206]
            - paragraph [ref=e207]: alt="Test automation icon"
          - generic [ref=e208]:
            - img "Various fruits display" [ref=e209]
            - paragraph [ref=e210]: alt="Various fruits display"
    - generic [ref=e211]:
      - generic [ref=e212]:
        - generic [ref=e213]: "06"
        - generic [ref=e214]:
          - heading "Title Attribute Locators" [level=2] [ref=e215]
          - text: getByTitle()
      - generic [ref=e216]:
        - generic [ref=e217]: await page.getByTitle('Total test runs').textContent();
        - generic [ref=e218]:
          - generic "Total test runs" [ref=e219]:
            - generic [ref=e220]: 4,821
            - generic [ref=e221]: Total Runs
          - generic "Tests passed today" [ref=e222]:
            - generic [ref=e223]: 3,204
            - generic [ref=e224]: Passed
          - generic "Tests failed today" [ref=e225]:
            - generic [ref=e226]: "217"
            - generic [ref=e227]: Failed
          - generic "Tests skipped today" [ref=e228]:
            - generic [ref=e229]: "142"
            - generic [ref=e230]: Skipped
          - generic "Average duration in seconds" [ref=e231]:
            - generic [ref=e232]: 1.8s
            - generic [ref=e233]: Avg Duration
        - generic [ref=e234]:
          - generic [ref=e236]:
            - generic "Unit test coverage percentage" [ref=e237]: Unit Tests
            - generic [ref=e238]: 94%
          - generic [ref=e242]:
            - generic "Integration test coverage percentage" [ref=e243]: Integration Tests
            - generic [ref=e244]: 78%
          - generic [ref=e248]:
            - generic "End-to-end test coverage percentage" [ref=e249]: E2E Tests
            - generic [ref=e250]: 61%
        - generic [ref=e253]:
          - button "⬇ Download Report" [ref=e254] [cursor=pointer]
          - button "↗ Share Results" [ref=e255] [cursor=pointer]
          - button "🕐 Schedule Run" [ref=e256] [cursor=pointer]
          - link "📖 View Docs" [ref=e257] [cursor=pointer]:
            - /url: "#"
    - generic [ref=e258]:
      - generic [ref=e259]:
        - generic [ref=e260]: "07"
        - generic [ref=e261]:
          - heading "Test ID Locators" [level=2] [ref=e262]
          - text: getByTestId()
      - generic [ref=e263]:
        - generic [ref=e264]: await page.getByTestId('add-to-cart-pro').click();
        - generic [ref=e265]:
          - generic [ref=e266]:
            - generic [ref=e267]: 🚀
            - generic [ref=e268]: Starter
            - generic [ref=e269]: $9/mo
            - button "Select Plan" [ref=e270] [cursor=pointer]
          - generic [ref=e271]:
            - generic [ref=e272]: ⚡
            - generic [ref=e273]: Pro POPULAR
            - generic [ref=e274]: $29/mo
            - button "Select Plan" [ref=e275] [cursor=pointer]
          - generic [ref=e276]:
            - generic [ref=e277]: 🏚
            - generic [ref=e278]: Enterprise
            - generic [ref=e279]: Custom
            - button "Contact Sales" [ref=e280] [cursor=pointer]
        - generic [ref=e281]: Other testid elements
        - generic [ref=e282]:
          - generic [ref=e283]:
            - textbox "Search by test ID..." [ref=e284]
            - button "Search" [ref=e285] [cursor=pointer]
            - button "⚙ Filter" [ref=e286] [cursor=pointer]
          - generic [ref=e287]:
            - button "↑ A–Z" [ref=e288] [cursor=pointer]
            - button "↓ Z–A" [ref=e289] [cursor=pointer]
            - button "✕ Clear All" [ref=e290] [cursor=pointer]
            - button "Export CSV" [ref=e291] [cursor=pointer]
          - generic [ref=e292]:
            - paragraph [ref=e293]: User session info
            - generic [ref=e294]:
              - generic [ref=e295]:
                - strong [ref=e296]: "User:"
                - text: john_doe
              - generic [ref=e297]:
                - strong [ref=e298]: "Role:"
                - text: QA Lead
              - generic [ref=e299]: ● Session Active
              - generic [ref=e300]: "Tests: 142"
    - generic [ref=e301]:
      - generic [ref=e302]:
        - generic [ref=e303]: 📋
        - generic [ref=e304]:
          - heading "Quick Reference Cheatsheet" [level=2] [ref=e305]
          - text: All 7 locator strategies
      - generic [ref=e307]:
        - generic [ref=e308]:
          - code [ref=e309]: "getByRole('button', {name})"
          - generic [ref=e310]: Targets semantic ARIA roles — button, link, heading, checkbox, radio, table…
        - generic [ref=e311]:
          - code [ref=e312]: getByText('Welcome, John!')
          - generic [ref=e313]: Matches visible text content; best for non-interactive elements like div, span, p.
        - generic [ref=e314]:
          - code [ref=e315]: getByLabel('Email Address')
          - generic [ref=e316]: Links a form control to its <label> — the preferred way to target form inputs.
        - generic [ref=e317]:
          - code [ref=e318]: getByPlaceholder('Search...')
          - generic [ref=e319]: Targets inputs via the placeholder attribute when no label exists.
        - generic [ref=e320]:
          - code [ref=e321]: getByAltText('Playwright logo')
          - generic [ref=e322]: Finds images and area elements using their alt attribute text.
        - generic [ref=e323]:
          - code [ref=e324]: getByTitle('Total test runs')
          - generic [ref=e325]: Matches elements with a matching title="" attribute (tooltip text).
        - generic [ref=e326]:
          - code [ref=e327]: getByTestId('search-button')
          - generic [ref=e328]: The most resilient strategy — uses data-testid attributes added by developers.
  - contentinfo [ref=e329]:
    - text: "Built for Playwright practice · Reference:"
    - link "playwright.dev/docs/locators" [ref=e330] [cursor=pointer]:
      - /url: https://playwright.dev/docs/locators
```

# Test source

```ts
  1  | import {Locator,Page} from "@playwright/test"
  2  | 
  3  | export class Day2 
  4  | {
  5  | 
  6  | private readonly titlevalue : Locator
  7  | 
  8  | 
  9  | constructor(page: Page)
  10 | {
  11 | this.titlevalue = page.getByTitle('4,821 Total Runs')
  12 | }
  13 | async day2titlevalue(){
> 14 |     await this.titlevalue.click()
     |                           ^ Error: locator.click: Test timeout of 30000ms exceeded.
  15 | }
  16 | }
  17 | 
```