# Chromatic Workflow Guide

This guide explains the complete workflow for using Chromatic with Playwright and Cucumber.js.

## Overview

Chromatic provides cloud-based visual regression testing by:
1. Capturing full-page archives during your tests
2. Storing baselines in the cloud
3. Performing pixel-by-pixel comparisons
4. Providing a web UI for reviewing changes

## The Complete Workflow

### Phase 1: Initial Setup (One-time)

#### 1. Sign Up for Chromatic

```bash
# Visit https://www.chromatic.com/
# Sign in with GitHub, GitLab, or Bitbucket
```

#### 2. Create a Project

- Click "Create Project"
- Select your repository (or create unlinked project)
- Copy your project token

#### 3. Configure Locally

```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your token
CHROMATIC_PROJECT_TOKEN=chpt_your_token_here
```

### Phase 2: First Test Run

#### 1. Run Your BDD Tests

```bash
# Start dev server (if not already running)
npm run dev

# In another terminal, run tests
npm run test:e2e
```

**What happens:**
- Cucumber.js executes Gherkin scenarios
- Playwright launches Chrome browser
- Tests navigate through your app
- Chromatic captures snapshots at specified steps
- Snapshots stored locally (temporarily)

**Output:**
```
[Chromatic] Capturing snapshot: product-listing-page
[Chromatic] Snapshot captured successfully: product-listing-page
```

#### 2. Upload Snapshots to Chromatic

```bash
npx chromatic --playwright -t=<YOUR_TOKEN>
```

Or use the npm script:
```bash
npm run chromatic
```

**What happens:**
- Chromatic CLI finds all captured snapshots
- Uploads them to Chromatic cloud
- Triggers snapshot processing
- Generates comparison report

**Output:**
```
✔ Started build 1
  → Continue setup at https://www.chromatic.com/setup?appId=...
✔ Build 1 auto-accepted
  → Tested 3 snapshots in 45 seconds
```

#### 3. Review in Chromatic UI

Click the URL from the output. You'll see:

- **Build Overview** - Summary of all snapshots
- **Snapshot List** - Each captured snapshot
- **Status** - All marked as "New" (first run)

#### 4. Approve Baselines

For each snapshot:
1. Review the image carefully
2. Check for any issues
3. Click "Accept" to approve
4. This becomes your baseline

**Result:** All snapshots now have approved baselines stored in Chromatic cloud.

### Phase 3: Detecting Changes

#### 1. Make a UI Change

Edit any component, for example:

```typescript
// src/pages/ListProductsPage.tsx
<tr style={{ backgroundColor: '#f8f8f8' }}> // Changed from #f0f0f0
```

#### 2. Run Tests Again

```bash
npm run test:e2e
npx chromatic --playwright -t=<YOUR_TOKEN>
```

**What happens:**
- New snapshots captured
- Uploaded to Chromatic
- Compared against approved baselines
- Differences detected

**Output:**
```
✔ Started build 2
⚠ Build 2 has changes
  → Review changes at https://www.chromatic.com/build?appId=...
  → 1 snapshot changed
  → 2 snapshots unchanged
```

#### 3. Review Changes in Chromatic UI

Click the review URL. For changed snapshots, you'll see:

**Three Views:**
1. **Baseline** - Original approved snapshot
2. **Actual** - New snapshot from current run
3. **Diff** - Highlighted differences

**Comparison Tools:**
- Side-by-side view
- Overlay view
- Spotlight mode (zoom on changes)
- Strobe diff (toggle between baseline/actual)

#### 4. Make a Decision

**Option A: Accept Change (Intentional)**
- Click "Accept"
- This snapshot becomes the new baseline
- Future tests compare against this new baseline

**Option B: Reject Change (Bug)**
- Click "Reject"
- Current baseline remains
- Fix the bug in your code
- Re-run tests
- Verify snapshot now matches baseline

### Phase 4: Continuous Testing

#### Daily Workflow

```bash
# 1. Make code changes
# 2. Run tests
npm run test:e2e

# 3. Upload to Chromatic
npx chromatic --playwright -t=<YOUR_TOKEN>

# 4. Review in Chromatic UI
# 5. Accept or reject changes
```

#### CI/CD Workflow

The GitHub Actions workflow automatically:
1. Runs on every push/PR
2. Executes tests
3. Uploads to Chromatic
4. Reports status

**In your PR:**
- ✅ "UI Tests passed" - No changes detected
- ⚠️ "UI Tests need review" - Changes detected
- ❌ "UI Tests failed" - Test execution failed

## Understanding Chromatic Concepts

### Snapshots vs Baselines

**Snapshot:**
- Captured during test execution
- Full-page archive (DOM + CSS + assets)
- Temporary until uploaded

**Baseline:**
- Approved reference snapshot
- Stored permanently in Chromatic cloud
- Used for all future comparisons

### Build Status

**New:**
- First time capturing this snapshot
- No baseline exists yet
- Needs approval to create baseline

**Unchanged:**
- Snapshot matches baseline exactly
- No visual differences detected
- Automatically passes

**Changed:**
- Visual differences detected
- Needs review and approval
- Shows diff in Chromatic UI

**Pending:**
- Snapshot uploaded but not yet processed
- Comparison in progress
- Wait for processing to complete

### Branch Baselines

Chromatic supports branch-specific baselines:

**Main Branch:**
- Has its own set of baselines
- Used as reference for PRs

**Feature Branch:**
- First run creates branch baseline
- Subsequent runs compare against branch baseline
- Prevents false positives

**On Merge:**
- Branch baseline becomes main baseline
- Seamless transition

## Advanced Workflows

### Scenario 1: Multiple Developers

**Developer A:**
1. Creates feature branch
2. Makes UI changes
3. Runs tests and uploads
4. Approves branch baseline

**Developer B:**
1. Creates different feature branch
2. Makes different UI changes
3. Runs tests and uploads
4. Approves their branch baseline

**Result:** No conflicts! Each branch has its own baseline.

### Scenario 2: Design Review

**Developer:**
1. Makes UI changes
2. Runs tests and uploads
3. Shares Chromatic URL with designer

**Designer:**
1. Reviews changes in Chromatic UI
2. Leaves comments on specific snapshots
3. Approves or requests changes

**Developer:**
1. Makes adjustments based on feedback
2. Re-runs tests
3. Designer approves final version

### Scenario 3: Rollback

**Problem:** Accidentally approved wrong baseline

**Solution:**
1. Go to Chromatic UI
2. Select the snapshot
3. Click "History" tab
4. Find the correct version
5. Click "Use as baseline"
6. Confirm rollback

## Best Practices

### 1. Consistent Test Data

❌ Bad:
```typescript
// Random data causes false positives
const name = `Product ${Math.random()}`;
```

✅ Good:
```typescript
// Consistent data for reliable comparisons
const name = 'Test Product 1';
```

### 2. Wait for Stability

❌ Bad:
```typescript
await page.goto('/products');
await takeSnapshot(page, 'products'); // Might capture loading state
```

✅ Good:
```typescript
await page.goto('/products');
await page.waitForLoadState('networkidle');
await page.waitForTimeout(500); // Wait for animations
await takeSnapshot(page, 'products');
```

### 3. Descriptive Snapshot Names

❌ Bad:
```typescript
await takeSnapshot(page, 'test1');
```

✅ Good:
```typescript
await takeSnapshot(page, 'product-listing-with-3-items');
```

### 4. Regular Baseline Reviews

- Review baselines monthly
- Archive outdated snapshots
- Update for intentional design changes
- Keep baseline history clean

### 5. Team Communication

- Document why changes were approved
- Use Chromatic comments feature
- Link to PRs or issues
- Tag relevant team members

## Troubleshooting

### Issue: "No snapshots found"

**Cause:** Tests didn't capture any snapshots

**Solution:**
```bash
# Verify tests ran successfully
npm run test:e2e

# Check for snapshot capture logs
# Should see: [Chromatic] Capturing snapshot: ...
```

### Issue: "Git not found"

**Cause:** Chromatic requires git for baseline tracking

**Solution:**
```bash
git init
git add .
git commit -m "Initial commit"
```

### Issue: "Token invalid"

**Cause:** Wrong or expired project token

**Solution:**
1. Go to Chromatic project settings
2. Regenerate token
3. Update `.env` file
4. Try again

### Issue: "Build timeout"

**Cause:** Too many snapshots or slow network

**Solution:**
```bash
# Increase timeout
npx chromatic --playwright -t=<TOKEN> --build-timeout=600000
```

### Issue: "Unexpected differences"

**Possible causes:**
- Dynamic content (timestamps, random IDs)
- Font rendering differences
- Browser version changes
- Network-loaded assets changed

**Solutions:**
- Use consistent test data
- Mock dynamic content
- Pin browser versions
- Use Chromatic's ignore regions

## Chromatic CLI Options

### Common Options

```bash
# Basic upload
npx chromatic --playwright -t=<TOKEN>

# Exit with 0 even if changes detected (useful for CI)
npx chromatic --playwright -t=<TOKEN> --exit-zero-on-changes

# Skip upload if no changes in code
npx chromatic --playwright -t=<TOKEN> --skip=no-changes

# Auto-accept changes (use with caution!)
npx chromatic --playwright -t=<TOKEN> --auto-accept-changes

# Specify branch name
npx chromatic --playwright -t=<TOKEN> --branch-name=feature/new-ui

# Generate JUnit XML report
npx chromatic --playwright -t=<TOKEN> --junit-report
```

### CI-Specific Options

```bash
# Full CI command
npx chromatic \
  --playwright \
  -t=$CHROMATIC_PROJECT_TOKEN \
  --exit-zero-on-changes \
  --junit-report \
  --ci
```

## Resources

- [Chromatic Documentation](https://www.chromatic.com/docs/)
- [Playwright Integration Guide](https://www.chromatic.com/docs/playwright/)
- [Baseline Management](https://www.chromatic.com/docs/baselines/)
- [Branching Strategy](https://www.chromatic.com/docs/branching-and-baselines/)
- [CI Configuration](https://www.chromatic.com/docs/ci/)

## Getting Help

- **Chromatic Support:** support@chromatic.com
- **Documentation:** https://www.chromatic.com/docs/
- **Community:** https://discord.gg/chromatic
- **Status Page:** https://status.chromatic.com/

---

**Happy Visual Testing!** 🎨
