# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: faker.spec.js >> Generate random user data
- Location: tests\faker.spec.js:4:1

# Error details

```
TypeError: _faker.faker.internet.city is not a function
```

# Test source

```ts
  1  | import{test,expect} from '@playwright/test';
  2  | import { faker } from "@faker-js/faker";
  3  | import { name } from '../playwright.config';
  4  | test("Generate random user data", async () => {
  5  |        const fullName = faker.person.fullName();
  6  |     const email = faker.internet.email();
> 7  |     const city = faker.internet.city();
     |                                 ^ TypeError: _faker.faker.internet.city is not a function
  8  |     console.log(fullName,"fullName");
  9  |         console.log(city,"city");
  10 |                 console.log(email,"email");
  11 | expect(name).toBeTruthy();
  12 | expect(email).toContain('@');
  13 | });
  14 | 
```