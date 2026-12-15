console.log("User Management Steps Loaded");

const {
  When,
  Then
} = require("@cucumber/cucumber");

const UserManagementPage = require(
  "../pages/UserManagementPage"
);

const userData = require(
  "../testData/userManagement.json"
);

// ==============================
// NAVIGATE TO USER MANAGEMENT
// ==============================

When(
  "User navigates to User Management",
  async function () {

    this.userManagementPage =
      new UserManagementPage(this.page);

    await this.userManagementPage
      .navigateToUserManagement();
  }
);

// ==============================
// VERIFY USER MANAGEMENT PAGE
// ==============================

Then(
  "User Management page should be displayed",
  async function () {

    await this.userManagementPage
      .verifyUserManagementPage();
  }
);

// ==============================
// VERIFY USER GRID
// ==============================

Then(
  "User grid should be visible",
  async function () {

    await this.userManagementPage
      .verifyUserGrid();
  }
);

// ==============================
// VERIFY SEARCH OPTION
// ==============================

Then(
  "User search option should be available",
  async function () {

    await this.userManagementPage
      .verifySearchOption();
  }
);

// ==============================
// CLICK NEW USER
// ==============================

When(
  "User clicks on New User",
  async function () {

    await this.userManagementPage
      .clickNewUser();
  }
);

// ==============================
// VERIFY ADD USER FORM
// ==============================

Then(
  "Add New User form should be displayed",
  async function () {

    await this.userManagementPage
      .verifyAddUserForm();
  }
);

// ==============================
// VERIFY ALL FIELDS VISIBLE
// ==============================

Then(
  "All user details fields should be visible",
  async function () {

    await this.userManagementPage
      .verifyAllFieldsVisible();
  }
);

// ==============================
// VERIFY FIELDS EDITABLE
// ==============================

Then(
  "User details fields should be editable",
  async function () {

    await this.userManagementPage
      .verifyFieldsEditable();
  }
);

// ==============================
// ENTER USER DETAILS
// ==============================

When(
  "User enters valid user details",
  async function () {

    await this.userManagementPage
      .fillUserDetails(userData);
  }
);

// ==============================
// SUBMIT USER
// ==============================

When(
  "User submits the new user form",
  async function () {

    await this.userManagementPage
      .submitUser();
  }
);

// ==============================
// VERIFY SUCCESS MESSAGE
// ==============================

Then(
  "User created successfully message should appear",
  async function () {

    await this.userManagementPage
      .verifySuccessMessage();
  }
);

// ==============================
// CANCEL USER
// ==============================

When(
  "User clicks Cancel",
  async function () {

    await this.userManagementPage
      .cancelUser();
  }
);

// ==============================
// VERIFY FORM CLOSED
// ==============================

Then(
  "Add New User form should be closed",
  async function () {

    await this.userManagementPage
      .verifyFormClosed();
  }
);