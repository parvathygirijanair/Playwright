import{test,expect} from '@playwright/test';
import { faker } from "@faker-js/faker";
import { name } from '../playwright.config';
test("Generate random user data", async () => {
       const fullName = faker.person.fullName();
    const email = faker.internet.email();
const city=faker.location.city();
    console.log(fullName,"fullName");
        console.log(city,"city");
                console.log(email,"email");
expect(fullName).toBeTruthy();
expect(email).toContain('@');
});
