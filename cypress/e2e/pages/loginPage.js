class LoginPage {
    visit() {
      cy.visit('/login', { failOnStatusCode: false })
      ; // Navigate to log in page
      
    }
  
    enterUserName(username) {
      cy.get('input[name="username"]').type(username); // Enter username
    }
    enterPassWord(passwd) {
      cy.get('input[name="password"]').type(passwd); // Enter Passwd
    }

    clickLoginButton() {
      cy.get('button[type="submit"]').click(); //Click on Login button
      
    }
 
   
  }
  
  export const loginPage = new LoginPage();