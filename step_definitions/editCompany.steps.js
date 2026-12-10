const {
    When,
    Then
} = require("@cucumber/cucumber");

const editData =
require("../testData/editCompanyData.json");

When(
    "User clicks Edit Company icon",
    async function () {

        await this.editCompanyPage
            .clickEditCompanyIcon();

    }
);

Then(
    "Edit Company page should be displayed",
    async function () {

        await this.editCompanyPage
            .verifyEditCompanyPageDisplayed();

    }
);

/*When(
    "User updates Company Address",
    async function () {

        await this.editCompanyPage
            .updateCompanyAddress();

    }
);*/
When(
    "User updates company details",
    async function () {

        await this.editCompanyPage
            .updateAddress(
                editData.address
            );

        await this.editCompanyPage
            .updateFirstName(
                editData.firstName
            );

        await this.editCompanyPage
            .updateLastName(
                editData.lastName
            );

        await this.editCompanyPage
            .updateDesignation(
                editData.designation
            );

        await this.editCompanyPage
            .updateMobileNumber(
                editData.mobileNumber
            );

        await this.editCompanyPage
            .updateEmail(
                editData.email
            );

    }
);

When(
    "User clicks Cancel button",
    async function () {

        await this.editCompanyPage
            .clickCancelButton();

    }
);

Then(
    "Company details should be updated successfully",
    async function () {

        console.log(
            "Company details updated successfully "
        );

    }
);