// Import the Categories page object
import Categories from '../pages/Categories.js';

describe('Categories Test', () => {

  // Variables to store page object and selectors
  let categories;
  let categoriesSelectors;

  // Runs before each test
  beforeEach(() => {
    // Load category selectors from fixture file
    cy.fixture('CategoriesSelectors').then((selectors) => {
      categoriesSelectors = selectors;
    });

    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Create an instance of Categories page
    categories = new Categories();
  });

  it('Should display relevant product when clicked', () => {
    // Verify correct products are shown when category is selected
    categories.catProducts(categoriesSelectors);
  });

  it('Pagination should work correctly', () => {
    // Verify next and previous pagination works correctly
    categories.pagination(categoriesSelectors);
  });

});
