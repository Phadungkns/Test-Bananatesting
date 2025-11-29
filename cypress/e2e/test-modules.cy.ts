describe('TS_002 - Test Modules', () => {

    beforeEach(() => {
        cy.openBootcampTestCases();   // login + เข้า project + เข้า Test Cases
    });

    it('TC_007 - Create Test Module successfully', () => {

        cy.get('.fa-square-plus').click();
        cy.wait(3000);

        cy.get('#moduleName')
            .should('be.visible')
            .type('testing cypress');
        cy.wait(3000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(3000);

        cy.contains('testing cypress')
            .should('exist');
        cy.wait(3000);
    });

    it('TC_008 - Create Test Module with duplicate name (allowed)', () => {
        const name = 'testing cypress';


        cy.get('.fa-square-plus').click();
        cy.wait(2000);

        cy.get('#moduleName')
            .should('be.visible')
            .clear()
            .type(name);
        cy.wait(2000);

        cy.contains('button', 'Save').click();

    });


    it('TC_009 - Create Test Module with meaningless name (...///)', () => {

        cy.get('.fa-square-plus').click();
        cy.wait(3000);

        cy.get('#moduleName')
            .should('be.visible')
            .type('...///');
        cy.wait(3000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(3000);

    });

    it('TC_010 - Create Test Module with empty name', () => {

        cy.get('.fa-square-plus').click();
        cy.wait(3000);

        cy.get('#moduleName')
            .should('be.visible')
            .clear();
        cy.wait(3000);

        cy.contains('button', 'Save')
            .should('be.enabled')
            .click();
        cy.wait(3000);

        cy.contains('Error Code: 400')
            .should('be.visible');
    });

    it('TC_011 - Edit Test Module and clear name (should show validation error)', () => {

        cy.get('.fa-ellipsis-vertical').eq(2)
            .click({ force: true });
        cy.wait(3000);

        cy.get('ul.dropdown-menu.show')
            .should('be.visible')
            .within(() => {
                cy.contains('a.dropdown-item', 'Edit').click();
            });
        cy.wait(3000);

        cy.get('#moduleName')
            .should('be.visible')
            .clear();
        cy.wait(3000);

        cy.contains('button', 'Update')
            .should('be.visible')
            .click();
        cy.wait(3000);
    });

    it('TC_012 - Edit Test Module and append new name (test1)', () => {

        cy.get('.fa-ellipsis-vertical')
            .eq(2)
            .scrollIntoView()
            .click({ force: true });
        cy.wait(2000);

        cy.get('ul.dropdown-menu.show')
            .should('be.visible')
            .within(() => {
                cy.contains('a.dropdown-item', 'Edit').click({ force: true });
            });
        cy.wait(2000);

        cy.get('#moduleName')
            .should('be.visible')
            .invoke('val')
            .then((oldName: any) => {

                const newName = `${oldName} test1`;

                cy.get('#moduleName')
                    .clear()
                    .type(newName);

                // 4) Click Update
                cy.contains('button', 'Update')
                    .should('be.visible')
                    .click();
                cy.wait(1500);

                cy.contains(newName).should('exist');
            });
    });


    it('TC_013 - Delete Test Module', () => {

        cy.get('.fa-ellipsis-vertical')
            .its('length')
            .then((countBefore) => {

                cy.get('.fa-ellipsis-vertical')
                    .last()
                    .scrollIntoView()
                    .click({ force: true });
                cy.wait(2000);

                cy.get('ul.dropdown-menu.show')
                    .should('exist')
                    .within(() => {
                        cy.contains('a.dropdown-item', 'Delete')
                            .click({ force: true });
                    });
                cy.wait(2000);

                cy.contains('button', 'Confirm')
                    .should('be.visible')
                    .click({ force: true });
                cy.wait(2000);

                cy.get('.fa-ellipsis-vertical')
                    .its('length')
                    .should('eq', countBefore - 1);
            });
    });

});
