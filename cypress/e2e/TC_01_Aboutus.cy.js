import Aboutpage from "../pages/Aboutus";

const aboutpage = new Aboutpage();

describe('AboutUs Tab - Close Icon', () => {
  it('Click on About Us tab', () => {
    cy.visit('/');
    aboutpage.About();
    cy.wait(2000);
    aboutpage.VerifyPopup();
    cy.wait(2000);
    aboutpage.PlaybuttonVisible();
    cy.wait(2000);
    aboutpage.Playingvideo();
    cy.wait(2000);
    aboutpage.closeModal('top');  
    cy.wait(1000)  
    aboutpage.closeModal('bottom');
  });
});


