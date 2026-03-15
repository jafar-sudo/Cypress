class ContactPage{

    Contact() {
         cy.xpath("//a[text()='Contact']").click();
    }
    ContactPopUp(){
         cy.xpath("//h5[@id='exampleModalLabel']").should('be.visible');
         cy.wait(3000)
    }
    enterEmail(email){
         cy.xpath("//input[@id='recipient-email']").type(email);
    }
    enterName(name){
         cy.xpath("//input[@id='recipient-name']").type(name);
    }
    enterMessage(message){
         cy.xpath("//textarea[@id='message-text']").type(message);
    }
    Submit(){
         cy.xpath("//button[normalize-space()='Send message']").click();
    }

    fillContactForm(user){
        this.Contact();
        this.ContactPopUp();
        this.enterEmail(user.email);
        this.enterName(user.name);
        this.enterMessage(user.message);
        this.Submit();

    }
}
export default ContactPage;