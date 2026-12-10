const { When, Then } =
require("@cucumber/cucumber");

When(
    "User enters company search term {string}",
    async function(searchTerm) {

        await this.companyManagementPage
            .enterSearchTerm(searchTerm);

    }
);

When(
    "User clears company search box",
    async function() {

        await this.companyManagementPage
            .clearSearch();

    }
);

Then(
    "Matching company records should be displayed",
    async function() {

        await this.companyManagementPage
            .verifyMatchingRecordsDisplayed();

    }
);

Then(
    "No records message should be displayed",
    async function() {

        await this.companyManagementPage
            .verifyNoRecordsMessage();

    }
);

Then(
    "All company records should be displayed",
    async function() {

        await this.companyManagementPage
            .verifyMatchingRecordsDisplayed();

    }
);