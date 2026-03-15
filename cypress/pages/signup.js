class Signup {

  openSignupModal(selectors) {
    // Click the Sign Up link to open the signup modal
    cy.xpath(selectors.signupLink).click()
  }

  enterUsername(selectors, username) {
    // Enter a username in the signup form
    cy.xpath(selectors.usernameInput).clear().type(username)
  }

  enterPassword(selectors, password) {
    // Enter a password in the signup form
    cy.xpath(selectors.passwordInput).clear().type(password)
  }

  clickSignupButton(selectors) {
    // Click the signup button to submit the form
    cy.xpath(selectors.signupButton).click()
  }

  clickCloseButton(selectors) {
    // Click the close button to close the signup modal
    cy.xpath(selectors.closeButton).click()
  }

  generateRandomUser() {
    // Generate random username and password for testing
    const randomString = Math.random().toString(36).substring(2, 10)
    const username = `user_${randomString}`
    const password = `Pass_${randomString}`
    return { username, password }
  }

  signupInvalidUser(selectors, data) {
    // Attempt signup without entering any credentials
    this.openSignupModal(selectors)
    cy.wait(1000)
    this.clickSignupButton(selectors)

    // Verify alert for missing username and password
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Please fill out Username and Password.')
    })
  }

  signupValidUser(selectors, userData) {
    // Sign up using valid credentials (random or from fixture)
    const randomUser = userData || this.generateRandomUser()

    this.openSignupModal(selectors)
    cy.wait(1000)
    this.enterUsername(selectors, randomUser.username)
    this.enterPassword(selectors, randomUser.password)
    this.clickSignupButton(selectors)

    // Verify success alert
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Sign up successful.')
    })

    // Log created user for debugging
    cy.log(`Created user: ${randomUser.username} / ${randomUser.password}`)
  }

}

export default Signup
