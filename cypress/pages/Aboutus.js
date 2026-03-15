class Aboutpage {

  constructor() {
    // Load About Us selectors from fixture file
    cy.fixture('AboutUsSelectors').then((selectors) => {
      this.selectors = selectors
    })
  }

  About() {
    // Click on the About Us link/tab
    cy.xpath(this.selectors.aboutLink).click()
  }

  VerifyPopup() {
    // Verify that the About Us popup title is visible
    cy.xpath(this.selectors.popupTitle).should('be.visible')
  }

  PlaybuttonVisible() {
    // Check that the play button is visible on the popup
    cy.xpath(this.selectors.playButton).should('be.visible')
  }

  Playingvideo() {
    // Click on the play button to start the video
    cy.xpath(this.selectors.playButton).click()
  }

  closeModal(option) {
    // Close modal using the top close icon
    if (option === 'top') {
      cy.xpath(this.selectors.closeTop).click()

    // Verify bottom close option is not visible
    } else if (option === 'bottom') {
      cy.xpath(this.selectors.closeBottom).should('not.be.visible')
    }
  }
}

export default Aboutpage
