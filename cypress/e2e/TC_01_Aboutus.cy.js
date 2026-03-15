// Import the About page object
import Aboutpage from "../pages/Aboutus.js";

describe('AboutUs Tab - Close Icon', () => {

  // Variable to hold Aboutpage class instance
  let aboutpage;

  // Runs before each test
  beforeEach(() => {
    // Load About Us selectors fixture and assign it an alias
    cy.fixture('AboutUsSelectors').as('aboutSelectors');

    // Create a new instance of Aboutpage
    aboutpage = new Aboutpage();
  });

  it('Click on About Us tab', function () {
    // Visit the application home page
    cy.visit(Cypress.env('baseUrl'));

    // Click on About Us tab using selectors from fixture
    aboutpage.About(this.aboutSelectors);

    // Verify About Us popup is visible
    aboutpage.VerifyPopup(this.aboutSelectors);

    // Verify Play button is visible in popup
    aboutpage.PlaybuttonVisible(this.aboutSelectors);

    // Click Play button to play the video
    aboutpage.Playingvideo(this.aboutSelectors);

    // Close the modal using the top close (X) icon
    aboutpage.closeModal('top', this.aboutSelectors);

    // Attempt to close the modal using the bottom Close button
    aboutpage.closeModal('bottom', this.aboutSelectors);
  });

});
