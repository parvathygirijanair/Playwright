# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: faker2.spec.js >> Testing in website
- Location: tests\faker2.spec.js:4:1

# Error details

```
Error: page.fill: value: expected string, got undefined
```

```
Error: locator.scrollIntoViewIfNeeded: Test ended.
Call log:
  - waiting for locator('#submit')
    - locator resolved to visible <button id="submit" type="button" class="btn btn-primary">Submit</button>

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13] [cursor=pointer]: Elements
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: /webtables
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
      - generic [ref=e62]: Forms
      - generic [ref=e75]: Alerts, Frame & Windows
      - generic [ref=e87]: Widgets
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e124]:
      - heading "Text Box" [level=1] [ref=e125]
      - generic [ref=e127]:
        - generic [ref=e128]:
          - generic [ref=e129]: Full Name
          - textbox "Full Name" [ref=e132]
        - generic [ref=e133]:
          - generic [ref=e134]: Email
          - textbox "name@example.com" [ref=e137]
        - generic [ref=e138]:
          - generic [ref=e139]: Current Address
          - textbox "Current Address" [ref=e142]
        - generic [ref=e143]:
          - generic [ref=e144]: Permanent Address
          - textbox [ref=e147]
        - button "Submit" [ref=e150] [cursor=pointer]
  - contentinfo [ref=e157]:
    - generic [ref=e158]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { faker } from "@faker-js/faker";
  3  | import { name } from '../playwright.config';
  4  | test("Testing in website", async ({ page }) => {
  5  |     const name = faker.person.fullName();
  6  |     const email = faker.internet.email();
  7  |     const currentAddress = faker.location.streetAddress();
  8  |     const permanentAddress = faker.location.city();
  9  |     console.log(name, email, currentAddress, permanentAddress);
  10 |     await page.goto('https://demoqa.com/text-box');
  11 |     await page.fill('#userName').name;
  12 |         await page.fill('#userEmail').email;
  13 |     await page.fill('#currentAddress').currentAddress;
  14 |     await page.fill('#permanentAddress').permanentAddress;
  15 |      // Submit (scroll first, because ads can overlap the button)
> 16 |   await page.locator('#submit').scrollIntoViewIfNeeded();
     |                                 ^ Error: locator.scrollIntoViewIfNeeded: Test ended.
  17 |   await page.locator('#submit').click();
  18 | 
  19 | 
  20 | 
  21 | });
  22 | 
```