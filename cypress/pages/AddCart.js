import selectors from '../fixtures/addCartSelectors.json';

class AddCart {

  addItems(productNames) {
    productNames.forEach((product) => {

      const productXpath =
        selectors.productLinkXpath.replace('{{productName}}', product);

      cy.xpath(productXpath, { timeout: 10000 })
        .should('be.visible')
        .click();

      cy.url().should('include', 'prod.html');

      cy.on('window:alert', (str) => {
        expect(str).to.equal('Product added');
      });

      cy.contains(selectors.addToCartButtonText)
        .should('be.visible')
        .click();

      cy.get(selectors.homeNavLink)
        .contains(selectors.homeText)
        .click();
    });

    return cy.wrap(null);
  }

  captureCartItems() {
    return cy.get(selectors.cartLink)
      .click()
      .get(selectors.cartItemNames)
      .then($cells =>
        Cypress.$.makeArray($cells).map(el => el.innerText.trim())
      )
      .then(items => {
        cy.log(`Items in the cart: ${items.join(', ')}`);
        return cy.wrap(items);
      });
  }
}

export default AddCart;
