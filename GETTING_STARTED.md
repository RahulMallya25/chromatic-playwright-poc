# Getting Started with Chromatic Cloud

## 🚀 Quick Start (5 Minutes)

Your project is now configured for Chromatic Cloud visual regression testing. Follow these steps to get started:

### Step 1: Create Chromatic Account (2 minutes)

1. Visit [https://www.chromatic.com/](https://www.chromatic.com/)
2. Click "Sign up with GitHub"
3. Authorize Chromatic

### Step 2: Create Project (1 minute)

1. In Chromatic dashboard, click "Add project"
2. Select: `RahulMallya25/chromatic-playwright-poc`
3. Choose "Storybook" as project type
4. Click "Create project"
5. **Copy your project token** (looks like: `chpt_xxxxxxxx`)

### Step 3: Configure Locally (1 minute)

```bash
# Create .env file
cp .env.example .env

# Edit .env and add your token
echo "CHROMATIC_PROJECT_TOKEN=chpt_your_actual_token_here" > .env
```

### Step 4: Run Your First Build (1 minute)

```bash
# Upload to Chromatic Cloud
npm run chromatic
```

Expected output:
```
✔ Storybook built
✔ Build uploaded to Chromatic
✔ Snapshots captured: 5 stories
✔ Baselines created

View build: https://www.chromatic.com/build?appId=...
```

### Step 5: Approve Baselines (30 seconds)

1. Click the build URL from terminal
2. Review all snapshots
3. Click "Accept" to approve baselines

**🎉 Done! Your baselines are now in Chromatic Cloud!**

## 📖 What to Read Next

### For Setup Details
👉 [CHROMATIC_CLOUD_SETUP.md](./CHROMATIC_CLOUD_SETUP.md) - Complete setup guide

### For Daily Usage
👉 [CHROMATIC_CLOUD_WORKFLOW.md](./CHROMATIC_CLOUD_WORKFLOW.md) - Workflow reference

### For Implementation Details
👉 [CHROMATIC_IMPLEMENTATION_SUMMARY.md](./CHROMATIC_IMPLEMENTATION_SUMMARY.md) - What was changed

## 🧪 Test It Works

### 1. Preview Components Locally
```bash
npm run storybook
```
Opens http://localhost:6006

### 2. Make a Test Change
```bash
# Edit any component
vim src/pages/ListProductsPage.tsx

# Change something visible (color, text, etc.)
# Save the file

# Upload to Chromatic
npm run chromatic
```

### 3. View Visual Diff
1. Click the build URL
2. See the detected visual difference
3. Approve or reject the change

## 🔧 Commands Reference

```bash
# Development
npm run dev              # Start React app
npm run storybook        # Start Storybook

# Testing
npm run test:e2e         # Run Cucumber tests
npm run chromatic        # Upload to Chromatic Cloud

# Build
npm run build            # Build React app
npm run build-storybook  # Build Storybook
```

## 🐛 Common Issues

### "CHROMATIC_PROJECT_TOKEN is not set"
```bash
# Make sure .env file exists
ls -la .env

# If not, create it
cp .env.example .env

# Add your token
nano .env
```

### "Build failed to upload"
- Check internet connection
- Verify token is correct in .env
- Try again: `npm run chromatic`

### Storybook won't start
```bash
# Reinstall dependencies
npm install --legacy-peer-deps
```

## 📚 Documentation Structure

```
📁 Documentation
├── GETTING_STARTED.md (this file)        ← Start here
├── CHROMATIC_CLOUD_SETUP.md              ← Detailed setup
├── CHROMATIC_CLOUD_WORKFLOW.md           ← Daily workflow
├── CHROMATIC_IMPLEMENTATION_SUMMARY.md   ← Technical details
├── README.md                             ← Project overview
└── QUICKSTART.md                         ← Original quickstart
```

## ✅ Checklist

- [ ] Chromatic account created
- [ ] Project created
- [ ] Token copied
- [ ] `.env` file created
- [ ] Token added to `.env`
- [ ] `npm run chromatic` successful
- [ ] Baselines approved in UI
- [ ] Test change detected

## 🎯 Next Steps

1. ✅ Complete the 5-minute quick start above
2. 📖 Read [CHROMATIC_CLOUD_WORKFLOW.md](./CHROMATIC_CLOUD_WORKFLOW.md)
3. 🔧 Add GitHub Secret for CI/CD (see setup guide)
4. 🚀 Start building with visual regression testing!

## 💡 Pro Tips

- Run `npm run chromatic` after every significant UI change
- Review visual diffs in Chromatic UI before merging PRs
- Use Storybook to develop components in isolation
- Invite team members to collaborate on visual reviews

## 🆘 Need Help?

- [Chromatic Documentation](https://www.chromatic.com/docs/)
- [Storybook Documentation](https://storybook.js.org/docs)
- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)

---

**Ready to start?** Follow the 5-minute quick start above! 🚀
