/// <reference types="cypress" />

// Custom commands for authentication
Cypress.Commands.add('login', (email: string = 'test@example.com', password: string = 'password123') => {
  cy.visit('/login');
  cy.get('[data-cy="email-input"]').should('be.visible').type(email);
  cy.get('[data-cy="password-input"]').should('be.visible').type(password);
  cy.get('[data-cy="login-button"]').should('be.visible').click();
  // Wait for navigation to dashboard
  cy.url().should('include', '/dashboard');
  cy.get('[data-cy="stat-card-total-users"]', { timeout: 10000 }).should('be.visible');
});

Cypress.Commands.add('logout', () => {
  cy.get('[data-cy="logout-button"]').should('be.visible').click();
  cy.url().should('include', '/login');
});

// Custom command to clear localStorage before each test (for test isolation)
Cypress.Commands.add('clearAuth', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('auth_user');
  });
});

// Custom command to wait for page to be fully loaded
Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible');
  // Wait for any loading spinners to disappear
  cy.get('.animate-spin', { timeout: 10000 }).should('not.exist');
});

