const { expect } = require("@playwright/test");

class UserManagementPage {

  constructor(page) {
    this.page = page;

    // ==============================
    // NAVIGATION
    // ==============================

    this.expandMenu =
      page.locator(".nav-expandSideMenu");

    this.adminMenu =
      page.locator("a.glnv-dropdown")
        .filter({ hasText: "Admin" });

    this.userManagementMenu =
      page.locator("a")
        .filter({ hasText: /^User Management$/ });

    // ==============================
    // USER MANAGEMENT GRID
    // ==============================

    this.newUserButton =
      page.getByRole("button", {
        name: "New User"
      });

    this.userGrid =
      page.locator("table").first();

    this.userRows =
      this.userGrid.locator("tbody tr");

    this.searchBox =
      page.locator('input[type="search"]').first();

    // ==============================
    // ADD NEW USER FORM
    // ==============================

    this.formHeading =
      page.getByRole("heading", {
        name: "Add New User"
      });

    this.userName =
      page.locator('input[name="txtUserName"]');

    this.firstName =
      page.locator('input[name="txtFirstName"]');

    this.lastName =
      page.locator('input[name="txtLastName"]');

    this.email =
      page.locator('input[name="txtEmail"]');

    this.mobileNumber =
      page.locator('input[name="txtMobileNumber"]');

    this.designation =
      page.locator('input[name="txtDesignationName"]');

    this.company =
      page.locator("#Company");

    this.role =
      page.locator("#Role");

    this.office =
      page.locator("#Office");

    // ==============================
    // MODULE CHECKBOXES
    // ==============================

    this.contracts =
      page.getByRole("checkbox", {
        name: "Contracts",
        exact: true
      });

    this.settlements =
      page.getByRole("checkbox", {
        name: "Settlements",
        exact: true
      });

    this.treaty =
      page.getByRole("checkbox", {
        name: "Treaty",
        exact: true
      });

    // ==============================
    // BUTTONS AND MESSAGES
    // ==============================

    this.cancelButton =
      page.getByRole("button", {
        name: "Cancel"
      });

    // Verify this button name against the live form.
    this.saveButton =
      page.getByRole("button", {
        name: /^(Save|Submit|Create)$/i
      });

    this.successMessage =
      page.getByText(
        "User created successfully",
        { exact: false }
      );
  }

  // ==============================
  // EXPAND LEFT MENU
  // ==============================

  async expandSideMenu() {

    // If Admin is already visible, do not
    // toggle the sidebar unnecessarily.
    if (await this.adminMenu.isVisible()) {
      return;
    }

    await expect(this.expandMenu).toBeVisible({
      timeout: 10000
    });

    await this.expandMenu.click();

    await expect(this.adminMenu).toBeVisible({
      timeout: 10000
    });
  }

  // ==============================
  // CLICK ADMIN
  // ==============================

  async clickAdmin() {

    await expect(this.adminMenu).toBeVisible({
      timeout: 10000
    });

    // Open Admin only when the User
    // Management submenu is hidden.
    if (!(await this.userManagementMenu.isVisible())) {
      await this.adminMenu.click();
    }

    await expect(this.userManagementMenu).toBeVisible({
      timeout: 10000
    });
  }

  // ==============================
  // CLICK USER MANAGEMENT
  // ==============================

  async clickUserManagement() {

    await expect(this.userManagementMenu).toBeVisible({
      timeout: 10000
    });

    await this.userManagementMenu.click();

    await expect(this.newUserButton).toBeVisible({
      timeout: 10000
    });
  }

  // ==============================
  // COMPLETE NAVIGATION
  // ==============================

  async navigateToUserManagement() {

    await this.expandSideMenu();

    await this.clickAdmin();

    await this.clickUserManagement();

    console.log(
      "User Management page opened successfully"
    );
  }

  // ==============================
  // VERIFY USER MANAGEMENT PAGE
  // ==============================

  async verifyUserManagementPage() {

    await expect(this.newUserButton)
      .toBeVisible();
  }

  // ==============================
  // VERIFY USER GRID
  // ==============================

  async verifyUserGrid() {

    await expect(this.userGrid)
      .toBeVisible();

    await expect(this.userRows.first())
      .toBeVisible();

    console.log(
      "User Management grid displayed successfully"
    );
  }

  // ==============================
  // VERIFY SEARCH OPTION
  // ==============================

  async verifySearchOption() {

    await expect(this.searchBox)
      .toBeVisible();

    await expect(this.searchBox)
      .toBeEditable();

    console.log(
      "User search option displayed successfully"
    );
  }

  // ==============================
  // CLICK NEW USER
  // ==============================

  async clickNewUser() {

    await this.newUserButton.click();

    await expect(this.formHeading)
      .toBeVisible();
  }

  // ==============================
  // VERIFY ADD USER FORM
  // ==============================

  async verifyAddUserForm() {

    await expect(this.formHeading)
      .toBeVisible();
  }

  // ==============================
  // VERIFY ALL FIELDS VISIBLE
  // ==============================

  async verifyAllFieldsVisible() {

    const fields = [
      this.userName,
      this.firstName,
      this.lastName,
      this.email,
      this.mobileNumber,
      this.designation,
      this.company,
      this.role,
      this.office
    ];

    for (const field of fields) {
      await expect(field).toBeVisible();
    }

    await expect(this.contracts).toBeVisible();
    await expect(this.settlements).toBeVisible();
    await expect(this.treaty).toBeVisible();

    await expect(this.cancelButton)
      .toBeVisible();

    console.log("All user fields are visible");
  }

  // ==============================
  // VERIFY FIELDS EDITABLE
  // ==============================

  async verifyFieldsEditable() {

    const textFields = [
      this.userName,
      this.firstName,
      this.lastName,
      this.email,
      this.mobileNumber,
      this.designation
    ];

    for (const field of textFields) {
      await expect(field).toBeEditable();
    }

    await expect(this.role).toBeEnabled();
    await expect(this.office).toBeEnabled();

    await expect(this.contracts).toBeEnabled();
    await expect(this.settlements).toBeEnabled();
    await expect(this.treaty).toBeEnabled();

    console.log("User fields are editable");
  }

  // ==============================
  // ENTER USER DETAILS
  // ==============================

  async fillUserDetails(data) {

    await this.userName.fill(data.userName);

    await this.firstName.fill(data.firstName);

    await this.lastName.fill(data.lastName);

    await this.email.fill(data.email);

    // Select country code
    await this.page.locator("#acc-userDetails")
      .getByText("Please Select")
      .click();

    await this.page.getByRole("textbox", {
      name: "Search..."
    }).fill("india");

    await this.page.getByText("+91 - India")
      .click();

    await this.mobileNumber.fill(data.mobile);

    // Select company
    await this.company
      .getByText("Please Select")
      .click();

    await this.page.getByText(data.company, {
      exact: true
    }).click();

    // Select role and office
    await this.role.selectOption(data.role);

    await this.office.selectOption(data.office);

    // Enter designation
    await this.designation.fill(data.designation);

    // Select modules
    await this.contracts.check();

    await this.settlements.check();

    await this.treaty.check();

    console.log("User details entered successfully");
  }

  // ==============================
  // SUBMIT USER
  // ==============================

  async submitUser() {

    await expect(this.saveButton).toBeVisible();

    await this.saveButton.click();
  }

  // ==============================
  // VERIFY SUCCESS MESSAGE
  // ==============================

  async verifySuccessMessage() {

    await expect(this.successMessage)
      .toBeVisible({
        timeout: 10000
      });

    console.log("User created successfully");
  }

  // ==============================
  // CANCEL USER
  // ==============================

  async cancelUser() {

    await this.cancelButton.click();
  }

  // ==============================
  // VERIFY FORM CLOSED
  // ==============================

  async verifyFormClosed() {

    await expect(this.formHeading)
      .toBeHidden();

    console.log("Add New User form closed");
  }
}

module.exports = UserManagementPage;