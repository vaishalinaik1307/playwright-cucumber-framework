const { expect } = require("@playwright/test");

class EditCompanyPage {

    constructor(page) {

        this.page = page;

        this.editIcon =
            page.getByRole("link", {
                name: "Edit"
            }).nth(3);

        this.editCompanyHeader =
            page.getByRole("heading", {
                name: "Edit company details"
            });

        this.companyName =
            page.locator(
                'input[name="txtCompanyName"]'
            );

        this.address =
            page.locator(
                'textarea[name="txtAddress"]'
            );

        this.firstName =
            page.locator(
                'input[name="txtFirstName"]'
            );
            this.lastName =
            page.locator(
                'input[name="txtLastName"]'
            );
             this.designation =
            page.locator(
                'input[name="txtDesignationName"]'
           );

        this.mobileNumber =
            page.locator(
                'input[name="txtMobileNumber"]'
            );

        this.phoneNumber =
            page.locator(
                'input[name="txtPhoneNumber"]'
            );

        this.email =
            page.locator(
                'input[name="txtEmail"]'
            );


        this.cancelButton =
            page.getByRole("button", {
                name: /Cancel/i
            });

        this.saveButton =
            page.getByRole("button", {
                name: /Save/i
            });
    }

    async clickEditCompanyIcon() {

        await this.editIcon.click();

    }

    async verifyEditCompanyPageDisplayed() {

        await expect(
            this.editCompanyHeader
        ).toBeVisible();

        await expect(
            this.companyName
        ).toBeVisible();

    }

    async updateAddress(address) {

    await this.address.clear();

    await this.address.fill(address);

}
async updateFirstName(firstName) {

    await this.firstName.clear();

    await this.firstName.fill(firstName);

}
async updateLastName(lastName) {

    await this.lastName.clear();

    await this.lastName.fill(lastName);

}
async updateDesignation(designation) {

    await this.designation.clear();

    await this.designation.fill(designation);

}

async updateMobileNumber(mobileNumber) {

    await this.mobileNumber.clear();

    await this.mobileNumber.fill(
        mobileNumber
    );

}
async updateEmail(email) {

    await this.email.clear();

    await this.email.fill(email);

}

    async clickCancelButton() {

        await this.cancelButton.click();

    }

    /*async clickSaveButton() {

        await this.saveButton.click();

    }*/
}

module.exports = EditCompanyPage;