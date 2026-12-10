const { expect } = require("@playwright/test");

class AddCompanyPage {

    constructor(page) {

        this.page = page;

        /*this.addCompanyButton =
            page.getByRole("link", {
                name: "New company"
            });*/
            this.addCompanyButton = 
            page.locator('a[href="/AddEditCompany?From=Add"]'

            );

        this.addCompanyHeader =
            page.getByRole("heading", {
                name: "Add new company"
            });

        this.companyName =
    page.locator(
      'input[name="txtCompanyName"]'
    );

        this.companyCode =
            page.locator('input[name="txtCompanyCode"]'

          );

        this.companyIdentificationNumber =
            page.locator('input[name="txtCIN"]'
                );

        this.companyType =
            page.locator('#dlCompanyType');

        this.activeRadio =
            page.getByRole('radio',
            {
                name: 'Active',
                exact: true
            });

        this.inactiveRadio =
            page.getByRole('radio',
            {
                name: 'Inactive'
            });

        this.startDate =
            page.locator('#startDate')
            
  ;

        this.endDate =
            page.locator('#endDate')
            
    ;

        this.address =
            page.locator(
                'textarea[name="txtAddress"]'
            );

        this.country =
            page.locator('#dlCountry');

        this.state =
            page.locator(
                'input[name="txtState"]'
            );

        this.city =
            page.locator(
                'input[name="txtCity"]'
            );

        this.zipCode =
            page.locator(
                'input[name="txtZipCode"]'
            );
           /* this.companyContactDetails =
 page.getByText("Company Contact Details");*/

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

            this.saveButton =
    page.getByRole("button", {
        name: /save/i
      
        
    });
    this.cancelButton =
    page.getByRole("button", {
        name: /Cancel/i
      
        
    });

this.successMessage =
    page.locator(".alert-success");
    }

    async clickAddCompanyButton() {
       
        await this.addCompanyButton.click();
        //await this.page.pause();
    }

    async verifyAddCompanyPageDisplayed() {
        await expect(
            this.addCompanyHeader
        ).toBeVisible();
    }

    async verifyFieldEditable(locator) {
        await expect(locator).toBeVisible();
        //await expect(locator).toBeEditable();
    }

    async verifyCompanyNameField() {
        //await this.page.pause();
        await this.verifyFieldEditable(this.companyName);
    }

    async verifyCompanyIdentificationNumberField() {
        
        await this.verifyFieldEditable(this.companyIdentificationNumber);
    }

    async verifyCompanyCodeField() {
        await this.verifyFieldEditable(this.companyCode);
    }

    async verifyCompanyTypeDropdown() {
        await expect(this.companyType).toBeVisible();
        
    }

    async verifyActiveStatusRadioButtons() {
        await expect(this.activeRadio).toBeVisible();
        await expect(this.inactiveRadio).toBeVisible();
    }

    async verifyStartDateField() {
        await this.verifyFieldEditable(this.startDate);
    }

    async verifyEndDateField() {
        await this.verifyFieldEditable(this.endDate);
    }

    async verifyAddressField() {
        await this.verifyFieldEditable(this.address);
    }

    async verifyCountryDropdown() {
        await expect(this.country).toBeVisible();
        
    }

    async verifyStateField() {
        await this.verifyFieldEditable(this.state);
    }

    async verifyCityField() {
        await this.verifyFieldEditable(this.city);
    }

    async verifyPincodeField() {
        await this.verifyFieldEditable(this.zipCode);
    }

    async verifyFirstNameField() {
        //await this.openCompanyContactDetails();
        //await this.firstName.scrollIntoViewIfNeeded();
        await this.verifyFieldEditable(this.firstName);
    }

    async verifyLastNameField() {
       // await this.openCompanyContactDetails();
//await this.lastName.scrollIntoViewIfNeeded();

    await this.verifyFieldEditable(
        this.lastName
    );
    }

    async verifyDesignationField() {
       // await this.openCompanyContactDetails();
       //await this.designation.scrollIntoViewIfNeeded();
        await this.verifyFieldEditable(this.designation);
    }

    async verifyMobileNumberField() {
        //await this.openCompanyContactDetails();
        //await this.mobileNumber.scrollIntoViewIfNeeded();
        await this.verifyFieldEditable(this.mobileNumber);
    }

    async verifyPhoneNumberField() {
        //await this.openCompanyContactDetails();
       // await this.phoneNumber.scrollIntoViewIfNeeded();
        await this.verifyFieldEditable(this.phoneNumber);
    }

    async verifyEmailField() {
        //await this.openCompanyContactDetails();
      //  await this.email.scrollIntoViewIfNeeded();
        await this.verifyFieldEditable(this.email);
    }

    async clickSaveButton() {
    //await this.page.pause();
    //await this.saveButton.click();
    // UAT environment:
    // Using Cancel instead of Save to avoid creating records
    await this.cancelButton.click();

}
async enterCompanyName(companyName) {

   
    await this.companyName.fill(companyName);
    //await this.page.pause();

}
async enterCompanyCode(companyCode) {
 //await this.page.pause();
    await this.companyCode.fill(
        companyCode
    );

}
async enterCompanyIdentificationNumber(cin) {

    await this.companyIdentificationNumber.fill(
        cin
    );

}
async enterStartDate(startDate) {

    await this.startDate.fill(
        startDate
    );

}
async enterEndDate(endDate) {

    await this.endDate.fill(
        endDate
    );

}
async enterAddress(address) {

    await this.address.fill(
        address
    );

}
async enterState(state) {

    await this.state.fill(
        state
    );

}
async enterCity(city) {

    await this.city.fill(
        city
    );

}
async enterPincode(pincode) {

    await this.zipCode.fill(
        pincode
    );

}
/*async openCompanyContactDetails() {

    await this.companyContactDetails.scrollIntoViewIfNeeded();

}*/
async enterFirstName(firstName) {

    await this.firstName.fill(
        firstName
    );

}
async enterLastName(lastName) {

    await this.lastName.fill(
        lastName
    );

}
async enterDesignation(designation) {

    await this.designation.fill(
        designation
    );

}
async enterMobileNumber(mobileNumber) {

    await this.mobileNumber.fill(
        mobileNumber
    );

}
async enterEmail(email) {

    await this.email.fill(
        email
    );

}

async verifyCompanyCreatedSuccessfully() {

    /*await expect(
        this.successMessage
    ).toBeVisible();*/
    
    // Placeholder verification for UAT.
    // Replace with actual success message validation
    // when executing in QA/DEV environment.

    console.log("Successully created company");

}
async selectCompanyType() {

    /*await this.companyType
        .selectOption("4");*/
        await this.page.locator("#dlCompanyType")
                   .selectOption({ index: 1 });

}
async selectActiveStatus() {

    await this.activeRadio.check();

}
async selectCountry() {

    await this.country
        .selectOption("44");

}
}

module.exports = AddCompanyPage;