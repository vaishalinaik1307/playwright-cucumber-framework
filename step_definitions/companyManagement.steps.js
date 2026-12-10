
console.log("Company Management Steps Loaded");
const {
    Given,
    When,
    Then
} = require("@cucumber/cucumber");

/*Given(
    "User is logged into ETASSR application",
    async function () {

        // Login handled by @Login Hook

        console.log(
            "User logged in successfully"
        );

    }
);*/

When(
    "User expands the left menu",
    async function () {

        await this.companyManagementPage
            .expandSideMenu();

    }
);

When(
    "User clicks Admin menu",
    async function () {

        await this.companyManagementPage
            .clickAdmin();

    }
);

When(
    "User clicks Company Management",
    async function () {

        await this.companyManagementPage
            .clickCompanyManagement();

    }
);

Then(
    "Company Management page should be displayed",
    async function () {

        await this.companyManagementPage
            .verifyCompanyPageDisplayed();

    }
);

Then(
    "Company grid should be displayed",
    async function () {

        await this.companyManagementPage
            .verifyGridDisplayed();

    }
);

Then(
    "Search box should be displayed",
    async function () {

        await this.companyManagementPage
            .verifySearchDisplayed();

    }
);

Then(
    "Company Name column should be displayed",
    async function () {

        await this.companyManagementPage
            .verifyCompanyNameColumn();

    }
);

Then(
    "Company Code column should be displayed",
    async function () {

        await this.companyManagementPage
            .verifyCompanyCodeColumn();

    }
);

Then(
    "Company data should be displayed",
    async function () {

        await this.companyManagementPage
            .verifyCompanyData();

    }
);