import 'cypress-xpath';
class MyInfoPage {
    clickOnMyInfo() {
        //cy.get('//*[@id="app"]//span[text()="My Info"]').click();
        cy.xpath('//*[@id="app"]//span[text()="My Info"]').click();
    }
    clickOnQualificationTab() {
        //cy.get(':nth-child(10) > .orangehrm-tabs-item').click();
        cy.xpath('//*[@id="app"]//a[text()="Qualifications"]').click();

    }
    clickOnAddButtonForLanguage() {
        //cy.get(':nth-child(5) > :nth-child(1) > .orangehrm-action-header > .oxd-button').click();
        cy.xpath('//*[@id="app"]//h6[text()="Languages"]/../button').click();
    }
    selectLanguage(language) {
        cy.get('form > div:nth-child(1) > div > div:nth-child(1) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').click();
        //cy.get('form > div:nth-child(1) > div > div:nth-child(1) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').invoke('show');
        //cy.xpath('//*[@id="app"]//label[text()="Language"]/../following-sibling::div').click();
        cy.contains(language).click();

    }
    selectFluency(fluencies) {
        cy.get('form > div:nth-child(1) > div > div:nth-child(2) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').click();
        // cy.get('form > div:nth-child(1) > div > div:nth-child(2) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').invoke('show')
        //cy.xpath('//*[@id="app"]//label[text()="Fluency"]/../following-sibling::div').click();
        cy.contains(fluencies).click();
        
    }
    selectCompetency(comptetancies) {
        cy.get('form > div:nth-child(1) > div > div:nth-child(3) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').click();
        //cy.get('form > div:nth-child(1) > div > div:nth-child(3) > div > div:nth-child(2) > div > div > div.oxd-select-text--after > i').invoke('show');
        //cy.xpath('//*[@id="app"]//label[text()="Competency"]/../following-sibling::div').click();
        cy.contains(comptetancies).click();
    }
    enterComments(entercomments) {
        cy.get('.oxd-textarea').type(entercomments);
    }
    clickOnSave() {
        cy.get('button[type="submit"]').click();
    }
    verifySuccessMessageIsDisplayed() {
        try {
            cy.contains('Successfully Saved').should('be.visible');
        } catch {
            console.log(error);
        }
        cy.screenshot('Take screenshot once the Success message is displayed');

    }
    verifyRecordIsDisplayedForLanguage(entercomments) {

        cy.xpath('//*[@id="app"]//div[text()="Language"]//following-sibling::div[text()="Comments"]/../../following-sibling::div/div/div/div[5]').each(($el, index, $list) => {
            if ($el.text().trim() === entercomments) {
                cy.log($el.text());
                console.log($el.text());
            }
        });



    }
    verifyRecordFound() {
        //cy.xpath('//*[@id="app"]//h6[text()="Languages"]/../../following-sibling::div/div/span').co
        cy.xpath('//*[@id="app"]//h6[text()="Languages"]/../../following-sibling::div/div/span')
            .then(($el) => {
                const message = $el.text().trim();
                cy.log('Message:', message);
                expect(message).to.include('(1) Record Found');
            });

    }

}

export const myInfoPage = new MyInfoPage();