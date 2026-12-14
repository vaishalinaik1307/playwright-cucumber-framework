const {
    Before,
    After,
    setDefaultTimeout
} = require("@cucumber/cucumber");

const fs = require("fs");

const { chromium } =
require("@playwright/test");

const LoginPage =
require("../pages/LoginPage");

const CompanyManagementPage =
require("../pages/CompanyManagementPage");

const AddCompanyPage =
require("../pages/AddCompanyPage");
const EditCompanyPage =
require("../pages/EditCompanyPage");

setDefaultTimeout(60000);

Before(async function () {

    this.browser =
    await chromium.launch({

        headless: false,

        channel: "chrome"

    });

    this.context =
    await this.browser.newContext({

        viewport: {
            width: 1600,
            height: 900
        }

    });

    this.page =
    await this.context.newPage();

    this.loginPage =
    new LoginPage(this.page);

    this.companyManagementPage =
    new CompanyManagementPage(this.page);

    this.addCompanyPage =
new AddCompanyPage(this.page);
this.editCompanyPage =
new EditCompanyPage(this.page);


});


/*Before({ tags: "@Login" },
async function () {

    const fixtures =
    require("./fixtures");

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

});*/

/*Before({ tags: "@Login" }, async function () {

    const fixtures = require("./fixtures");

    await this.page.goto(fixtures.url);

    await this.loginPage.login(
        fixtures.username,
        fixtures.password
    );

});*/
/*After(async function (scenario) {

    if (scenario.result.status === "FAILED") {

        await this.page.screenshot({

            path:
            `screenshots/${
            scenario.pickle.name
            }.png`

        });

    }

    await this.browser.close();

});*/
/*After(async function (scenario) {

    if (scenario.result?.status === "FAILED") {

        await this.page.screenshot({
            path: `screenshots/${Date.now()}.png`
        });

    }

    await this.page.close();

    await this.context.close();

    await this.browser.close();

});*/



After(async function (scenario) {

    if (scenario.result?.status === "FAILED") {

        if (!fs.existsSync("screenshots")) {
            fs.mkdirSync("screenshots");
        }

        await this.page.screenshot({
            path: `screenshots/${scenario.pickle.name.replace(/\s+/g, "_")}.png`,
            fullPage: true
        });
    }

    await this.page.close();
    await this.context.close();
    await this.browser.close();

});
