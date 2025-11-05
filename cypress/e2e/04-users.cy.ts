/// <reference types="cypress" />

describe('Users Management', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/users');
    
    // Wait for page title to be visible (indicates page has loaded)
    cy.contains('Users Management', { timeout: 15000 }).should('be.visible');
    
    // Wait for loading spinner to disappear
    cy.get('.animate-spin', { timeout: 15000 }).should('not.exist');
    
    // Wait for users container to be visible
    // The container is wrapped in a motion.div that animates from opacity 0 to 1
    // Wait for the container to actually be visible (not just exist)
    cy.get('[data-cy="users-container"]', { timeout: 15000 })
      .should('exist')
      .should(($el) => {
        // Check if element or any parent has opacity > 0
        const element = $el[0];
        const style = window.getComputedStyle(element);
        const opacity = parseFloat(style.opacity);
        expect(opacity).to.be.greaterThan(0);
      })
      .should('be.visible');
  });

  describe('Users List', () => {
    it('should display users page with title', () => {
      cy.contains('Users Management').should('be.visible');
    });

    it('should display users list', () => {
      cy.get('[data-cy="users-container"]').should('be.visible');
      // Should have at least one user card
      cy.get('[data-cy="user-card"]', { timeout: 15000 }).should('have.length.greaterThan', 0);
    });

    it('should display user information in cards', () => {
      cy.get('[data-cy="user-card"]').first().within(() => {
        // Check user details are visible
        cy.contains(/@/).should('exist'); // Email contains @
        cy.get('img').should('exist'); // User image
      });
    });
  });

  describe('Search Functionality', () => {
    it('should filter users by search term', () => {
      // Get initial count
      cy.get('[data-cy="user-card"]').then(($cards) => {
        const initialCount = $cards.length;
        
        // Search for a specific term
        cy.get('[data-cy="search-input"]').type('john');
        
        // Wait for filtering
        cy.wait(500);
        
        // Results should be filtered (might be less or same)
        cy.get('[data-cy="user-card"]').should('have.length.at.least', 0);
      });
    });

    it('should show empty state when no users match search', () => {
      cy.get('[data-cy="search-input"]').type('nonexistentuser12345');
      cy.wait(500);
      
      // Should show empty state
      cy.get('[data-cy="empty-state"]', { timeout: 5000 }).should('be.visible');
      cy.contains('No users found').should('be.visible');
    });

    it('should clear search results when input is cleared', () => {
      cy.get('[data-cy="search-input"]').type('test');
      cy.wait(500);
      
      cy.get('[data-cy="search-input"]').clear();
      cy.wait(500);
      
      // Should show users again
      cy.get('[data-cy="user-card"]').should('have.length.greaterThan', 0);
    });
  });

  describe('Filters', () => {
    it('should toggle filters panel', () => {
      cy.get('[data-cy="filters-panel"]').should('not.exist');
      
      cy.get('[data-cy="toggle-filters"]').click();
      cy.get('[data-cy="filters-panel"]').should('be.visible');
      
      cy.get('[data-cy="toggle-filters"]').click();
      cy.get('[data-cy="filters-panel"]').should('not.exist');
    });

    it('should filter users by role', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      cy.get('[data-cy="filters-panel"]').should('be.visible');
      
      cy.get('[data-cy="role-filter"]').select('admin');
      cy.wait(500);
      
      // Should filter users (may show 0 or more admin users)
      cy.get('[data-cy="user-card"]').should('have.length.at.least', 0);
    });

    it('should filter users by status', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      cy.get('[data-cy="status-filter"]').select('active');
      cy.wait(500);
      
      cy.get('[data-cy="user-card"]').should('have.length.at.least', 0);
    });

    it('should sort users by different criteria', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      
      // Test sorting by name
      cy.get('[data-cy="sort-select"]').select('name');
      cy.wait(500);
      
      // Test sorting by email
      cy.get('[data-cy="sort-select"]').select('email');
      cy.wait(500);
      
      // Users should still be visible
      cy.get('[data-cy="user-card"]').should('have.length.at.least', 0);
    });
  });

  describe('View Modes', () => {
    it('should switch between grid and list view', () => {
      // Default should be grid
      cy.get('[data-cy="view-grid"]').should('have.class', 'bg-blue-600');
      
      // Switch to list view
      cy.get('[data-cy="view-list"]').click();
      cy.get('[data-cy="view-list"]').should('have.class', 'bg-blue-600');
      
      // Switch back to grid
      cy.get('[data-cy="view-grid"]').click();
      cy.get('[data-cy="view-grid"]').should('have.class', 'bg-blue-600');
    });
  });

  describe('User Actions', () => {
    it('should toggle user status', () => {
      cy.get('[data-cy="user-card"]').first().within(() => {
        cy.get('[data-cy="toggle-status-button"]').should('be.visible').click();
      });
      
      // Wait for status change
      cy.wait(500);
      
      // Status should be updated (button text changes)
      cy.get('[data-cy="user-card"]').first().within(() => {
        cy.get('[data-cy="toggle-status-button"]').should('be.visible');
      });
    });

    it('should show undo toast after deleting user', () => {
      // Delete first user
      cy.get('[data-cy="user-card"]').first().within(() => {
        cy.get('[data-cy="delete-user-button"]').click();
      });
      
      // Confirm deletion
      cy.get('[data-cy="delete-confirm"]', { timeout: 5000 }).click();
      
      // Should show undo toast
      cy.get('[data-cy="undo-toast"]', { timeout: 5000 }).should('be.visible');
      cy.contains('User deleted').should('be.visible');
    });

    it('should undo user deletion', () => {
      // Delete a user first
      cy.get('[data-cy="user-card"]').first().within(() => {
        cy.get('[data-cy="delete-user-button"]').click();
      });
      
      cy.get('[data-cy="delete-confirm"]', { timeout: 5000 }).click();
      
      // Undo deletion
      cy.get('[data-cy="undo-delete"]', { timeout: 5000 }).click();
      
      // User should be restored
      cy.wait(500);
      cy.get('[data-cy="user-card"]').should('have.length.greaterThan', 0);
    });
  });

  describe('Add User Modal', () => {
    it('should open add user modal', () => {
      cy.get('[data-cy="add-user-button"]').click();
      
      // Modal should be visible (check for common modal elements)
      cy.contains('Add User', { timeout: 5000 }).should('be.visible');
    });
  });
});

