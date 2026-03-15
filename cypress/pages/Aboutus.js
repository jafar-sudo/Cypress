class Aboutpage{

    About() {
         cy.xpath("//a[normalize-space()='About us']").click();
    }
   VerifyPopup(){
        cy.xpath("//h5[@id='videoModalLabel']").should('be.visible');
   }
   PlaybuttonVisible(){
    cy.xpath("//button[@title='Play Video']").should('be.visible');
    

   }
   Playingvideo(){
    cy.xpath("//button[@title='Play Video']").click();

   }
  closeModal(option) {
  if(option === 'top') {
    cy.xpath("//div[@id='videoModal']//span[@aria-hidden='true'][normalize-space()='×']").click();
  } else if(option === 'bottom') {
    cy.xpath("//div[@id='videoModal']//button[@type='button'][normalize-space()='Close']").should('not.be.visible');
  }

}


}export default Aboutpage;