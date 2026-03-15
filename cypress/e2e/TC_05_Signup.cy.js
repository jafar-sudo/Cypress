// Import the Signup page object
import Signup from '../pages/Signup.js';

describe('Signup Functionality', () => {

  // Variables to store page object, selectors, and test data
  let signup;
  let signupSelectors;
  let signupData;

  // Runs before each test
  beforeEach(() => {
    // Load signup selectors and test data from fixture file
    cy.fixture('SignupSelectors').then((fixture) => {
      signupSelectors = fixture.selectors;
      signupData = fixture.data;
    });

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of Signup page
    signup = new Signup();
  });

  it('Should show alert for invalid signup attempt (empty fields)', () => {
    // Try to signup without entering any details
    signup.signupInvalidUser(signupSelectors, signupData.invalidUser);
  });

  it('Should successfully signup with random valid user credentials', () => {
    // Signup using valid user data
    signup.signupValidUser(signupSelectors, signupData.validUser);
  });
});
