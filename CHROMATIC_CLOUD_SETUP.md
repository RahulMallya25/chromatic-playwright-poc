# Chromatic Cloud Setup Guide

This guide walks you through setting up Chromatic Cloud for visual regression testing with baseline storage in the cloud.

## 🎯 What You'll Achieve

After completing this setup:
- ✅ Baselines stored securely in Chromatic Cloud (not in your repo)
- ✅ Automatic visual comparison on every test run
- ✅ Visual diff UI in pull requests
- ✅ Team collaboration on visual changes
- ✅ Historical snapshot tracking

## 📋 Prerequisites

- GitHub account (for repository integration)
- Node.js and npm installed
- This project cloned and dependencies installed

## 🚀 Step-by-Step Setup

### Step 1: Create Chromatic Account (2 minutes)

1. Go to [https://www.chromatic.com/](https://www.chromatic.com/)
2. Click "Sign up with GitHub"
3. Authorize Chromatic to access your GitHub account
4. You'll be redirected to the Chromatic dashboard

### Step 2: Create a New Project (1 minute)

1. In Chromatic dashboard, click "Add project"
2. Select your GitHub repository: `RahulMallya25/chromatic-playwright-poc`
3. Choose "Storybook" as the project type
4. Click "Create project"

### Step 3: Get Your Project Token (30 seconds)

1. After project creation, you'll see a setup page
2. Copy the **Project Token** (looks like: `chpt_xxxxxxxxxxxxxxxx`)
3. Keep this token secure - it's like a password

### Step 4: Configure Local Environment (1 minute)

1. Create a `.env` file in your project root:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and add your token:
   ```env
   CHROMATIC_PROJECT_TOKEN=chpt_your_actual_token_here
   ```

3. **Important**: Never commit `.env` to git (it's already in `.gitignore`)

### Step 5: Install Dependencies (2 minutes)

```bash
npm install
```

This installs:
- `chromatic` - CLI for uploading to Chromatic Cloud
- `@chromatic-com/playwright` - Playwright integration
- `@storybook/react-vite` - Storybook for React
- Storybook addons

### Step 6: Test Storybook Locally (1 minute)

```bash
npm run storybook
```

This will:
- Start Storybook dev server on http://localhost:6006
- Show your component stories
- Verify everything is working

You should see:
- Pages/ListProductsPage
- Pages/AddProductPage
- Pages/EditProductPage

### Step 7: Build Storybook (1 minute)

```bash
npm run build-storybook
```

This creates a static build in `storybook-static/` directory.

### Step 8: Run Chromatic for First Time (2-3 minutes)

```bash
npm run chromatic
```

What happens:
1. ✅ Builds your Storybook
2. ✅ Uploads to Chromatic Cloud
3. ✅ Captures snapshots of all stories
4. ✅ Creates baseline images in cloud
5. ✅ Returns a build URL

Expected output:
```
✔ Storybook built in 45 seconds
✔ Build uploaded to Chromatic
✔ Snapshots captured: 5 stories
✔ Baselines created (first run)

View build details:
https://www.chromatic.com/build?appId=...&number=1
```

### Step 9: View Results in Chromatic UI (1 minute)

1. Click the build URL from the output
2. You'll see all captured snapshots
3. Since this is the first run, all snapshots are marked as "New baseline"
4. Click "Accept" to approve baselines

**🎉 Congratulations! Your baselines are now stored in Chromatic Cloud!**

## 🔄 How It Works Going Forward

### Making Changes

1. Modify your React components
2. Run `npm run chromatic`
3. Chromatic compares new snapshots with cloud baselines
4. If differences detected:
   - Build marked as "Changes detected"
   - Visual diff shown in UI
   - You review and approve/reject

### In Pull Requests

1. Push changes to GitHub
2. GitHub Actions runs Chromatic automatically (via `.github/workflows/visual-regression.yml`)
3. PR shows Chromatic status check
4. Click "Details" to review visual changes
5. Approve changes in Chromatic UI
6. PR status updates to "Passed"

### Updating Baselines

When you approve changes in Chromatic UI:
- ✅ New snapshot becomes the baseline
- ✅ Stored in cloud (not in repo)
- ✅ Future runs compare against new baseline
- ✅ Team members see updated baseline automatically

## 🔧 Configuration Files

### `chromatic.config.json`
```json
{
  "projectId": "YOUR_PROJECT_ID",
  "buildScriptName": "build-storybook",
  "exitZeroOnChanges": true,
  "autoAcceptChanges": false
}
```

Update `projectId` with your actual project ID from Chromatic dashboard.

### `.env`
```env
CHROMATIC_PROJECT_TOKEN=chpt_your_token_here
```

### GitHub Actions (`.github/workflows/visual-regression.yml`)
Already configured! Just add `CHROMATIC_PROJECT_TOKEN` to GitHub Secrets:

1. Go to your repo on GitHub
2. Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Name: `CHROMATIC_PROJECT_TOKEN`
5. Value: Your token
6. Click "Add secret"

## 📊 Chromatic Dashboard Features

### Build History
- View all builds chronologically
- See which builds introduced changes
- Track visual evolution over time

### Snapshot Library
- Browse all captured snapshots
- Compare any two versions
- Download snapshots

### Team Collaboration
- Invite team members
- Assign reviewers for visual changes
- Comment on specific snapshots

### Branch Management
- Separate baselines per branch
- Merge baselines when merging PRs
- Prevent visual regressions

## 🧪 Testing the Integration

### Test 1: Verify Cloud Upload
```bash
npm run chromatic
```
Check output for "Build uploaded to Chromatic" ✅

### Test 2: Make a Visual Change
1. Edit `src/pages/ListProductsPage.tsx`
2. Change a color or text
3. Run `npm run chromatic`
4. Check Chromatic UI for detected differences

### Test 3: Run Cucumber Tests with Chromatic
```bash
npm run test:e2e
```
Snapshots captured during tests are uploaded to cloud.

## 🐛 Troubleshooting

### Error: "CHROMATIC_PROJECT_TOKEN is not set"
**Solution**: Create `.env` file with your token

### Error: "Project not found"
**Solution**: Verify token is correct and project exists in Chromatic dashboard

### Error: "Build failed to upload"
**Solution**: 
- Check internet connection
- Verify Chromatic service status: https://status.chromatic.com/
- Try again with `npm run chromatic`

### Snapshots not appearing in Chromatic
**Solution**:
- Ensure Storybook builds successfully: `npm run build-storybook`
- Check `storybook-static/` directory exists
- Verify stories are properly exported

### GitHub Actions failing
**Solution**:
- Add `CHROMATIC_PROJECT_TOKEN` to GitHub Secrets
- Check workflow file syntax
- Review Actions logs for specific errors

## 📚 Additional Resources

- [Chromatic Documentation](https://www.chromatic.com/docs/)
- [Chromatic + Playwright Guide](https://www.chromatic.com/docs/playwright)
- [Storybook Documentation](https://storybook.js.org/docs)
- [Visual Testing Best Practices](https://www.chromatic.com/docs/visual-testing-best-practices)

## 🎓 Key Concepts

### Baseline
The "approved" snapshot that future runs compare against. Stored in Chromatic Cloud.

### Build
A collection of snapshots from a single Chromatic run. Each build has a unique URL.

### Diff
Visual comparison between current snapshot and baseline. Highlights pixel differences.

### Approval
Accepting visual changes, which updates the baseline for future comparisons.

### Branch Baseline
Separate baselines per Git branch, allowing parallel development without conflicts.

## ✅ Verification Checklist

- [ ] Chromatic account created
- [ ] Project created and linked to GitHub repo
- [ ] Project token copied
- [ ] `.env` file created with token
- [ ] Dependencies installed (`npm install`)
- [ ] Storybook runs locally (`npm run storybook`)
- [ ] First Chromatic build successful (`npm run chromatic`)
- [ ] Baselines visible in Chromatic dashboard
- [ ] GitHub Secret added for CI/CD
- [ ] Test visual change detected and shown in UI

## 🎉 You're All Set!

Your visual regression testing is now powered by Chromatic Cloud:
- 🔒 Baselines stored securely in cloud
- 🔄 Automatic comparison on every run
- 👥 Team collaboration enabled
- 📊 Historical tracking available
- 🚀 CI/CD integration ready

**Next Steps:**
1. Start building features
2. Run `npm run chromatic` regularly
3. Review visual changes in Chromatic UI
4. Approve/reject changes as needed
5. Enjoy automated visual regression testing!
