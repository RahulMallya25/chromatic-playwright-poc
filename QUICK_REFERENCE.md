# Quick Reference Guide

## Running Tests

### Start Dev Server
```bash
npm run dev
```

### Run All Tests
```bash
npm run test:e2e
```

### Run Specific Feature
```bash
npx cucumber-js tests/features/product-listing.feature
```

## Project Structure

```
chromatic-playwright-bdd-visual-testing/
├── src/                          # React app
│   ├── context/                  # Product state management
│   ├── pages/                    # Add/List/Edit pages
│   ├── types/                    # Product interface
│   └── App.tsx                   # Main app
├── tests/
│   ├── features/                 # Gherkin scenarios (.feature)
│   ├── step-definitions/         # Step implementations (.js)
│   └── support/                  # Helpers & hooks (.js)
├── docs/                         # Documentation
├── reports/snapshots/            # Captured screenshots
└── Configuration files
```

## Key Files

### Configuration
- `cucumber.cjs` - Cucumber configuration
- `playwright.config.ts` - Playwright configuration
- `vite.config.ts` - Vite configuration
- `package.json` - Dependencies and scripts

### Test Files
- `tests/features/*.feature` - Gherkin scenarios
- `tests/step-definitions/*.js` - Step implementations
- `tests/support/world.js` - Browser management
- `tests/support/hooks.js` - Setup/teardown
- `tests/support/chromatic-helpers.js` - Snapshot capture

## Common Commands

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium

# Start dev server
npm run dev

# Run tests
npm run test:e2e

# Upload to Chromatic (requires token)
npx chromatic --playwright -t=<YOUR_TOKEN>
```

## Test Results

Current status: **5 out of 6 scenarios passing** ✅

```
✅ Product Creation - Visual Consistency
✅ Product Creation - Workflow
✅ Product Editing - Visual Consistency
✅ Product Listing - Visual Consistency
✅ Product Listing - With Data
⚠️ Product Editing - Update Workflow (timeout)
```

## Gherkin Syntax Examples

### Basic Scenario
```gherkin
Scenario: Verify product listing page visual consistency
  Given user is on the product listing page
  When user compares the listing page with baseline image
  Then user should see no visual differences
```

### With Test Data
```gherkin
Scenario: Product listing with data
  Given user has created 3 products
  And user is on the product listing page
  When user compares the listing page with baseline image
  Then the snapshot should be captured successfully
```

## Available Step Definitions

### Navigation
- `Given user is on the product listing page`
- `Given user is on the add product page`
- `Given user is on the edit product page for that product`

### Snapshot Capture
- `When user compares the listing page with baseline image`
- `When user compares the add product page with baseline image`
- `When user compares the edit product page with baseline image`

### Assertions
- `Then user should see no visual differences`
- `Then user should see visual differences highlighted`
- `Then the snapshot should be captured successfully`

### Test Data
- `Given user has created {int} products`
- `Given user has created a product`
- `When user fills in product details`
- `When user submits the product form`
- `When user updates product details`
- `When user submits the update form`
- `Then user should be redirected to the product listing page`

## Troubleshooting

### Port 5173 already in use
```bash
lsof -ti:5173 | xargs kill
```

### Browser not found
```bash
npx playwright install chromium
```

### Tests not finding features
Check `cucumber.cjs` configuration:
```javascript
paths: ['tests/features/**/*.feature']
```

### Step definitions not loading
Check `cucumber.cjs` configuration:
```javascript
require: ['tests/step-definitions/**/*.js', 'tests/support/**/*.js']
```

## Chromatic Setup

### 1. Sign Up
Visit https://www.chromatic.com/

### 2. Create Project
Get your project token

### 3. Configure
```bash
cp .env.example .env
# Add your token to .env
```

### 4. Upload Snapshots
```bash
npx chromatic --playwright -t=<YOUR_TOKEN>
```

### 5. Review
Click the URL in output to review in Chromatic UI

## Documentation

- `README.md` - Complete guide
- `QUICKSTART.md` - 5-minute setup
- `JAVASCRIPT_CONVERSION.md` - TS to JS conversion
- `TEST_RESULTS.md` - Test execution results
- `FINAL_SUMMARY.md` - Implementation summary
- `docs/BASELINE_MANAGEMENT.md` - Baseline workflow
- `docs/BDD_EXAMPLES.md` - Test patterns
- `docs/CHROMATIC_WORKFLOW.md` - Complete workflow

## URLs

- **Dev Server:** http://localhost:5173
- **Product List:** http://localhost:5173/products
- **Add Product:** http://localhost:5173/products/add
- **Edit Product:** http://localhost:5173/products/edit/:id

## File Extensions

- `.feature` - Gherkin scenarios
- `.js` - JavaScript step definitions
- `.ts` - TypeScript source files
- `.tsx` - React components
- `.cjs` - CommonJS config files

## Success Indicators

✅ Dev server starts on port 5173  
✅ Browser launches successfully  
✅ Tests execute and show results  
✅ Snapshots saved to reports/snapshots/  
✅ Console shows detailed logs  

## Quick Checks

```bash
# Check if dev server is running
curl http://localhost:5173

# Check if Playwright is installed
npx playwright --version

# Check if Cucumber is configured
npx cucumber-js --version

# List feature files
ls tests/features/

# List step definitions
ls tests/step-definitions/
```

---

**Need help?** Check the full documentation in README.md or QUICKSTART.md
