class Categories {

  categories(selectors) {
    // Return the Categories main link element
    return cy.xpath(selectors.categories);
  }

  phones(selectors) {
    // Return the Phones category link element
    return cy.xpath(selectors.phones);
  }

  phone1(selectors) {
    // Return the first phone product element
    return cy.xpath(selectors.phone1);
  }

  laptops(selectors) {
    // Return the Laptops category link element
    return cy.xpath(selectors.laptops);
  }

  laptop1(selectors) {
    // Return the first laptop product element
    return cy.xpath(selectors.laptop1);
  }

  monitors(selectors) {
    // Return the Monitors category link element
    return cy.xpath(selectors.monitors);
  }

  monitor1(selectors) {
    // Return the first monitor product element
    return cy.xpath(selectors.monitor1);
  }

  pageNext(selectors) {
    // Return the next page button element
    return cy.xpath(selectors.pageNext);
  }

  pagePrev(selectors) {
    // Return the previous page button element
    return cy.xpath(selectors.pagePrev);
  }

  itemNext(selectors) {
    // Return the first item on the next page
    return cy.xpath(selectors.itemNext);
  }

  itemPrev(selectors) {
    // Return the first item on the previous page
    return cy.xpath(selectors.itemPrev);
  }

  // ---------- ACTIONS & VERIFICATIONS ----------

  catProducts(selectors) {
    // Click Phones category and verify first phone is visible
    this.phones(selectors).click();
    cy.wait(1000);
    this.phone1(selectors).should("be.visible");
    cy.wait(1000);

    // Click Laptops category and verify first laptop is visible
    this.laptops(selectors).click();
    this.laptop1(selectors).should("be.visible");
    cy.wait(1000);

    // Click Monitors category and verify first monitor is visible
    this.monitors(selectors).click();
    this.monitor1(selectors).should("be.visible");
    cy.wait(1000);
  }

  pagination(selectors) {
    // Click Next page and verify first item is visible
    cy.wait(2000);
    this.pageNext(selectors).click();
    cy.wait(2000);
    this.itemNext(selectors).should("be.visible");
    cy.wait(1000);

    // Click Previous page and verify first item is visible
    this.pagePrev(selectors).click();
    cy.wait(1000);
    this.itemPrev(selectors).should("be.visible");
    cy.wait(1000);
  }
}

export default Categories;
