class LifeInsurancePage {
  constructor(page) {
    this.page = page;

    // Locators
    this.firstNameInput = page.getByRole("textbox", {
      name: "First Name",
    });

    this.lastNameInput = page.getByRole("textbox", {
      name: "Last Name",
    });

    this.emailInput = page.getByRole("textbox", {
      name: "Email Address:",
    });

    this.phoneInput = page.getByRole("textbox", {
      name: "Phone Number:",
    });

    this.zipCodeInput = page.getByRole("textbox", {
      name: "Digit Zip:",
    });

    this.agentDropdown = page.getByLabel("Referring Agent? No Agent");

    this.termsCheckbox = page.getByRole("checkbox", {
      name: /By submitting this form/i,
    });

    this.submitButton = page.getByRole("button", {
      name: "In a Hurry? Submit Now",
    });
  }

  async navigateToLifeInsurancePage() {
    await this.page.goto(
      "https://secureformsolutions.com/form/insurancewebsitedemo.com/life",
    );
  }

  async enterFirstName(firstName) {
    await this.firstNameInput.fill(firstName);
  }

  async enterLastName(lastName) {
    await this.lastNameInput.fill(lastName);
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
  }
  //hello

  async enterPhone(phone) {
    await this.phoneInput.fill(phone);
  }

  async enterZipCode(zipCode) {
    await this.zipCodeInput.fill(zipCode);
  }

  async selectAgent(agent) {
    await this.agentDropdown.selectOption({ label: agent });
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async fillLeadForm(userData) {
    await this.enterFirstName(userData.firstName);

    await this.enterLastName(userData.lastName);

    await this.enterEmail(userData.email);

    await this.enterPhone(userData.phone);

    await this.enterZipCode(userData.zipCode);

    await this.selectAgent(userData.agent);

    await this.acceptTerms();
  }
}

module.exports = LifeInsurancePage;
