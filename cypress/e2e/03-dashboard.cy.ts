/// <reference types="cypress" />

describe('Dashboard', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/dashboard');
  });

  it('should display dashboard page with title', () => {
    cy.contains('Dashboard Overview').should('be.visible');
    cy.contains('Monitor your business metrics and performance').should('be.visible');
  });

  it('should display all stat cards', () => {
    // Check for all stat cards
    cy.get('[data-cy="stat-card-total-users"]').should('be.visible');
    cy.get('[data-cy="stat-card-total-products"]').should('be.visible');
    cy.get('[data-cy="stat-card-revenue"]').should('be.visible');
    cy.get('[data-cy="stat-card-growth"]').should('be.visible');
  });

  it('should display stat card values', () => {
    // Wait for stats to load (they fetch from API)
    cy.get('[data-cy="stat-card-total-users"]', { timeout: 15000 }).within(() => {
      cy.contains('Total Users').should('be.visible');
      // Value should be a number (greater than or equal to 0)
      cy.get('p').contains(/^\d+$/).should('exist');
    });
  });

  it('should display sales trend chart', () => {
    cy.contains('Sales Trend').should('be.visible');
    // Check if chart container exists (Recharts renders SVG)
    cy.get('svg').should('exist');
  });

  it('should display revenue overview chart', () => {
    cy.contains('Revenue Overview').should('be.visible');
    // Check if chart container exists
    cy.get('svg').should('exist');
  });

  it('should load dashboard data without errors', () => {
    // Check that loading spinner is not present
    cy.get('.animate-spin', { timeout: 15000 }).should('not.exist');
    
    // Check that content is visible
    cy.contains('Dashboard Overview').should('be.visible');
  });
});

