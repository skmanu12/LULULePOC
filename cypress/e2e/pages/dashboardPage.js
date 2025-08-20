class DashboardPage {
  verifyProfilePics() {
    cy.get('img[alt="profile picture"]').should('be.visible'); // Validate profile pics
    cy.screenshot('profile-picture-visible'); // Take a screenshot
  }
  clickLogout() {
    cy.get('img[alt="profile picture"]:first-child').click(); // Open dropdown
    cy.get('a[href="/web/index.php/auth/logout"]', { timeout: 15000 }) // Wait up to 15 seconds
    .should('be.visible');
    cy.screenshot('before-logout'); // Take a screenshot before logout
    cy.get('a[href="/web/index.php/auth/logout"]').click(); // Click logout
  }
  }
  
  export const dashboardPage = new DashboardPage();