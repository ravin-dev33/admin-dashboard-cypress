/// <reference types="cypress" />

describe('Navigation', () => {
  beforeEach(() => {
    cy.login();
  });

  it('should navigate to Dashboard page', () => {
    cy.get('[data-cy="nav-dashboard"]').click();
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard Overview').should('be.visible');
  });

  it('should navigate to Users page', () => {
    cy.get('[data-cy="nav-users"]').click();
    cy.url().should('include', '/users');
    cy.contains('Users Management').should('be.visible');
  });

  it('should navigate to Products page', () => {
    cy.get('[data-cy="nav-products"]').click();
    cy.url().should('include', '/products');
    cy.contains('Products Catalog').should('be.visible');
  });

  it('should navigate to Analytics page', () => {
    cy.get('[data-cy="nav-analytics"]').click();
    cy.url().should('include', '/analytics');
    cy.contains('Analytics Dashboard').should('be.visible');
  });

  it('should highlight active navigation item', () => {
    cy.visit('/dashboard');
    
      // Dashboard nav should be active (has gradient background)
      cy.get('[data-cy="nav-dashboard"]')
        .should('have.class', 'bg-gradient-to-r');
      
      // Navigate to users
      cy.get('[data-cy="nav-users"]').click();
      cy.url().should('include', '/users');
      
      // Users nav should be active
      cy.get('[data-cy="nav-users"]')
        .should('have.class', 'bg-gradient-to-r');
  });

  it('should maintain navigation state across page reloads', () => {
    cy.visit('/products');
    cy.contains('Products Catalog').should('be.visible');
    
    cy.reload();
    
    cy.url().should('include', '/products');
    cy.contains('Products Catalog').should('be.visible');
  });
});

