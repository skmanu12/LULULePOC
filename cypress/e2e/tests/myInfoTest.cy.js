import { loginPage } from '../pages/loginPage';
import { myInfoPage } from '../pages/myInfoPage';



describe('My Info Page Tests', () => {
  it('Verify all My Info details are verified', () => {
    let entercomments='Info updated6';
   loginPage.visit();
    loginPage.enterUserName("Admin");
    loginPage.enterPassWord("admin123");
    loginPage.clickLoginButton();
    
    myInfoPage.clickOnMyInfo();
    myInfoPage.clickOnQualificationTab();
    myInfoPage.clickOnAddButtonForLanguage();
    myInfoPage.selectLanguage("English");
    myInfoPage.selectFluency("Reading");
    myInfoPage.selectCompetency("Good");
    myInfoPage.enterComments(entercomments);
    myInfoPage.clickOnSave();
    myInfoPage.verifySuccessMessageIsDisplayed();
    myInfoPage.verifyRecordIsDisplayedForLanguage(entercomments);
    myInfoPage.verifyRecordFound();
    
  });

});
