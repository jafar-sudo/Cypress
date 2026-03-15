import ContactPage from "../pages/ContactPage";

const contactpage = new ContactPage();

describe('Contact Form Test', () => {
  it('should submit contact form using fixture data', () => {
    cy.visit('/'); // baseUrl defined in cypress.config.js

    cy.fixture('contactData').then((data) => {
      const user = data.valid[0];
      contactpage.fillContactForm(user);

      // Verify alert message
      cy.on('window:alert', (txt) => {
        expect(txt).to.contains('Thanks for the message');
      });
    });
  });
});

describe('Invalid Contact details', () => {
  it('should accept invalid data from fixture', () => {
    cy.visit('/');

    cy.fixture('contactData').then((data) => {
      const user = data.invalid[0];
      contactpage.fillContactForm(user);

      // Verify alert message
      cy.on('window:alert', (txt) => {
        expect(txt).to.contains('Thanks for the message');
      });
    });
  });
});
