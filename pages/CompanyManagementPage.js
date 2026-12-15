const { expect } = require("@playwright/test");

class CompanyManagementPage {

    constructor(page) {

        this.page = page;

        // Navigation

        this.expandMenu =
            page.locator(".nav-expandSideMenu");

        this.adminMenu =
            page.locator("a.glnv-dropdown")
                .filter({
                    hasText: "Admin"
                });

        this.companyManagement =
            page.locator("a")
                .filter({
                    hasText: "Company Management"
                });

        // Grid

        this.grid =
            page.locator("#dt-companyManagement");

        this.searchBox =
            page.locator(
                "input[aria-controls='dt-companyManagement']"
            );

        this.companyRows =
            page.locator(
                "#dt-companyManagement tbody tr"
            );

        this.companyNameColumn =
            page.locator(
                "span.dt-column-title"
            ).filter({
                hasText: "Company Name"
            });

        this.companyCodeColumn =
            page.locator(
                "span.dt-column-title"
            ).filter({
                hasText: "Company Code"
            });
          this.searchInput =
               page.locator("#dt-search-0");
/*this.searchInput =
               page.locator("#dt-search");*/

this.noRecordsMessage =
page.getByText("No matching records found");

this.exportButton =
page.getByRole("button", {
    name: /Export/i
});

   }

    async expandSideMenu() {

        await this.expandMenu.click();

        await this.page.waitForTimeout(2000);
    }

    async clickAdmin() {

        await this.adminMenu.waitFor({
            state: "visible",
            timeout: 10000
        });

        await this.adminMenu.click();
    }

    async clickCompanyManagement() {

        await this.companyManagement.click();
    }

    async verifyCompanyPageDisplayed() {

        await expect(this.page)
            .toHaveURL(/CompanyManagement/);
    }

    async verifyGridDisplayed() {

        await expect(this.grid)
            .toBeVisible();
    }

    async verifySearchDisplayed() {

        await expect(this.searchBox)
            .toBeVisible();
    }

    async verifyCompanyNameColumn() {

        await expect(
            this.companyNameColumn
        ).toBeVisible();
    }

    async verifyCompanyCodeColumn() {

        await expect(
            this.companyCodeColumn
        ).toBeVisible();
    }

    async verifyCompanyData() {

        const rowCount =
            await this.companyRows.count();

        expect(rowCount)
            .toBeGreaterThan(0);

        console.log(
            `Total Companies: ${rowCount}`
        );
    }
    async enterSearchTerm(searchTerm) {
     //await this.page.pause();
    await this.searchInput.clear();

    await this.searchInput.fill(searchTerm);

}

async clearSearch() {

    await this.searchInput.clear();

}

async verifyMatchingRecordsDisplayed() {

    const count =
    await this.companyRows.count();

    expect(count)
        .toBeGreaterThan(0);

}

async verifyNoRecordsMessage() {

    await expect(
        this.noRecordsMessage
    ).toBeVisible();

}
async exportCompanies() {

    const downloadPromise =
    this.page.waitForEvent("download");

    await this.exportButton.click();

    this.download =
    await downloadPromise;

}
async verifyDownloadCompleted() {

    expect(
        this.download
    ).toBeTruthy();

}

}

module.exports = CompanyManagementPage;