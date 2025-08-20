import { loginPage } from '../pages/loginPage';
import { dashboardPage } from '../pages/dashboardPage';

describe('Login Tests', () => {
  it('User should log in successfully with valid credentials', () => {
    loginPage.visit();
    loginPage.enterUserName("Admin");
    loginPage.enterPassWord("admin123");
    loginPage.clickLoginButton();
    dashboardPage.verifyProfilePics();
    
  });
  after(() => {
    dashboardPage.clickLogout(); // Log out after the test
  });
});
