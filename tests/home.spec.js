const { test } = require("@playwright/test");

const HomePage = require("../pages/HomePage");

test("Verify Get Started Navigation", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigateToHomePage();

  await homePage.verifyHomePageUrl();

  await homePage.clickGetStartedButton();

  await homePage.verifyGetStartedPageUrl();
});
