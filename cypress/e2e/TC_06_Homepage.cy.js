// Import the Homepage page object
import Homepage from '../pages/Homepage.js';

describe('Homepage Tests', () => {

  let homepage;
  let homepageSelectors;

  beforeEach(() => {

    // Load homepage selectors from fixture file
    cy.fixture('HomepageSelectors').then((selectors) => {
      homepageSelectors = selectors;
    });

    // Visit the application home page using env URL
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of Homepage page
    homepage = new Homepage();
  });

  it('Should land on the correct homepage URL', () => {
    // Verify the current URL matches baseUrl from env
    homepage.homepagelanding();
  });

  it('Should display all key elements on homepage', () => {
    // Verify all important homepage elements are visible
    homepage.elementsVisibility(homepageSelectors);
  });

});
