/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      login(): Chainable<void>;
      openBootcampTestCases(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', () => {
  cy.visit('https://new-bananatesting.onbananacoding.com/');

  cy.get('input[name="email"]').type('phadungkiart@bananacoding.com');
  cy.get('input[type="password"]').type('pm1045709gtr');
  cy.contains('Sign in').click();
});

Cypress.Commands.add('openBootcampTestCases', () => {
  cy.login();                            // ใช้ custom command
  cy.get('.card.bc-card').first().click();
  cy.get('#test_cases').click();
});

export {}; 
