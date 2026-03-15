class Products {

  item1(selectors) {
    // Return the first product item element
    return cy.xpath(selectors.item1);
  }

  image(selectors) {
    // Return the product image element
    return cy.xpath(selectors.image);
  }

  productName(selectors) {
    // Return the product name element
    return cy.xpath(selectors.productName);
  }

  itemPrice(selectors) {
    // Return the product price element
    return cy.xpath(selectors.itemPrice);
  }

  productDesc(selectors) {
    // Return the product description element
    return cy.xpath(selectors.productDesc);
  }

  addCartButton(selectors) {
    // Return the Add to Cart button element
    return cy.xpath(selectors.addCartButton);
  }

  productDetails(selectors) {
    // Click on a product and verify its details are visible
    this.item1(selectors).click();
    cy.wait(1000);
    this.image(selectors).should("be.visible");
    this.productName(selectors).should("be.visible");
    this.itemPrice(selectors).should("be.visible");
    this.productDesc(selectors).should("be.visible");
  }

  addToCart(selectors) {
    // Click on a product, handle alert, and click Add to Cart
    this.item1(selectors).click();
    cy.wait(1000);

    cy.on("window:alert", (message) => {
      expect(message).to.equal("Product added");
    });

    this.addCartButton(selectors).click();
  }
}

export default Products;
