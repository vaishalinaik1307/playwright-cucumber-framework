const { Given } =
require("@cucumber/cucumber");

const fixtures =
require("../support/fixtures");

Given(
"User is logged into ETASSR application",
async function () {

    await this.page.goto(
        fixtures.url
    );

    await this.loginPage.enterUsername(
        fixtures.username
    );

    await this.loginPage.enterPassword(
        fixtures.password
    );

    await this.loginPage.clickLogin();

});