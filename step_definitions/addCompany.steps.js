//console.log("Add company  Steps Loaded");
const { When, Then } =
require("@cucumber/cucumber");

const companyData =
require("../testData/addCompanyData.json");

When(
    "User clicks Add Company button",
    async function () {
      //await this.page.pause();
        await this.addCompanyPage
            .clickAddCompanyButton();

    }
);

Then(
    "Add Company page should be displayed",
    async function () {
     //await this.page.pause();
        await this.addCompanyPage
            .verifyAddCompanyPageDisplayed();

    }
);

Then(
    "Company Name field should be visible and editable",
    async function () {
       // await this.page.pause();
        await this.addCompanyPage.verifyCompanyNameField();
    }
);

Then(
    "Company Identification Number field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyCompanyIdentificationNumberField();
    }
);

Then(
    "Company Code field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyCompanyCodeField();
    }
);

Then(
    "Company Type dropdown should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyCompanyTypeDropdown();
    }
);

Then(
    "Active Status radio buttons should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyActiveStatusRadioButtons();
    }
);

Then(
    "Start Date field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyStartDateField();
    }
);

Then(
    "End Date field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyEndDateField();
    }
);

Then(
    "Address field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyAddressField();
    }
);

Then(
    "Country dropdown should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyCountryDropdown();
    }
);

Then(
    "State field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyStateField();
    }
);

Then(
    "City field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyCityField();
    }
);

Then(
    "Pincode field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyPincodeField();
    }
);

Then(
    "First Name field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyFirstNameField();
    }
);

Then(
    "Last Name field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyLastNameField();
    }
);

Then(
    "Designation field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyDesignationField();
    }
);

Then(
    "Mobile Number field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyMobileNumberField();
    }
);

Then(
    "Phone Number field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyPhoneNumberField();
    }
);

Then(
    "Email field should be visible and editable",
    async function () {
        await this.addCompanyPage.verifyEmailField();
    }
);

When(
    "User enters valid company details",
    async function () {
      // await this.page.pause();
        await this.addCompanyPage
            .enterCompanyName(
                companyData.companyName
            );
        await this.addCompanyPage
            .selectCompanyType();

        await this.addCompanyPage
            .enterCompanyCode(
                companyData.companyCode
            );
            await this.addCompanyPage
            .selectActiveStatus();

        await this.addCompanyPage
            .enterCompanyIdentificationNumber(
                companyData.cin
            );
      
    

        await this.addCompanyPage
            .enterStartDate(
                companyData.startDate
            );

        await this.addCompanyPage
            .enterEndDate(
                companyData.endDate
            );

        await this.addCompanyPage
            .enterAddress(
                companyData.address
            );

        await this.addCompanyPage
            .selectCountry();

        await this.addCompanyPage
            .enterState(
                companyData.state
            );

        await this.addCompanyPage
            .enterCity(
                companyData.city
            );

        await this.addCompanyPage
            .enterPincode(
                companyData.pincode
            );

        await this.addCompanyPage
            .enterFirstName(
                companyData.firstName
            );

        await this.addCompanyPage
            .enterLastName(
                companyData.lastName
            );

        await this.addCompanyPage
            .enterDesignation(
                companyData.designation
            );

        await this.addCompanyPage
            .enterMobileNumber(
                companyData.mobileNumber
            );

        await this.addCompanyPage
            .enterEmail(
                companyData.email
            );
    }
);

When(
    "User clicks Save button",
    async function () {

        await this.addCompanyPage
            .clickSaveButton();

    }
);

Then(
    "Company should be created successfully",
    async function () {

        await this.addCompanyPage
            .verifyCompanyCreatedSuccessfully();

    }
);