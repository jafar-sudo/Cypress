import AddCart from '../pages/AddCart';
import selectors from '../fixtures/addCartSelectors.json';

describe('Add multiple products to cart', () => {
  const addCart = new AddCart();

  it('should get all product names and add them to the cart', () => {
    cy.visit('/');

    cy.get(selectors.productCardTitles)
      .should('have.length.greaterThan', 0);

    const products = [];
    cy.get(selectors.productCardTitles).each((ls) => {
      products.push(ls.text().trim());
    }).then(() => {

      addCart.addItems(products);

      addCart.captureCartItems().then((cartItems) => {
        expect(cartItems.length).to.be.greaterThan(0);

        cartItems.forEach(item => {
          expect(products).to.include(item);
        });
      });
    });
  });
});
