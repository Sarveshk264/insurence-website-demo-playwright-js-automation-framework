const { test } = require("@playwright/test");
const { expect } = require("@playwright/test");

const LifeInsurancePage = require("../pages/LifeInsurencePage");
const insurenceData = require("../test-data/lifeInsurenceData");

test("Verify Quick Lead Submission with 'In Hurry? Submit now button'", async ({
  page,
}) => {
  const lifeInsurencePage = new LifeInsurancePage(page);

  await lifeInsurencePage.navigateToLifeInsurancePage();

  const user = insurenceData.validUser;

  await lifeInsurencePage.enterFirstName(user.firstName);
  await lifeInsurencePage.enterLastName(user.lastName);
  await lifeInsurencePage.enterEmail(user.email);
  await lifeInsurencePage.enterPhone(user.phone);
  await lifeInsurencePage.enterZipCode(user.zipCode);
  await lifeInsurencePage.selectAgent(user.agent);
  await lifeInsurencePage.acceptTerms();

  await lifeInsurencePage.clickSubmit();
});

test("Verify Applicant Information Flow", async ({ page }) => {

  

});