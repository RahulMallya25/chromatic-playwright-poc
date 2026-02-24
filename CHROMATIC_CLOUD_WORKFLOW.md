# Chromatic Cloud Workflow - Quick Reference

## 🎯 Overview

This project now uses **real Chromatic Cloud integration** for visual regression testing with cloud-based baseline storage.

## 🔄 How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                    CHROMATIC CLOUD WORKFLOW                  │
└─────────────────────────────────────────────────────────────┘

1. LOCAL DEVELOPMENT
   ├─ Edit React components
   ├─ Run: npm run storybook (preview changes)
   └─ Run: npm run chromatic (upload to cloud)
        ↓
2. CHROMATIC CLOUD
   ├─ Receives Storybook build
   ├─ Renders all stories in controlled browser
   ├─ Captures snapshots
   ├─ Compares with stored baselines
   └─ Returns comparison results
        ↓
3. REVIEW IN UI
   ├─ View visual diffs in Chromatic dashboard
   ├─ Approve or reject changes
   └─ Approved changes become new baselines
        ↓
4. CI/CD (GitHub Actions)
   ├─ Automatic on every push/PR
   ├─ Chromatic runs in cloud
   ├─ PR shows visual regression status
   └─ Merge only after approval
```

## 📁 Project Structure

```
chromatic-playwright-poc/
├── .storybook/                    # Storybook configuration
│   ├── main.js                    # Storybook setup
│   └── preview.js                 # Global story settings
│
├── src/
│   └── pages/
│       ├── ListProductsPage.tsx
│       ├── ListProductsPage.stories.tsx   # ← Storybook stories
│       ├── AddProductPage.tsx
│       ├── AddProductPage.stories.tsx     # ← Storybook stories
│       ├── EditProductPage.tsx
│       └── EditProductPage.stories.tsx    # ← Storybook stories
│
├── tests/
│   ├── support/
│   │   └── chromatic-helpers.js   # Cloud integration helper
│   └── step-definitions/
│       └── snapshot.steps.js      # Cucumber steps using Chromatic
│
├── .env                           # Your Chromatic token (not in git)
├── chromatic.config.json          # Chromatic configuration
└── CHROMATIC_CLOUD_SETUP.md       # Detailed setup guide
```

## 🚀 Commands

### Development
```bash
# Start Storybook locally (preview components)
npm run storybook

# Build Storybook for production
npm run build-storybook

# Upload to Chromatic Cloud and run visual tests
npm run chromatic
```

### Testing
```bash
# Run E2E tests with Chromatic integration
npm run test:e2e

# Run all tests
npm run test:ci
```

## 🔑 Key Differences from Before

### ❌ OLD (Local Screenshots)
```javascript
// Just saved PNG locally
await page.screenshot({ 
  path: 'reports/snapshots/page.png' 
});
// No comparison, no baseline, no cloud
```

### ✅ NEW (Chromatic Cloud)
```javascript
// Uploads to cloud, compares with baseline
const result = await chromatic(page, 'page-name', {
  delay: 300,
  fullPage: true,
});
// Returns: hasDifferences, diffUrl, isNewBaseline
```

## 📊 Baseline Storage

### Before (Local)
- ❌ Baselines stored in `reports/snapshots/`
- ❌ Committed to git repository
- ❌ Manual comparison required
- ❌ No team collaboration

### Now (Cloud)
- ✅ Baselines stored in Chromatic Cloud
- ✅ Never committed to git
- ✅ Automatic pixel-perfect comparison
- ✅ Team collaboration built-in
- ✅ Historical tracking
- ✅ Branch-specific baselines

## 🎨 Storybook Stories

Stories define the states of your components that Chromatic will test.

### Example: ListProductsPage.stories.tsx
```typescript
export const Empty: Story = {};

export const WithProducts: Story = {
  decorators: [
    (Story) => {
      // Pre-populate test data
      const products = [...];
      localStorage.setItem('products', JSON.stringify(products));
      return <Story />;
    },
  ],
};
```

Each story = one snapshot in Chromatic Cloud.

## 🔄 Typical Workflow

### 1. First Time Setup (One-time)
```bash
# Follow CHROMATIC_CLOUD_SETUP.md
1. Create Chromatic account
2. Create project
3. Get project token
4. Add to .env file
5. Run: npm run chromatic
```

### 2. Daily Development
```bash
# Make changes to components
vim src/pages/ListProductsPage.tsx

# Preview in Storybook
npm run storybook

# Upload to Chromatic for visual testing
npm run chromatic

# Review changes in Chromatic UI
# Approve or reject visual changes
```

### 3. Pull Request Workflow
```bash
# Push changes
git push origin feature-branch

# GitHub Actions automatically:
# 1. Builds Storybook
# 2. Uploads to Chromatic
# 3. Runs visual comparison
# 4. Updates PR status

# Review visual changes in PR
# Click "Details" on Chromatic check
# Approve changes in Chromatic UI
# Merge PR
```

## 🧪 Testing Integration

### Cucumber + Chromatic
Your BDD tests now use real Chromatic cloud integration:

```gherkin
When user compares the listing page with baseline image
```

This step:
1. Captures current page state
2. Uploads to Chromatic Cloud
3. Compares with baseline
4. Returns comparison result

### Helper Function
```javascript
// tests/support/chromatic-helpers.js
const result = await chromatic(page, snapshotName, {
  delay: 300,
  pauseAnimationAtEnd: true,
  fullPage: true,
});

// result contains:
// - snapshotId: Unique ID in Chromatic
// - hasDifferences: true/false
// - diffUrl: Link to view diff
// - isNewBaseline: true on first run
```

## 📈 Chromatic Dashboard

### What You'll See
1. **Builds**: List of all Chromatic runs
2. **Snapshots**: All captured component states
3. **Changes**: Visual diffs highlighted
4. **History**: Timeline of visual evolution
5. **Baselines**: Current approved snapshots

### Actions You Can Take
- ✅ Approve changes (updates baseline)
- ❌ Reject changes (keeps old baseline)
- 💬 Comment on specific snapshots
- 👥 Assign reviewers
- 📊 View metrics and trends

## 🔐 Security

### Environment Variables
```bash
# .env (never commit this!)
CHROMATIC_PROJECT_TOKEN=chpt_your_token_here
```

### GitHub Secrets
For CI/CD, add token to GitHub Secrets:
1. Repo Settings → Secrets → Actions
2. New secret: `CHROMATIC_PROJECT_TOKEN`
3. Value: Your token

## 🐛 Troubleshooting

### "CHROMATIC_PROJECT_TOKEN is not set"
```bash
# Create .env file
cp .env.example .env

# Add your token
echo "CHROMATIC_PROJECT_TOKEN=chpt_your_token" >> .env
```

### "Build failed to upload"
```bash
# Check internet connection
ping chromatic.com

# Verify token is correct
cat .env

# Try again
npm run chromatic
```

### Snapshots not appearing
```bash
# Ensure Storybook builds
npm run build-storybook

# Check output directory
ls -la storybook-static/

# Verify stories exist
npm run storybook
# Open http://localhost:6006
```

## 📚 Resources

- [Setup Guide](./CHROMATIC_CLOUD_SETUP.md) - Detailed setup instructions
- [Chromatic Docs](https://www.chromatic.com/docs/) - Official documentation
- [Storybook Docs](https://storybook.js.org/docs) - Storybook guide
- [Chromatic Dashboard](https://www.chromatic.com/) - Your project dashboard

## ✅ Verification

To verify everything is working:

```bash
# 1. Storybook runs locally
npm run storybook
# → Should open http://localhost:6006

# 2. Storybook builds successfully
npm run build-storybook
# → Creates storybook-static/ directory

# 3. Chromatic upload works
npm run chromatic
# → Returns build URL

# 4. E2E tests use Chromatic
npm run test:e2e
# → Logs show "[Chromatic Cloud]" messages

# 5. Check Chromatic dashboard
# → Visit https://www.chromatic.com/
# → See your project and builds
```

## 🎉 Benefits

### Before (Local Screenshots)
- Manual comparison
- No baseline management
- No team collaboration
- No historical tracking
- No CI/CD integration

### Now (Chromatic Cloud)
- ✅ Automatic pixel-perfect comparison
- ✅ Cloud-based baseline storage
- ✅ Team collaboration built-in
- ✅ Complete history tracking
- ✅ Seamless CI/CD integration
- ✅ PR visual regression checks
- ✅ Branch-specific baselines
- ✅ Professional visual testing

## 🚀 Next Steps

1. Complete setup: Follow [CHROMATIC_CLOUD_SETUP.md](./CHROMATIC_CLOUD_SETUP.md)
2. Run first build: `npm run chromatic`
3. Approve baselines in Chromatic UI
4. Make a test change and see visual diff
5. Set up GitHub Secret for CI/CD
6. Start building with confidence!
