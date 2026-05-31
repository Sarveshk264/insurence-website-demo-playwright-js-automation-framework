const { expect } = require("@playwright/test");

class HomePage {
  constructor(page) {
    this.page = page;

    this.getStartedButton = page.getByRole("link", { name: "GET STARTED" });
  }

  async navigateToHomePage() {
    await this.page.goto("https://insurancewebsitedemo.com/");
  }

  async verifyHomePageUrl() {
    await expect(this.page).toHaveURL("https://insurancewebsitedemo.com/");
  }

  async clickGetStartedButton() {
    await this.getStartedButton.click();
  }

  async verifyGetStartedPageUrl() {
    await expect(this.page).toHaveURL(
      "https://insurancewebsitedemo.com/online-insurance-quotes",
    );
  }
}

module.exports = HomePage;
