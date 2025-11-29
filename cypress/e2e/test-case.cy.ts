describe('TS_004 - Test Case', () => {

    beforeEach(() => {
        cy.openBootcampTestCases();
    });

    it('TC_019 - Create Test Case successfully', () => {

        const testCaseName = 'test mean';
        const instructionText = 'test banana 1';
        const expectedText = 'test by cypress';

        cy.get('.text-title').first().click();
        cy.wait(2000);

        cy.contains('login (0)')
            .first()
            .scrollIntoView()
            .click();
        cy.wait(2000);

        cy.contains('Add Test Case').click();
        cy.wait(2000);

        cy.get('input[placeholder="Input Test case name"]')
            .should('be.visible')
            .type(testCaseName);
        cy.wait(2000);

        cy.get('.angular-editor-textarea').eq(0)
            .click()
            .type(instructionText, { parseSpecialCharSequences: false });
        cy.wait(2000);

        cy.get('.angular-editor-textarea').eq(1)
            .click()
            .type(expectedText, { parseSpecialCharSequences: false });
        cy.wait(2000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(2000);

        cy.contains(testCaseName).should('exist');
    });


    it('TC_020 - Edit Test Case successfully', () => {

        const newName = 'test my banana';

        cy.get('.text-title').first().click();
        cy.wait(2000);

        cy.contains('login (1)')
            .first()
            .scrollIntoView()
            .click();
        cy.wait(2000);

        cy.get('i.fa-pen-to-square')
            .first()
            .click();
        cy.wait(2000);

        cy.get('input[placeholder="Input Test case name"]')
            .clear()
            .type(newName);
        cy.wait(2000);

        // 5) กด Save
        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(2000);

        cy.contains(newName).should('exist');
    });

    it('TC_021 - Delete Test Case successfully', () => {

        const deleteName = 'test my banana';

        cy.get('.text-title').first().click();
        cy.wait(2000);

        cy.contains('login (1)')
            .first()
            .scrollIntoView()
            .click();
        cy.wait(2000);

        cy.contains(deleteName).should('be.visible');

        cy.get('i.fa-trash-can')
            .should('be.visible')
            .click();
        cy.wait(2000);

        cy.contains('button', 'Confirm')
            .should('be.visible')
            .click();
        cy.wait(2000);

        cy.contains(deleteName).should('not.exist');
    });


});