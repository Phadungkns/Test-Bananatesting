describe('TS_003 - Test Scenarios', () => {

    beforeEach(() => {
        cy.openBootcampTestCases();
    });

    it('TC_014 - Create Test Scenario successfully', () => {

        const scenarioName = 'login';

        cy.get('.fa-square-plus').eq(1).click();
        cy.wait(3000);

        cy.get('#scenarioName')
            .should('be.visible')
            .type(scenarioName);
        cy.wait(3000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(3000);

        cy.contains(scenarioName).should('exist');
        cy.wait(3000);
    });

    it('TC_015 - Create Test Scenario successfully with duplicate name allowed', () => {

        const scenarioName = 'login';

        cy.get('.fa-square-plus').eq(1).click();
        cy.wait(2000);

        cy.get('#scenarioName')
            .should('be.visible')
            .clear()
            .type(scenarioName);
        cy.wait(2000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(2000);

        cy.contains(scenarioName).should('exist');
        cy.wait(2000);
    });

    it('TC_016 - Create Test Scenario with empty name should show error', () => {

        cy.get('.fa-square-plus').eq(1).click();
        cy.wait(2000);

        cy.get('#scenarioName')
            .should('be.visible')
            .clear();
        cy.wait(1000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(2000);

    });

    it('TC_017 - Edit Test Scenario name successfully', () => {

        const oldScenarioName = 'login';
        const newScenarioName = 'login 8888';

        cy.get('.text-title').first().click();
        cy.wait(2000);

        cy.contains(oldScenarioName)
            .parent()
            .find('.fa-ellipsis-vertical')
            .click();
        cy.wait(500);

        cy.get('.dropdown-menu.show')
            .should('be.visible')
            .within(() => {
                cy.contains('Edit').click();
            });

        cy.wait(2000);

        cy.get('#scenarioName')
            .should('be.visible')
            .clear()
            .type(newScenarioName);
        cy.wait(2000);

        cy.contains('button', 'Update')
            .should('be.enabled')
            .click();
        cy.wait(2000);

        cy.contains(newScenarioName).should('exist');
    });

    it('TC_018 - Delete Test Scenario successfully', () => {

        const scenarioName = 'login 8888'; // ตัวที่จะลบ

        cy.get('.text-title').first().click();
        cy.wait(2000);

        cy.contains(scenarioName)
            .parent()
            .find('.fa-ellipsis-vertical')
            .click();
        cy.wait(2000);

        cy.get('.dropdown-menu.show')
            .should('be.visible')
            .within(() => {
                cy.contains('Delete').click();   
            });
        cy.wait(2000);

        cy.contains('button', 'Confirm')
            .should('be.visible')
            .click();
        cy.wait(2000);

        cy.contains(scenarioName).should('not.exist');
    });







});