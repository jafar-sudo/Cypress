class Placeorder {

  // Returns the Name input field element
  name(selectors) {
    return cy.xpath(selectors.name);
  }

  // Returns the Country input field element
  country(selectors) {
    return cy.xpath(selectors.country);
  }

  // Returns the City input field element
  city(selectors) {
    return cy.xpath(selectors.city);
  }

  // Returns the Card input field element
  card(selectors) {
    return cy.xpath(selectors.card);
  }

  // Returns the Month input field element
  month(selectors) {
    return cy.xpath(selectors.month);
  }

  // Returns the Year input field element
  year(selectors) {
    return cy.xpath(selectors.year);
  }

  // Returns the Purchase button element
  purchaseButton(selectors) {
    return cy.xpath(selectors.purchaseButton);
  }

  // Returns the confirmation message element after purchase
  confirmPurchase(selectors) {
    return cy.xpath(selectors.confirmPurchase);
  }

  // Returns the Cart button/link element
  cart(selectors) {
    return cy.xpath(selectors.cart);
  }

  // Returns the Place Order button element
  placeOrderButton(selectors) {
    return cy.xpath(selectors.placeOrderButton);
  }


  // Attempt to place an order without filling any details
  purchaseInvalid(selectors) {
    this.cart(selectors).click();             // Open cart
    this.placeOrderButton(selectors).click(); // Click Place Order
    this.purchaseButton(selectors).click();   // Click Purchase without entering details

    // Verify that an alert is shown
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Please fill out Name and Creditcard.');
    });
  }

  // Place an order using valid data stored in Cypress environment
  purchaseValid(selectors) {
    const data = Cypress.env('placeOrder');  // Get sensitive order data from env

    this.cart(selectors).click();             // Open cart
    this.placeOrderButton(selectors).click(); // Click Place Order

    // Fill in the order form fields
    this.name(selectors).clear().type(data.name);
    this.country(selectors).clear().type(data.country);
    this.city(selectors).clear().type(data.city);
    this.card(selectors).clear().type(data.card);
    this.month(selectors).clear().type(data.month);
    this.year(selectors).clear().type(data.year);

    this.purchaseButton(selectors).click();  // Click Purchase button
    this.confirmPurchase(selectors).should('be.visible'); // Verify confirmation
  }
}

export default Placeorder;
