// Import the Login page object
import Login from '../pages/Login.js'

describe('Login Tests', () => {

  // Variables to hold page object and selectors
  let login
  let loginSelectors

  // Runs before each test
  beforeEach(() => {
    // Load the UI selectors from fixture file
    cy.fixture('LoginSelectors').then((loginFixture) => {
      loginSelectors = loginFixture.selectors
    })

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of the Login page object
    login = new Login()
  })

  it('Should show alert when logging in without credentials', () => {
    // Attempt login without entering username or password
    login.loginWithoutCredentials(loginSelectors)
  })

  it('Should login with valid credentials', () => {
    // Login using valid credentials stored in Cypress env or fixture
    login.loginWithValidUser(loginSelectors)
  })

  it('Should show alert for invalid credentials', () => {
    // Attempt login using invalid username or password
    login.loginWithInvalidUser(loginSelectors)
  })
})
