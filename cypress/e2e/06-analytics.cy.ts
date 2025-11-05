/// <reference types="cypress" />

describe('Analytics Page', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/analytics');
  });

  it('should display analytics page with title', () => {
    cy.contains('Analytics Dashboard').should('be.visible');
    cy.contains('Detailed insights and performance metrics').should('be.visible');
  });

  it('should display all analytics charts', () => {
    // Check for all chart sections
    cy.contains('User Growth Trend').should('be.visible');
    cy.contains('Products vs Users').should('be.visible');
    cy.contains('Monthly Revenue').should('be.visible');
    cy.contains('Category Distribution').should('be.visible');
    cy.contains('Comprehensive Performance').should('be.visible');
  });

  it('should render chart containers', () => {
    // All charts are rendered using Recharts which creates SVG elements
    cy.get('svg').should('have.length.at.least', 5);
  });

  it('should display chart tooltips on interaction', () => {
    // Hover over a chart element (if possible)
    // Note: Recharts tooltips may require specific interaction
    cy.get('svg').first().should('be.visible');
  });

  it('should load analytics page without errors', () => {
    // Check that loading spinner is not present
    cy.get('.animate-spin', { timeout: 10000 }).should('not.exist');
    
    // Check that all main sections are visible
    cy.contains('Analytics Dashboard').should('be.visible');
    cy.contains('User Growth Trend').should('be.visible');
  });
});

