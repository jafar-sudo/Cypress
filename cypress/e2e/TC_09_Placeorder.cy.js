/// <reference types="cypress" />

// Import the Placeorder page object
import Placeorder from "../pages/PlaceOrder.js";

describe('Place Order', () => {

  // Variables to hold page object and selectors
  let orderpage;
  let selectors;

  // Runs before each test
  beforeEach(() => {
    // Load the UI selectors from fixture file
    cy.fixture('PlaceorderSelectors').then((fixture) => {
      selectors = fixture.selectors; // Store element locators
    });

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of the Placeorder page object
    orderpage = new Placeorder();
  });

  it('Should show alert error message when entered without creds', () => {
    // Attempt to place order without filling any fields
    // Verify that alert message is shown
    orderpage.purchaseInvalid(selectors);
  });

  it('Should place order successfully', () => {
    // Place order using valid data stored in Cypress env
    orderpage.purchaseValid(selectors);
  });

});
