# Chromatic + Playwright + Cucumber.js Visual Regression Testing POC

A proof-of-concept demonstrating **cloud-based visual regression testing** using Chromatic with Storybook, integrated with Playwright E2E tests written in BDD style using Cucumber.js.

## 🎯 Overview

This project showcases:
- **React Product Management App** - Simple CRUD application built with Vite, React, and TypeScript
- **Storybook Component Library** - Interactive component documentation and testing
- **Chromatic Cloud Integration** - Cloud-based baseline storage and visual comparison
- **BDD Test Framework** - Cucumber.js with Gherkin syntax for readable test scenarios
- **Browser Automation** - Playwright for E2E testing with Chrome browser
- **CI/CD Pipeline** - GitHub Actions with automated visual regression checks

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    VISUAL TESTING ARCHITECTURE                   │
└─────────────────────────────────────────────────────────────────┘

Development Flow:
  React Components → Storybook Stories → Chromatic CLI
                                              ↓
                                    Upload to Cloud
                                              ↓
                                    Chromatic Cloud
                                    ├─ Render stories
                                    ├─ Capture snapshots
                                    ├─ Compare with baselines
                                    └─ Generate visual diffs
                                              ↓
                                    Chromatic Dashboard
                                    ├─ Review changes
                                    ├─ Approve/reject
                                    └─ Update baselines

E2E Testing Flow:
  Cucumber.js (BDD) → Playwright (Browser) → Chromatic SDK
                                                    ↓
                                          Upload to Cloud
                                                    ↓
                                          Baseline Comparison
                                                    ↓
                                          Visual Diff Report
```

## ✨ Key Features

### Cloud-Based Baseline Storage
- ✅ Baselines stored securely in Chromatic Cloud (not in git)
- ✅ Automatic baseline management
- ✅ Branch-specific baselines
- ✅ Historical snapshot tracking

### Visual Regression Testing
- ✅ Pixel-perfect comparison
- ✅ Automatic diff highlighting
- ✅ Side-by-side comparison UI
- ✅ Threshold configuration

### Team Collaboration
- ✅ Review visual changes in PR
- ✅ Assign reviewers
- ✅ Comment on snapshots
- ✅ Approval workflow

### CI/CD Integration
- ✅ GitHub Actions workflow
- ✅ Automatic PR checks
- ✅ Build status reporting
- ✅ Merge protection

## 📋 Prerequisites

- **Node.js** 18+ 
- **Chrome browser** (required by Chromatic)
- **Git** (for version control)
- **Chromatic account** - Sign up at [chromatic.com](https://www.chromatic.com/)
- **GitHub account** (for CI/CD integration)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/RahulMallya25/chromatic-playwright-poc.git
cd chromatic-playwright-poc
npm install
```

### 2. Set Up Chromatic Cloud

**Follow the detailed guide:** [CHROMATIC_CLOUD_SETUP.md](./CHROMATIC_CLOUD_SETUP.md)

Quick steps:
```bash
# 1. Create account at https://www.chromatic.com/
# 2. Create a project
# 3. Get your project token
# 4. Configure locally
cp .env.example .env
# Edit .env and add: CHROMATIC_PROJECT_TOKEN=your_token_here
```

### 3. Run Storybook Locally

```bash
npm run storybook
```
Opens http://localhost:6006 - preview your component stories

### 4. Upload to Chromatic Cloud

```bash
npm run chromatic
```

This will:
- Build Storybook
- Upload to Chromatic Cloud
- Capture snapshots
- Create baselines (first run)
- Return build URL

### 5. Run E2E Tests

```bash
npm run test:e2e
```

## 📦 Installation (Detailed)

1. **Clone the repository**
   ```bash
   git clone https://github.com/RahulMallya25/chromatic-playwright-poc.git
   cd chromatic-playwright-poc
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install chromium
   ```

4. **Configure Chromatic**
   - Sign up at [chromatic.com](https://www.chromatic.com/)
   - Create a new project
   - Get your project token
   - Create `.env` file:
     ```bash
     cp .env.example .env
     ```
   - Add your token to `.env`:
     ```env
     CHROMATIC_PROJECT_TOKEN=chpt_your_token_here
     ```

5. **Verify Setup**
   ```bash
   # Test Storybook
   npm run storybook
   
   # Test Chromatic upload
   npm run chromatic
   
   # Test E2E
   npm run test:e2e
   ```
   - Create a new project
   - Copy your project token
   - Create `.env` file:
     ```bash
     cp .env.example .env
     ```
   - Add your token to `.env`:
     ```
     CHROMATIC_PROJECT_TOKEN=your-token-here
     ```

## Running the Application

### Development Server
```bash
npm run dev
```
Visit http://localhost:5173 to see the Product Management app.

### Build for Production
```bash
npm run build
```

## Running Tests

### Run BDD E2E Tests (Cucumber.js)
```bash
npm run test:e2e
```

This will:
1. Start the dev server automatically
2. Launch Chrome browser
3. Execute Gherkin scenarios
4. Capture visual snapshots

### Upload Snapshots to Chromatic
```bash
npx chromatic --playwright -t=<YOUR_TOKEN>
```

Or use the npm script:
```bash
npm run chromatic
```

### Run All Tests in CI Mode
```bash
npm run test:ci
```

## Project Structure

```
.
├── src/
│   ├── context/
│   │   └── ProductContext.tsx      # Product state management
│   ├── pages/
│   │   ├── AddProductPage.tsx      # Add product form
│   │   ├── ListProductsPage.tsx    # Product listing table
│   │   └── EditProductPage.tsx     # Edit product form
│   ├── types/
│   │   └── Product.ts              # Product interface & validation
│   ├── App.tsx                     # Main app with routing
│   └── main.tsx                    # App entry point
├── tests/
│   ├── features/                   # Gherkin feature files
│   │   ├── product-listing.feature
│   │   ├── product-creation.feature
│   │   └── product-editing.feature
│   ├── step-definitions/           # Cucumber step implementations
│   │   ├── navigation.steps.ts
│   │   ├── snapshot.steps.ts
│   │   ├── assertions.steps.ts
│   │   └── test-data.steps.ts
│   └── support/
│       ├── world.ts                # Cucumber World context
│       ├── hooks.ts                # Setup/teardown hooks
│       └── chromatic-helpers.ts    # Chromatic snapshot utilities
├── playwright.config.ts            # Playwright configuration
├── cucumber.js                     # Cucumber configuration
└── vite.config.ts                  # Vite configuration
```

## BDD Test Scenarios

### Example: Product Listing Visual Regression

```gherkin
Feature: Product Listing Visual Regression

  Scenario: Verify product listing page visual consistency
    Given user is on the product listing page
    When user compares the listing page with baseline image
    Then user should see no visual differences
```

### Available Step Definitions

**Navigation:**
- `Given user is on the product listing page`
- `Given user is on the add product page`
- `Given user is on the edit product page for that product`

**Snapshot Capture:**
- `When user compares the listing page with baseline image`
- `When user compares the add product page with baseline image`
- `When user compares the edit product page with baseline image`

**Assertions:**
- `Then user should see no visual differences`
- `Then user should see visual differences highlighted`
- `Then the snapshot should be captured successfully`

**Test Data:**
- `Given user has created {int} products`
- `Given user has created a product`
- `When user fills in product details`
- `When user submits the product form`

## Chromatic Workflow

### 1. First Run - Create Baselines
```bash
npm run test:e2e
npx chromatic --playwright -t=<YOUR_TOKEN>
```

- Snapshots are captured during test execution
- Uploaded to Chromatic cloud
- First run creates new baselines
- Review and approve in Chromatic UI

### 2. Subsequent Runs - Detect Changes
```bash
npm run test:e2e
npx chromatic --playwright -t=<YOUR_TOKEN>
```

- New snapshots compared against approved baselines
- Visual differences highlighted in Chromatic UI
- Three views available: baseline, actual, difference overlay

### 3. Review Changes in Chromatic UI
- Visit the URL provided in CLI output
- Review side-by-side comparisons
- Approve intentional changes (updates baseline)
- Reject unintended changes (keeps current baseline)

## Baseline Management

### Viewing Baselines
- All baselines stored in Chromatic cloud (not in repo)
- Access via Chromatic web UI
- Linked to git commits for traceability

### Updating Baselines
1. Make intentional UI changes
2. Run tests (will show differences)
3. Review in Chromatic UI
4. Approve changes
5. Approved snapshots become new baselines

### Branch Support
- Each git branch can have its own baselines
- Merge baselines when merging code
- Prevents false positives from feature branches

## CI/CD Integration

### GitHub Actions

The project includes a GitHub Actions workflow (`.github/workflows/visual-regression.yml`) that:
1. Installs dependencies
2. Installs Playwright browsers
3. Runs E2E tests
4. Uploads snapshots to Chromatic
5. Reports results

### Setup CI
1. Add `CHROMATIC_PROJECT_TOKEN` to GitHub Secrets
2. Push code to trigger workflow
3. Review results in Actions tab and Chromatic UI

## Troubleshooting

### Browser Not Found
```bash
npx playwright install chromium
```

### Chromatic Upload Fails
- Check your project token in `.env`
- Verify internet connection
- Check Chromatic service status

### Git Errors
Chromatic requires git for baseline tracking:
```bash
git init
git add .
git commit -m "Initial commit"
```

### Dev Server Won't Start
- Check if port 5173 is available
- Kill any existing processes: `lsof -ti:5173 | xargs kill`

## Key Features

✅ Cloud-based baseline storage (no local snapshots)  
✅ Full-page archives (DOM + CSS + assets)  
✅ Pixel-by-pixel diffing  
✅ BDD-style readable test scenarios  
✅ Automatic baseline creation on first run  
✅ PR-based visual approval workflow  
✅ CI/CD ready with GitHub Actions  
✅ Chrome browser support (Chromatic requirement)  

## Technology Stack

- **Frontend:** React 19, TypeScript, Vite
- **Routing:** React Router 7
- **Testing:** Playwright 1.58, Cucumber.js 12
- **Visual Testing:** Chromatic, @chromatic-com/playwright
- **CI/CD:** GitHub Actions

## Learn More

- [Chromatic Documentation](https://www.chromatic.com/docs/playwright/)
- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

## License

ISC
