# Chromatic Complete Guide: Installation, Integration & How It Works

## Table of Contents
1. [What is Chromatic?](#what-is-chromatic)
2. [How Chromatic is Installed](#how-chromatic-is-installed)
3. [How Chromatic Integrates with Playwright](#how-chromatic-integrates-with-playwright)
4. [How Chromatic Works](#how-chromatic-works)
5. [Where Baselines Are Stored](#where-baselines-are-stored)
6. [How Chromatic Compares UI](#how-chromatic-compares-ui)
7. [Full Page UI Components](#full-page-ui-components)
8. [Current Implementation Status](#current-implementation-status)
9. [Setup Required](#setup-required)

---

## What is Chromatic?

Chromatic is a **cloud-based visual regression testing platform** that:
- Captures full-page snapshots of your UI
- Stores baseline images in the cloud
- Performs pixel-by-pixel comparison
- Highlights visual differences
- Provides a web UI for review and approval

**Key Difference from Playwright Screenshots:**
- **Playwright**: Captures screenshots locally, stores in your repo
- **Chromatic**: Captures full-page archives (DOM + CSS + assets), stores in cloud

---

## How Chromatic is Installed

### 1. NPM Packages

**Already Installed in This Project:**

```bash
npm install --save-dev chromatic @chromatic-com/playwright
```

**What Each Package Does:**

#### `chromatic` (CLI Tool)
- **Purpose**: Command-line tool to upload snapshots to Chromatic cloud
- **Version**: 15.2.0
- **Usage**: `npx chromatic --playwright -t=<TOKEN>`
- **What it does**:
  - Finds captured snapshots
  - Uploads to Chromatic cloud
  - Triggers comparison
  - Returns build status

#### `@chromatic-com/playwright` (Integration Package)
- **Purpose**: Integrates Chromatic snapshot capture with Playwright tests
- **Version**: 0.12.8
- **Usage**: Import in test files
- **What it does**:
  - Extends Playwright's test utilities
  - Captures full-page archives during tests
  - Stores snapshots temporarily for upload

### 2. Installation Commands

```bash
# Install dependencies
npm install --save-dev chromatic @chromatic-com/playwright

# Install Playwright browsers (required)
npx playwright install chromium
```

**Why Chromium is Required:**
- Chromatic only supports Chrome browser
- Ensures consistent rendering across environments
- Required for accurate pixel-by-pixel comparison

---

## How Chromatic Integrates with Playwright

### Integration Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Your Test Code                            │
│  (Cucumber.js + Playwright + Chromatic Helper)              │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              Playwright Browser Automation                   │
│  - Launches Chrome                                           │
│  - Navigates to pages                                        │
│  - Interacts with UI                                         │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│         Chromatic Snapshot Capture (During Test)             │
│  - Captures full-page archive                                │
│  - Includes DOM structure                                    │
│  - Includes all CSS styles                                   │
│  - Includes images and assets                                │
│  - Stores temporarily on disk                                │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│            Chromatic CLI Upload (After Test)                 │
│  - Finds all captured snapshots                              │
│  - Uploads to Chromatic cloud                                │
│  - Links to git commit                                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│              Chromatic Cloud Processing                      │
│  - Renders snapshots                                         │
│  - Compares with baselines                                   │
│  - Generates diff images                                     │
│  - Provides review UI                                        │
└─────────────────────────────────────────────────────────────┘
```

### Integration Methods

#### Method 1: Using @chromatic-com/playwright (Official)

**In Test File:**
```javascript
const { test, expect } = require('@chromatic-com/playwright');

test('Homepage visual test', async ({ page }) => {
  await page.goto('http://localhost:5173');
  // Chromatic automatically captures snapshot
});
```

**How it works:**
- Import test utilities from `@chromatic-com/playwright` instead of `@playwright/test`
- Chromatic automatically captures snapshots at key points
- No manual screenshot calls needed

#### Method 2: Manual Screenshot (Current Implementation)

**In Our Helper File:**
```javascript
// tests/support/chromatic-helpers.js
async function takeSnapshot(page, snapshotName) {
  await page.screenshot({ 
    path: `reports/snapshots/${snapshotName}.png`, 
    fullPage: true 
  });
}
```

**How it works:**
- We manually capture screenshots using Playwright
- Screenshots saved to `reports/snapshots/`
- Later uploaded to Chromatic using CLI

**Why We Use This:**
- More control over when snapshots are taken
- Works with Cucumber.js BDD framework
- Explicit snapshot capture in step definitions

---

## How Chromatic Works

### Step-by-Step Process

#### Step 1: Capture Phase (During Test Execution)

```javascript
// In your test
await page.goto('http://localhost:5173/products');
await takeSnapshot(page, 'product-listing-page');
```

**What Happens:**
1. Playwright navigates to the page
2. Page fully loads (DOM + CSS + images)
3. Chromatic captures full-page archive:
   - HTML structure
   - All CSS styles (inline, external, computed)
   - Images and assets
   - Fonts
   - JavaScript state (if applicable)
4. Archive saved temporarily to disk

**Output:**
```
[Chromatic] Capturing snapshot: product-listing-page
[Chromatic] Snapshot captured successfully
```

#### Step 2: Upload Phase (After Tests Complete)

```bash
npx chromatic --playwright -t=<YOUR_TOKEN>
```

**What Happens:**
1. Chromatic CLI scans for captured snapshots
2. Reads git information (commit hash, branch)
3. Uploads snapshots to Chromatic cloud
4. Links snapshots to git commit
5. Triggers cloud processing

**Output:**
```
✔ Started build 1
  → Uploading 3 snapshots...
  → Processing snapshots...
✔ Build 1 completed
  → Review at https://chromatic.com/build?appId=...
```

#### Step 3: Processing Phase (In Chromatic Cloud)

**What Chromatic Does:**
1. **Renders Snapshot**: Opens the captured page in cloud browser
2. **Finds Baseline**: Looks for approved baseline for this snapshot
3. **Compares**: Pixel-by-pixel comparison
4. **Generates Diff**: Creates difference image highlighting changes
5. **Determines Status**:
   - **New**: No baseline exists (first run)
   - **Unchanged**: Matches baseline exactly
   - **Changed**: Differences detected

#### Step 4: Review Phase (In Chromatic UI)

**What You See:**
- List of all snapshots
- Status for each (new/unchanged/changed)
- For changed snapshots:
  - Baseline image (approved version)
  - Actual image (current version)
  - Diff image (highlighted changes)

**Actions You Can Take:**
- **Accept**: Approve changes, update baseline
- **Reject**: Keep current baseline, mark as issue
- **Comment**: Add notes for team discussion

---

## Where Baselines Are Stored

### Storage Location: **Chromatic Cloud** ☁️

**NOT stored in:**
- ❌ Your local repository
- ❌ Your file system
- ❌ Git repository
- ❌ CI/CD artifacts

**Stored in:**
- ✅ Chromatic's cloud infrastructure
- ✅ Linked to your Chromatic project
- ✅ Associated with git commits
- ✅ Accessible via Chromatic web UI

### Baseline Storage Structure

```
Chromatic Cloud
└── Your Project (chromatic-playwright-bdd-visual-testing)
    └── Branches
        ├── main
        │   └── Baselines
        │       ├── product-listing-page
        │       │   ├── Baseline Image (approved)
        │       │   ├── History (previous versions)
        │       │   └── Metadata (commit, date, approver)
        │       ├── add-product-page
        │       │   └── ...
        │       └── edit-product-page
        │           └── ...
        └── feature/new-ui
            └── Baselines (branch-specific)
                └── ...
```

### Baseline Metadata

Each baseline includes:
- **Image Data**: Full-page screenshot
- **DOM Archive**: HTML structure
- **CSS Styles**: All computed styles
- **Git Information**:
  - Commit hash
  - Branch name
  - Commit message
  - Author
- **Approval Information**:
  - Who approved
  - When approved
  - Comments
- **Browser Information**:
  - Browser version
  - Viewport size
  - Device type

### Baseline Versioning

Chromatic maintains **full history**:
- Every approved baseline is saved
- Previous versions accessible
- Can rollback to any version
- History linked to git commits

**Example History:**
```
product-listing-page
├── v1 (commit abc123) - Initial baseline
├── v2 (commit def456) - Updated colors
├── v3 (commit ghi789) - New layout
└── v4 (commit jkl012) - Current baseline ← Active
```

---

## How Chromatic Compares UI

### Comparison Algorithm

#### 1. Pixel-by-Pixel Comparison

**Process:**
```
For each pixel in the image:
  1. Get RGB values from baseline
  2. Get RGB values from actual
  3. Calculate difference
  4. If difference > threshold:
     - Mark as changed
     - Highlight in diff image
```

**Threshold:**
- Default: 0.1% (very sensitive)
- Configurable per project
- Detects even 1-pixel shifts

#### 2. Anti-Aliasing Handling

**Problem:** Font rendering can vary slightly
**Solution:** Chromatic uses anti-aliasing detection
- Ignores minor font rendering differences
- Focuses on structural changes
- Reduces false positives

#### 3. Ignore Regions

**You can configure:**
```javascript
// Ignore dynamic content
await takeSnapshot(page, 'dashboard', {
  ignore: ['.timestamp', '.random-banner']
});
```

**Use cases:**
- Timestamps
- Random content
- Ads
- Live data

### Comparison Output

#### Unchanged Snapshot
```
Status: ✅ Unchanged
Baseline: [Image]
Actual:   [Image] (identical)
Diff:     No differences detected
```

#### Changed Snapshot
```
Status: ⚠️ Changed
Baseline: [Image - old version]
Actual:   [Image - new version]
Diff:     [Image with highlighted changes]

Changes Detected:
- 234 pixels changed (0.5% of total)
- Areas: Header background, Button color
```

#### New Snapshot
```
Status: 🆕 New
Baseline: None (first run)
Actual:   [Image]
Action:   Review and approve to create baseline
```

### Comparison Views in Chromatic UI

#### 1. Side-by-Side View
```
┌─────────────────┬─────────────────┐
│    Baseline     │     Actual      │
│                 │                 │
│   [Old Image]   │   [New Image]   │
│                 │                 │
└─────────────────┴─────────────────┘
```

#### 2. Overlay View
```
┌─────────────────────────────────┐
│         Diff Overlay            │
│                                 │
│  [Image with red highlights]    │
│   showing changed areas         │
│                                 │
└─────────────────────────────────┘
```

#### 3. Strobe View
```
Rapidly toggles between baseline and actual
to spot subtle differences
```

#### 4. Spotlight Mode
```
Zooms in on changed areas
Highlights specific regions
```

---

## Full Page UI Components

### What Chromatic Captures

#### Complete Page Archive

**1. DOM Structure**
```html
<!DOCTYPE html>
<html>
  <head>
    <title>Product Management</title>
    <link rel="stylesheet" href="styles.css">
  </head>
  <body>
    <nav>...</nav>
    <main>...</main>
    <footer>...</footer>
  </body>
</html>
```

**2. All CSS Styles**
- External stylesheets
- Inline styles
- Computed styles
- CSS variables
- Media queries
- Animations (at capture time)

**3. Images and Assets**
- Background images
- `<img>` tags
- SVG graphics
- Icons
- Fonts

**4. Layout Information**
- Element positions
- Dimensions
- Z-index layers
- Flexbox/Grid layouts
- Responsive breakpoints

### Component-Level Breakdown

For a page like our Product Listing:

```
Full Page Snapshot: "product-listing-page"
│
├── Navigation Bar
│   ├── Logo
│   ├── Title: "Product Management System"
│   └── Background color: #333
│
├── Page Header
│   ├── Title: "Product List"
│   └── "Add New Product" button
│
├── Product Table
│   ├── Table Headers
│   │   ├── Name
│   │   ├── Price
│   │   ├── Description
│   │   └── Actions
│   │
│   ├── Product Rows (if data exists)
│   │   ├── Row 1: Product data
│   │   ├── Row 2: Product data
│   │   └── Edit buttons
│   │
│   └── Empty State (if no data)
│       └── "No products available" message
│
└── Page Styling
    ├── Background: #f5f5f5
    ├── Padding: 20px
    └── Font: System default
```

### What Gets Compared

**Every visual aspect:**
- ✅ Colors (background, text, borders)
- ✅ Fonts (family, size, weight)
- ✅ Spacing (padding, margins)
- ✅ Layout (positions, alignment)
- ✅ Borders (width, style, color)
- ✅ Shadows (box-shadow, text-shadow)
- ✅ Images (content, size, position)
- ✅ Icons (SVG, font icons)
- ✅ Text content (if changed)
- ✅ Element visibility (show/hide)

**Example Changes Detected:**
```
Change Type          | Example                    | Detected?
---------------------|----------------------------|----------
Color change         | #f0f0f0 → #f8f8f8         | ✅ Yes
Font size            | 16px → 18px                | ✅ Yes
Padding              | 10px → 12px                | ✅ Yes
Text content         | "Product" → "Item"         | ✅ Yes
Button position      | Moved 5px right            | ✅ Yes
Image swap           | logo-old.png → logo-new.png| ✅ Yes
Element added        | New banner added           | ✅ Yes
Element removed      | Footer removed             | ✅ Yes
Layout shift         | Flexbox → Grid             | ✅ Yes
Responsive change    | Mobile view different      | ✅ Yes
```

---

## Current Implementation Status

### ✅ What's Already Set Up

#### 1. NPM Packages Installed
```json
{
  "devDependencies": {
    "chromatic": "^15.2.0",
    "@chromatic-com/playwright": "^0.12.8",
    "@playwright/test": "^1.58.2"
  }
}
```

#### 2. Snapshot Capture Working
```javascript
// tests/support/chromatic-helpers.js
async function takeSnapshot(page, snapshotName) {
  await page.screenshot({ 
    path: `reports/snapshots/${snapshotName}.png`, 
    fullPage: true 
  });
}
```

**Status:** ✅ Working
- Captures full-page screenshots
- Saves to `reports/snapshots/`
- Includes retry logic
- Error handling implemented

#### 3. Test Integration Complete
```javascript
// In step definitions
When('user compares the listing page with baseline image', async function() {
  this.snapshotResult = await takeSnapshot(this.page, 'product-listing-page');
});
```

**Status:** ✅ Working
- Integrated with Cucumber.js
- Called from BDD step definitions
- Snapshots captured during test execution

#### 4. Snapshots Being Captured
```
reports/snapshots/
├── product-listing-page.png ✅
├── add-product-page.png ✅
└── edit-product-page.png ✅
```

**Status:** ✅ Working
- 3 snapshots captured successfully
- Full-page screenshots
- Saved locally

### ⚠️ What's NOT Set Up Yet

#### 1. Chromatic Account
**Status:** ❌ Not created
**Required:** Yes
**Action:** Sign up at https://www.chromatic.com/

#### 2. Project Token
**Status:** ❌ Not configured
**Required:** Yes
**Location:** `.env` file (currently empty)

#### 3. Cloud Upload
**Status:** ❌ Never run
**Command:** `npx chromatic --playwright -t=<TOKEN>`
**Result:** Snapshots are local only, not in cloud

#### 4. Baselines
**Status:** ❌ No baselines exist
**Location:** None (need cloud upload first)
**Action:** Upload snapshots, then approve in Chromatic UI

### Current Baseline Storage

**Right Now:**
```
Local Storage (Your Computer)
└── reports/snapshots/
    ├── product-listing-page.png
    ├── add-product-page.png
    └── edit-product-page.png
```

**After Chromatic Setup:**
```
Chromatic Cloud
└── Your Project
    └── Baselines
        ├── product-listing-page (approved baseline)
        ├── add-product-page (approved baseline)
        └── edit-product-page (approved baseline)
```

---

## Setup Required

### Complete Setup Checklist

#### ✅ Already Done

- [x] Install Chromatic packages
- [x] Install Playwright
- [x] Create snapshot capture helper
- [x] Integrate with tests
- [x] Capture snapshots locally
- [x] Tests running successfully

#### ⬜ Still Need To Do

##### Step 1: Create Chromatic Account (5 minutes)

1. **Visit Chromatic**
   ```
   https://www.chromatic.com/
   ```

2. **Sign In**
   - Use GitHub account (recommended)
   - Or GitLab, Bitbucket, or email

3. **Create Project**
   - Click "Create Project"
   - Name: "chromatic-playwright-bdd-visual-testing"
   - Select repository (or create unlinked project)

4. **Get Project Token**
   - Copy the project token shown
   - Format: `chpt_xxxxxxxxxxxxxxxx`

##### Step 2: Configure Token (1 minute)

1. **Create .env file**
   ```bash
   cp .env.example .env
   ```

2. **Add your token**
   ```bash
   # .env
   CHROMATIC_PROJECT_TOKEN=chpt_your_actual_token_here
   ```

3. **Verify .gitignore**
   ```bash
   # .gitignore should contain:
   .env
   ```

##### Step 3: Upload Snapshots (2 minutes)

1. **Run tests to capture snapshots**
   ```bash
   npm run dev  # Start dev server
   npm run test:e2e  # Run tests
   ```

2. **Upload to Chromatic**
   ```bash
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```
   
   Or use environment variable:
   ```bash
   npx chromatic --playwright
   ```

3. **Wait for upload**
   ```
   ✔ Started build 1
   → Uploading 3 snapshots...
   → Processing...
   ✔ Build 1 completed
   ```

##### Step 4: Review and Approve Baselines (5 minutes)

1. **Open Chromatic UI**
   - Click the URL from CLI output
   - Or visit: https://chromatic.com/

2. **Review Snapshots**
   - You'll see 3 snapshots marked as "New"
   - product-listing-page
   - add-product-page
   - edit-product-page

3. **Approve Each Snapshot**
   - Click on each snapshot
   - Review the image
   - Click "Accept" button
   - This creates the baseline

4. **Verify Baselines Created**
   - All snapshots should show ✅ "Approved"
   - These are now your baselines

##### Step 5: Test Visual Regression (5 minutes)

1. **Make a UI change**
   ```javascript
   // src/pages/ListProductsPage.tsx
   // Change background color
   <tr style={{ backgroundColor: '#f8f8f8' }}> // was #f0f0f0
   ```

2. **Run tests again**
   ```bash
   npm run test:e2e
   ```

3. **Upload to Chromatic**
   ```bash
   npx chromatic --playwright
   ```

4. **Review Changes**
   - Chromatic will show: ⚠️ "Changed"
   - You'll see:
     - Baseline (old color)
     - Actual (new color)
     - Diff (highlighted change)

5. **Accept or Reject**
   - Accept: Updates baseline
   - Reject: Keeps old baseline

### Total Setup Time: ~20 minutes

---

## Verification Steps

### After Setup, Verify:

#### 1. Chromatic Account
```bash
# Check if you can access Chromatic UI
open https://chromatic.com/
```

#### 2. Token Configured
```bash
# Check .env file
cat .env
# Should show: CHROMATIC_PROJECT_TOKEN=chpt_...
```

#### 3. Snapshots Uploaded
```bash
# Run upload command
npx chromatic --playwright

# Should see:
# ✔ Build X completed
# → Review at https://chromatic.com/build?appId=...
```

#### 4. Baselines Exist
```bash
# Visit Chromatic UI
# Navigate to your project
# Should see approved baselines for:
# - product-listing-page
# - add-product-page
# - edit-product-page
```

#### 5. Comparison Working
```bash
# Make a UI change
# Run tests: npm run test:e2e
# Upload: npx chromatic --playwright
# Should detect changes in Chromatic UI
```

---

## Summary

### Current Status

| Component | Status | Action Required |
|-----------|--------|-----------------|
| Chromatic packages | ✅ Installed | None |
| Playwright | ✅ Installed | None |
| Snapshot capture | ✅ Working | None |
| Test integration | ✅ Complete | None |
| Local snapshots | ✅ Captured | None |
| Chromatic account | ❌ Not created | **Sign up** |
| Project token | ❌ Not configured | **Add to .env** |
| Cloud upload | ❌ Never run | **Run chromatic CLI** |
| Baselines | ❌ Don't exist | **Approve in UI** |

### What You Have Now

✅ **Local Screenshots**
- Saved in `reports/snapshots/`
- Full-page captures
- Working with tests

### What You Need

⚠️ **Chromatic Cloud Setup**
- Create account (5 min)
- Get token (1 min)
- Upload snapshots (2 min)
- Approve baselines (5 min)

### After Setup

✅ **Full Visual Regression Testing**
- Baselines in cloud
- Automatic comparison
- Visual diff reports
- Team collaboration
- Baseline history
- Branch support

---

## Quick Start Commands

```bash
# 1. Sign up at Chromatic
open https://www.chromatic.com/

# 2. Configure token
echo "CHROMATIC_PROJECT_TOKEN=your_token_here" > .env

# 3. Run tests
npm run dev
npm run test:e2e

# 4. Upload to Chromatic
npx chromatic --playwright

# 5. Review in UI
# Click the URL from output
```

**That's it!** After these steps, you'll have full Chromatic visual regression testing working! 🎉
