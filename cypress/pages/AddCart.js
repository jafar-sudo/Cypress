class AddCart {

  addItems(productNames) {
    // Reduce array to a Cypress chain to ensure sequential execution
    return productNames.reduce((chain, product) => {
      return chain.then(() => {
        // Wait for product link and click
        return cy.xpath(`//a[normalize-space()='${product}']`, { timeout: 10000 })
          .should('be.visible')
          .click()
          .then(() => {
            cy.url({ timeout: 10000 }).should('include', 'prod.html');

            cy.on('window:alert', (str) => {
              expect(str).to.equal('Product added');
            });

            cy.contains('Add to cart', { timeout: 10000 })
              .should('be.visible')
              .click();

            // Return to home page
            return cy.get('a.nav-link', { timeout: 10000 })
              .contains('Home')
              .click();
          });
      });
    }, cy.wrap(null)); // start with a resolved chain
  }

  captureCartItems() {
    return cy.get('#cartur', { timeout: 10000 })
      .click()
      .get('#tbodyid tr td:nth-child(2)', { timeout: 10000 })
      .should('exist')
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
