class ContactPage {

  Contact(selectors) {
    // Click on the Contact link/tab
    cy.xpath(selectors.contactLink).click();
  }

  ContactPopUp(selectors) {
    // Verify that the Contact modal popup is visible
    cy.xpath(selectors.modalTitle).should('be.visible');
  }

  enterEmail(selectors, email) {
    // Type the email into the email input field
    cy.xpath(selectors.emailInput).type(email);
  }

  enterName(selectors, name) {
    // Type the name into the name input field
    cy.xpath(selectors.nameInput).type(name);
  }

  enterMessage(selectors, message) {
    // Type the message into the message input field
    cy.xpath(selectors.messageInput).type(message);
  }

  Submit(selectors) {
    // Click on the Send button to submit the form
    cy.xpath(selectors.sendButton).click();
  }

  fillContactForm(selectors, user) {
    // Complete flow to fill and submit the contact form
    this.Contact(selectors);                     // Open Contact form
    this.ContactPopUp(selectors);                // Verify popup visible
    this.enterEmail(selectors, user.email);      // Enter email
    this.enterName(selectors, user.name);        // Enter name
    this.enterMessage(selectors, user.message);  // Enter message
    this.Submit(selectors);                      // Submit form
  }
}

export default ContactPage;
