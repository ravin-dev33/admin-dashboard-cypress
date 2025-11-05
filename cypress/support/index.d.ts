/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable {
    /**
     * Custom command to login with provided or default credentials
     * @example cy.login()
     * @example cy.login('user@example.com', 'password')
     */
    login(email?: string, password?: string): Chainable<void>;

    /**
     * Custom command to logout
     * @example cy.logout()
     */
    logout(): Chainable<void>;

    /**
     * Custom command to clear authentication state
     * @example cy.clearAuth()
     */
    clearAuth(): Chainable<void>;

    /**
     * Custom command to wait for page to be fully loaded
     * @example cy.waitForPageLoad()
     */
    waitForPageLoad(): Chainable<void>;
  }
}

