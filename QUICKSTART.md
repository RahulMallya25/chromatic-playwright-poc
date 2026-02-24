# Quick Start Guide

Get up and running with Chromatic + Playwright + Cucumber.js visual regression testing in 5 minutes.

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check if Chrome is installed
google-chrome --version  # or chromium --version
```

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Install Playwright Browsers

```bash
npx playwright install chromium
```

## Step 3: Start the Application

```bash
npm run dev
```

Visit http://localhost:5173 - you should see the Product Management System.

## Step 4: Run BDD Tests

Open a new terminal and run:

```bash
npm run test:e2e
```

You should see:
- ✅ Browser launching
- ✅ Tests executing
- ✅ Snapshots being captured
- ✅ All scenarios passing

## Step 5: Set Up Chromatic (Optional)

To enable cloud-based visual regression:

1. **Sign up at Chromatic**
   - Go to https://www.chromatic.com/
   - Sign in with GitHub/GitLab/Bitbucket
   - Create a new project

2. **Get your project token**
   - Copy the project token from Chromatic

3. **Configure locally**
   ```bash
   cp .env.example .env
   # Edit .env and add your token
   ```

4. **Upload snapshots**
   ```bash
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```

5. **Review in Chromatic UI**
   - Click the URL in the output
   - Approve baselines
   - Done!

## What You Just Built

✅ React product management app (Add/List/Edit)  
✅ BDD test scenarios with Gherkin syntax  
✅ Playwright browser automation  
✅ Chromatic visual snapshot capture  
✅ Cloud-based baseline comparison  

## Next Steps

### Explore the App

- Add a product: http://localhost:5173/products/add
- View products: http://localhost:5173/products
- Edit a product: Click "Edit" on any product

### Explore the Tests

- Feature files: `tests/features/*.feature`
- Step definitions: `tests/step-definitions/*.steps.ts`
- Chromatic helpers: `tests/support/chromatic-helpers.ts`

### Make a Visual Change

1. Edit `src/pages/ListProductsPage.tsx`
2. Change a color or style
3. Run tests: `npm run test:e2e`
4. Upload to Chromatic: `npx chromatic --playwright -t=<TOKEN>`
5. Review the diff in Chromatic UI

### Run Specific Tests

```bash
# Run specific feature
npx cucumber-js tests/features/product-listing.feature

# Run with tags (add @smoke to scenarios first)
npx cucumber-js --tags "@smoke"
```

## Troubleshooting

### Port 5173 already in use
```bash
# Kill the process
lsof -ti:5173 | xargs kill
```

### Browser not found
```bash
npx playwright install chromium
```

### Tests fail with "Page not initialized"
- Make sure dev server is running (`npm run dev`)
- Check if http://localhost:5173 is accessible

### Chromatic upload fails
- Check your token in `.env`
- Verify internet connection
- Ensure git is initialized: `git init && git add . && git commit -m "init"`

## Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production

# Testing
npm run test:e2e         # Run BDD tests
npm run chromatic        # Upload to Chromatic

# CI
npm run test:ci          # Run all tests
```

## Learn More

- [Full README](README.md)
- [Baseline Management Guide](docs/BASELINE_MANAGEMENT.md)
- [BDD Examples](docs/BDD_EXAMPLES.md)
- [Chromatic Docs](https://www.chromatic.com/docs/playwright/)

## Need Help?

- Check the [README](README.md) for detailed documentation
- Review [BDD Examples](docs/BDD_EXAMPLES.md) for test patterns
- Visit [Chromatic Documentation](https://www.chromatic.com/docs/)

---

**You're all set!** 🎉

Start writing visual regression tests with confidence.
