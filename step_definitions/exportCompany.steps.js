const {
    When,
    Then
} = require("@cucumber/cucumber");

When(
    "User clicks Export button",
    async function () {

        await this.companyManagementPage
            .exportCompanies();

    }
);

Then(
    "Company export file should be downloaded",
    async function () {

        await this.companyManagementPage
            .verifyDownloadCompleted();

    }
);