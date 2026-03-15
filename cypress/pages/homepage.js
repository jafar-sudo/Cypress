class Homepage {

  logo(selectors) {
    return cy.xpath(selectors.logo);
  }

  homeButton(selectors) {
    return cy.xpath(selectors.homeButton);
  }

  contactButton(selectors) {
    return cy.xpath(selectors.contactButton);
  }

  aboutUsButton(selectors) {
    return cy.xpath(selectors.aboutUsButton);
  }

  cartButton(selectors) {
    return cy.xpath(selectors.cartButton);
  }

  loginButton(selectors) {
    return cy.xpath(selectors.loginButton);
  }

  signupButton(selectors) {
    return cy.xpath(selectors.signupButton);
  }

  navPrevious(selectors) {
    return cy.xpath(selectors.navPrevious);
  }

  navNext(selectors) {
    return cy.xpath(selectors.navNext);
  }

  banner(selectors) {
    return cy.xpath(selectors.banner);
  }

  categories(selectors) {
    return cy.xpath(selectors.categories);
  }

  phones(selectors) {
    return cy.xpath(selectors.phones);
  }

  laptops(selectors) {
    return cy.xpath(selectors.laptops);
  }

  monitors(selectors) {
    return cy.xpath(selectors.monitors);
  }

  // ✅ UPDATED: URL validation using env file
  homepagelanding() {
    cy.url().should('eq', Cypress.env('baseUrl'));
  }

  elementsVisibility(selectors) {
    this.logo(selectors).should('be.visible');
    this.homeButton(selectors).should('be.visible');
    this.contactButton(selectors).should('be.visible');
    this.aboutUsButton(selectors).should('be.visible');
    this.cartButton(selectors).should('be.visible');
    this.loginButton(selectors).should('be.visible');
    this.signupButton(selectors).should('be.visible');
    this.navPrevious(selectors).should('be.visible');
    this.navNext(selectors).should('be.visible');
    this.banner(selectors).should('be.visible');
    this.categories(selectors).should('be.visible');
    this.phones(selectors).should('be.visible');
    this.laptops(selectors).should('be.visible');
    this.monitors(selectors).should('be.visible');
  }
}

export default Homepage;
