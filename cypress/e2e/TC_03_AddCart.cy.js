import AddCart from '../pages/AddCart.js';

describe('Add multiple products to cart', () => {
  const addCart = new AddCart();

  it('should get all product names and add them to the cart', () => {
    cy.visit(Cypress.env('baseUrl'));

    // Wait for product list
    cy.get('#tbodyid .card-title', { timeout: 10000 })
      .should('have.length.greaterThan', 0);

    const products = [];

    // Capture product names
    cy.get('#tbodyid .card-title', { timeout: 10000 }).each((el) => {
      products.push(el.text().trim());
    }).then(() => {
      cy.log('All products:', products);

      // Add all products sequentially
      addCart.addItems(products).then(() => {
        // Capture cart items AFTER all products added
        addCart.captureCartItems().then((cartItems) => {
          cy.log('Products in cart:', cartItems);

          expect(cartItems.length).to.be.greaterThan(0);
          cartItems.forEach(item => {
            expect(products).to.include(item);
          });
        });
      });
    });
  });
});
