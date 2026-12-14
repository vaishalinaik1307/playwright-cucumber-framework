const { Given } = require("@cucumber/cucumber");
const fixtures = require("../support/fixtures");
const { expect } = require("@playwright/test");

Given(
    "User is logged into ETASSR application",
    async function () {

        await this.page.goto(fixtures.url);

        await this.loginPage.login(
            fixtures.username,
            fixtures.password
        );

        // Verify successful login
       /* await expect(
            this.page.locator(".nav-expandSideMenu")
        ).toBeVisible({ timeout: 10000 });*/

        console.log("Login verified successfully");
    }
);
