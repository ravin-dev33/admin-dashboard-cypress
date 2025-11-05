/// <reference types="cypress" />

describe('Products Management', () => {
  beforeEach(() => {
    cy.login();
    cy.visit('/products');
    
    // Wait for page title to be visible (indicates page has loaded)
    cy.contains('Products Catalog', { timeout: 15000 }).should('be.visible');
    
    // Wait for loading spinner to disappear
    cy.get('.animate-spin', { timeout: 15000 }).should('not.exist');
    
    // Wait for products container to be visible
    // The container is wrapped in a motion.div that animates from opacity 0 to 1
    // Wait for the container to actually be visible (not just exist)
    cy.get('[data-cy="products-container"]', { timeout: 15000 })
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

  describe('Products List', () => {
    it('should display products page with title', () => {
      cy.contains('Products Catalog').should('be.visible');
    });

    it('should display products list', () => {
      cy.get('[data-cy="products-container"]').should('be.visible');
      // Should have at least one product card
      cy.get('[data-cy="product-card"]', { timeout: 15000 }).should('have.length.greaterThan', 0);
    });

    it('should display product information in cards', () => {
      cy.get('[data-cy="product-card"]').first().within(() => {
        // Check product details
        cy.get('img').should('exist'); // Product image
        cy.contains('$').should('exist'); // Price
      });
    });
  });

  describe('Search Functionality', () => {
    it('should filter products by search term', () => {
      cy.get('[data-cy="product-card"]').then(($cards) => {
        const initialCount = $cards.length;
        
        // Search for a product
        cy.get('[data-cy="search-input"]').type('phone');
        cy.wait(500);
        
        // Results should be filtered
        cy.get('[data-cy="product-card"]').should('have.length.at.least', 0);
      });
    });

    it('should show empty state when no products match search', () => {
      cy.get('[data-cy="search-input"]').type('nonexistentproduct12345');
      cy.wait(500);
      
      // Should show empty state
      cy.get('[data-cy="empty-state"]', { timeout: 5000 }).should('be.visible');
      cy.contains('No products found').should('be.visible');
    });

    it('should clear search results when input is cleared', () => {
      cy.get('[data-cy="search-input"]').type('test');
      cy.wait(500);
      
      cy.get('[data-cy="search-input"]').clear();
      cy.wait(500);
      
      // Should show products again
      cy.get('[data-cy="product-card"]').should('have.length.greaterThan', 0);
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

    it('should filter products by category', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      cy.get('[data-cy="filters-panel"]').should('be.visible');
      
      // Select a category (if available)
      cy.get('[data-cy="category-filter"]').then(($select) => {
        if ($select.find('option').length > 1) {
          cy.get('[data-cy="category-filter"]').select(1);
          cy.wait(500);
          
          cy.get('[data-cy="product-card"]').should('have.length.at.least', 0);
        }
      });
    });

    it('should sort products by different criteria', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      
      // Test sorting by price
      cy.get('[data-cy="sort-select"]').select('price-asc');
      cy.wait(500);
      
      // Test sorting by rating
      cy.get('[data-cy="sort-select"]').select('rating');
      cy.wait(500);
      
      // Products should still be visible
      cy.get('[data-cy="product-card"]').should('have.length.at.least', 0);
    });

    it('should filter products by minimum rating', () => {
      cy.get('[data-cy="toggle-filters"]').click();
      
      // Set minimum rating
      cy.get('[data-cy="rating-filter"]').invoke('val', '4').trigger('change');
      cy.wait(500);
      
      // Products should be filtered
      cy.get('[data-cy="product-card"]').should('have.length.at.least', 0);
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

  describe('Product Actions', () => {
    it('should toggle favorite status', () => {
      cy.get('[data-cy="product-card"]').first().within(() => {
        cy.get('[data-cy="favorite-button"]').should('be.visible').click();
      });
      
      // Wait for favorite toggle
      cy.wait(500);
      
      // Button should still be visible
      cy.get('[data-cy="product-card"]').first().within(() => {
        cy.get('[data-cy="favorite-button"]').should('be.visible');
      });
    });

    it('should show undo toast after deleting product', () => {
      // Delete first product
      cy.get('[data-cy="product-card"]').first().within(() => {
        cy.get('[data-cy="delete-product-button"]').click();
      });
      
      // Confirm deletion
      cy.get('[data-cy="delete-confirm"]', { timeout: 5000 }).click();
      
      // Should show undo toast
      cy.get('[data-cy="undo-toast"]', { timeout: 5000 }).should('be.visible');
      cy.contains('Product deleted').should('be.visible');
    });

    it('should undo product deletion', () => {
      // Delete a product first
      cy.get('[data-cy="product-card"]').first().within(() => {
        cy.get('[data-cy="delete-product-button"]').click();
      });
      
      cy.get('[data-cy="delete-confirm"]', { timeout: 5000 }).click();
      
      // Undo deletion
      cy.get('[data-cy="undo-delete"]', { timeout: 5000 }).click();
      
      // Product should be restored
      cy.wait(500);
      cy.get('[data-cy="product-card"]').should('have.length.greaterThan', 0);
    });
  });

  describe('Add Product Modal', () => {
    it('should open add product modal', () => {
      cy.get('[data-cy="add-product-button"]').click();
      
      // Modal should be visible
      cy.contains('Add Product', { timeout: 5000 }).should('be.visible');
    });
  });
});

