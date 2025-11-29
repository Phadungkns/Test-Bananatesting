describe('TS_001 - Login', () => {
  it('TC_001 - Login compless', () => {
    cy.visit('https://new-bananatesting.onbananacoding.com/');

    cy.get('input[name="email"]').type('phadungkiart@bananacoding.com');
    cy.get('input[type="password"]').type('pm1045709gtr');
    cy.contains('Sign in').click();

    cy.url().should('include', '/project');

    cy.wait(3000);
  });

  it('TC_002 - input Email wrong', () => {
    cy.visit('https://new-bananatesting.onbananacoding.com/');

    cy.get('input[name="email"]').type('wrongemail@fake.com');
    cy.get('input[type="password"]').type('pm1045709gtr');
    cy.contains('Sign in').click();

    cy.contains('Incorrect email or password')
      .should('be.visible');

    cy.url().should('not.include', '/project');

    cy.wait(3000);
  });


  it('TC_003 - input Password wrong', () => {
    cy.visit('https://new-bananatesting.onbananacoding.com/');

    cy.get('input[name="email"]').type('phadungkiart@bananacoding.com');
    cy.get('input[type="password"]').type('wrongpass');
    cy.contains('Sign in').click();

    cy.contains('Email or password is invalid')
      .should('be.visible');

    cy.url().should('not.include', '/project');
    cy.wait(3000);
  });

  

  it('TC_004 - Login with empty email and password', () => {
    cy.visit('https://new-bananatesting.onbananacoding.com/');

    cy.contains('Sign in').click();

    cy.contains('Email is required')
      .should('be.visible');

    cy.contains('Password is required')
      .should('be.visible');

    cy.url().should('not.include', '/project')
    cy.wait(3000);
  });


  it('TC_005 - Click Sign in with Office 365 button', () => {
  cy.visit('https://new-bananatesting.onbananacoding.com/');

  // Spy window.open เพื่อดูว่า popup ถูกเปิด
  cy.window().then(win => {
    cy.spy(win, 'open').as('windowOpen');
  });

  cy.contains('Sign in with office 365', { matchCase: false }).click();

  cy.get('@windowOpen').should('have.been.called');
});

  


});
