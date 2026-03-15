class Login {

  openLoginModal(selectors) {
    // Click on the Login link to open login modal
    cy.xpath(selectors.loginLink).click()
  }

  enterUsername(selectors, username) {
    // Enter the username into the username input field
    cy.xpath(selectors.usernameInput).clear().type(username)
  }

  enterPassword(selectors, password) {
    // Enter the password into the password input field
    cy.xpath(selectors.passwordInput).clear().type(password)
  }

  clickLoginButton(selectors) {
    // Click the login button to submit credentials
    cy.xpath(selectors.loginButton).click()
  }

  clickCloseButton(selectors) {
    // Click the close button to close the login modal
    cy.xpath(selectors.closeButton).click()
  }

  loginWithoutCredentials(selectors) {
    // Attempt login without entering credentials
    this.openLoginModal(selectors)
    cy.wait(1000)
    this.clickLoginButton(selectors)

    // Verify alert message is displayed
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Please fill out Username and Password.')
    })
  }

  loginWithValidUser(selectors) {
    // Login using valid credentials from env file
    const user = Cypress.env('loginValidUser')

    this.openLoginModal(selectors)
    cy.wait(1000)
    this.enterUsername(selectors, user.username)
    this.enterPassword(selectors, user.password)
    this.clickLoginButton(selectors)

    // Assertion: verify logged-in user element is present
    cy.xpath("//a[@id='nameofuser']").then(($el) => {
      expect($el).to.exist
    })
    
  }

  loginWithInvalidUser(selectors) {
    // Login using invalid credentials from env file
    const user = Cypress.env('loginInvalidUser')

    this.openLoginModal(selectors)
    cy.wait(1000)
    this.enterUsername(selectors, user.username)
    this.enterPassword(selectors, user.password)
    this.clickLoginButton(selectors)

    // Verify alert for wrong password
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Wrong password.')
    })
  }
}

export default Login
