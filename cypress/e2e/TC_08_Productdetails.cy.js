// Import the Products page object
import Products from '../pages/Products.js';

describe('Products Test', () => {

  // Variables to store page object and selectors
  let products;
  let productsSelectors;

  // Runs before each test case
  beforeEach(() => {
    // Load product selectors from fixture file
    cy.fixture('ProductsSelectors').then((selectors) => {
      productsSelectors = selectors;
    });

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of Products page
    products = new Products();
  });

  it('Should display product image, name, price, description', () => {
    // Verify product image, name, price and description are visible
    products.productDetails(productsSelectors);
  });

  it('Add to cart should work correctly', () => {
    // Verify product can be added to cart successfully
    products.addToCart(productsSelectors);
  });

});
