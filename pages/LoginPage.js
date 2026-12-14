const { expect } = require("@playwright/test");

class LoginPage {

    constructor(page) {

        this.page = page;

        this.userName =
            page.locator("#Username");

        this.password =
            page.locator("#Password");

        this.loginButton =
            page.locator("#Loginbtn");
    }

    async enterUsername(username) {

        await this.userName.fill(username);

    }

    async enterPassword(password) {

        await this.password.fill(password);

    }

    async clickLogin() {

        await this.loginButton.click();

    }

    async login(username, password) {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickLogin();

         // Verify successful login
        await expect(
            this.page.locator(".nav-expandSideMenu")
        ).toBeVisible({ timeout: 10000 });

        console.log("Login successful");

    }

}

module.exports = LoginPage;