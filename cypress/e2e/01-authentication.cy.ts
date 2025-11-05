/// <reference types="cypress" />

describe('Authentication', () => {
  beforeEach(() => {
    cy.clearAuth();
  });

  describe('Login Page', () => {
    it('should display login page with all elements', () => {
      cy.visit('/login');
      
      // Check page title and elements
      cy.contains('Welcome Back').should('be.visible');
      cy.contains('Sign in to access your dashboard').should('be.visible');
      
      // Check form elements
      cy.get('[data-cy="email-input"]').should('be.visible');
      cy.get('[data-cy="password-input"]').should('be.visible');
      cy.get('[data-cy="login-button"]').should('be.visible');
      
      // Check demo credentials hint
      cy.contains('Demo credentials: test@example.com / password123').should('be.visible');
    });

    it('should show validation errors for empty fields', () => {
      cy.visit('/login');
      
      // Try to submit empty form
      cy.get('[data-cy="login-button"]').click();
      
      // HTML5 validation should prevent submission
      cy.get('[data-cy="email-input"]').then(($input) => {
        const input = $input[0] as HTMLInputElement;
        expect(input.validity.valid).to.be.false;
      });
    });

    it('should show error message for invalid credentials', () => {
      cy.visit('/login');
      
      cy.get('[data-cy="email-input"]').type('wrong@example.com');
      cy.get('[data-cy="password-input"]').type('wrongpassword');
      cy.get('[data-cy="login-button"]').click();
      
      // Wait for error message
      cy.contains('Invalid email or password', { timeout: 10000 }).should('be.visible');
      cy.url().should('include', '/login');
    });

    it('should successfully login with valid credentials', () => {
      cy.login('test@example.com', 'password123');
      
      // Should redirect to dashboard
      cy.url().should('include', '/dashboard');
      cy.contains('Dashboard Overview').should('be.visible');
    });

    it('should persist login state after page reload', () => {
      cy.login();
      
      // Reload page
      cy.reload();
      
      // Should still be logged in
      cy.url().should('include', '/dashboard');
      cy.contains('Dashboard Overview').should('be.visible');
    });
  });

  describe('Protected Routes', () => {
    it('should redirect to login when accessing protected route without authentication', () => {
      cy.clearAuth();
      cy.visit('/dashboard');
      
      // Should redirect to login
      cy.url().should('include', '/login');
    });

    it('should allow access to protected routes after login', () => {
      cy.login();
      
      // Should be able to access dashboard
      cy.url().should('include', '/dashboard');
      cy.contains('Dashboard Overview').should('be.visible');
    });

    it('should redirect root path to dashboard when authenticated', () => {
      cy.login();
      
      // Visit root path - should redirect to dashboard
      cy.visit('/');
      
      // Should redirect to dashboard
      cy.url().should('include', '/dashboard');
      cy.contains('Dashboard Overview').should('be.visible');
    });
  });

  describe('Logout', () => {
    it('should logout and redirect to login page', () => {
      cy.login();
      
      // Logout
      cy.logout();
      
      // Should redirect to login
      cy.url().should('include', '/login');
      cy.contains('Welcome Back').should('be.visible');
    });

    it('should clear auth state after logout', () => {
      cy.login();
      cy.logout();
      
      // Try to access protected route
      cy.visit('/dashboard');
      
      // Should redirect to login
      cy.url().should('include', '/login');
    });
  });
});

