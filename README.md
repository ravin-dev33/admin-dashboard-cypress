# Admin Dashboard with Cypress Tests

A modern admin dashboard built with React, TypeScript, and Vite, with comprehensive Cypress end-to-end testing.

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/admin-dashboard-cypress/`

## 🧪 Cypress Testing

This project uses Cypress for end-to-end testing. All tests follow Cypress best practices.

### Setup

Cypress is already installed. No additional setup needed!

### Running Tests

#### Option 1: Interactive Mode (Recommended for Development)
```bash
npm run cypress
```
This opens the Cypress Test Runner where you can:
- See tests run in real-time
- Debug tests interactively
- View test results visually

#### Option 2: Headless Mode (CI/CD)
```bash
npm run cypress:headless
```
Runs all tests in the terminal without opening the browser.

#### Run Specific Test File
```bash
npx cypress run --spec "cypress/e2e/01-authentication.cy.ts"
```

### Test Credentials

All tests use these demo credentials:
- **Email**: `test@example.com`
- **Password**: `password123`

### Test Structure

```
cypress/
├── e2e/                    # Test files
│   ├── 01-authentication.cy.ts
│   ├── 02-navigation.cy.ts
│   ├── 03-dashboard.cy.ts
│   ├── 04-users.cy.ts
│   ├── 05-products.cy.ts
│   └── 06-analytics.cy.ts
├── fixtures/                # Test data
│   └── test-data.json
└── support/                 # Custom commands & config
    ├── commands.ts          # Custom Cypress commands
    ├── e2e.ts              # Global test setup
    └── index.d.ts          # TypeScript definitions
```

### Test Coverage

#### ✅ Authentication (8 tests)
- Login page display
- Form validation
- Invalid credentials handling
- Successful login
- Login state persistence
- Protected routes
- Logout functionality

#### ✅ Navigation (5 tests)
- All navigation links
- Active state highlighting
- Route navigation

#### ✅ Dashboard (5 tests)
- Page display
- Stat cards rendering
- Charts rendering
- Data loading

#### ✅ Users Management (12+ tests)
- Users list display
- Search functionality
- Filtering (role, status, sort)
- View modes (grid/list)
- User CRUD operations
- Undo delete functionality

#### ✅ Products Management (12+ tests)
- Products list display
- Search functionality
- Filtering (category, rating, sort)
- View modes (grid/list)
- Product CRUD operations
- Favorite toggle
- Undo delete functionality

#### ✅ Analytics (4 tests)
- Page display
- Charts rendering

### Custom Cypress Commands

This project includes custom commands to make tests easier to write:

#### `cy.login(email?, password?)`
Logs in with provided credentials or uses default test credentials.

```typescript
cy.login();                                    // Uses default credentials
cy.login('user@example.com', 'password');      // Custom credentials
```

#### `cy.logout()`
Logs out the current user.

```typescript
cy.logout();
```

#### `cy.clearAuth()`
Clears authentication state (useful for test isolation).

```typescript
cy.clearAuth();
```

### Writing Tests

#### Example Test
```typescript
describe('My Feature', () => {
  beforeEach(() => {
    cy.login();  // Login before each test
    cy.visit('/my-page');
  });

  it('should do something', () => {
    cy.get('[data-cy="my-button"]').click();
    cy.contains('Success').should('be.visible');
  });
});
```

#### Best Practices Used
- ✅ **Test Isolation**: Each test clears auth state before running
- ✅ **Data Attributes**: Uses `data-cy` attributes for reliable element selection
- ✅ **No Arbitrary Waits**: Uses Cypress's built-in waiting mechanisms
- ✅ **Custom Commands**: Reusable login/logout commands
- ✅ **TypeScript**: Full type safety for tests

### Configuration

Cypress configuration is in `cypress.config.ts`:
- Base URL: `http://localhost:5173/admin-dashboard-cypress/`
- Viewport: 1280x720
- Timeouts: 10-30 seconds (depending on action)
- Retries: 2 retries in CI/CD mode

## 📁 Project Structure

```
.
├── src/
│   ├── components/          # React components
│   ├── context/             # React context providers
│   ├── layouts/             # Layout components
│   ├── pages/               # Page components
│   └── utils/                # Utility functions
├── cypress/                 # Cypress tests
│   ├── e2e/                 # Test files
│   ├── fixtures/            # Test data
│   └── support/             # Test configuration
└── public/                   # Static assets
```

## 🛠️ Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
npm run typecheck        # Run TypeScript type checking
npm run cypress          # Open Cypress Test Runner
npm run cypress:headless  # Run Cypress tests in headless mode
```

## 📝 Notes

- **Development Server**: Make sure the dev server is running before executing Cypress tests
- **Base URL**: Configured in `cypress.config.ts` - matches the app's basename
- **Test Data**: Uses `data-cy` attributes for element selection (not CSS classes)
- **Animations**: Tests account for framer-motion animations with proper waits

## 🤝 Contributing

When adding new features:
1. Add `data-cy` attributes to interactive elements
2. Write corresponding Cypress tests
3. Use custom commands (`cy.login()`, `cy.logout()`) when possible
4. Ensure tests are isolated (don't depend on other tests)

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [React Router Documentation](https://reactrouter.com/)

---

**Happy Testing! 🎉**

