// Import the Contact page object
import ContactPage from "../pages/ContactPage.js";

// Create an instance of ContactPage
const contactPage = new ContactPage();

describe('Contact Form Test', () => {

  let contactSelectors;

  beforeEach(() => {
    // Load ONLY selectors from fixture
    cy.fixture('ContactPageSelectors').then((fixture) => {
      contactSelectors = fixture.selectors;
    });

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));
  });

  it('should submit contact form with valid data', () => {
    // Get valid user data from env file
    const validUser = Cypress.env('contactValidUser');

    contactPage.fillContactForm(contactSelectors, validUser);

    cy.on('window:alert', (txt) => {
      expect(txt).to.contains('Thanks for the message');
    });
  });

  it('should submit contact form with invalid data', () => {
    // Get invalid user data from env file
    const invalidUser = Cypress.env('contactInvalidUser');

    contactPage.fillContactForm(contactSelectors, invalidUser);

    cy.on('window:alert', (txt) => {
      expect(txt).to.contains('Thanks for the message');
    });
  });
});
