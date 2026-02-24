# Chromatic Visual Flow Diagram

## Complete Flow: From Test to Baseline

```
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 1: TEST EXECUTION                        │
│                                                                  │
│  Your Test (Cucumber.js + Playwright)                          │
│  ├── Navigate to page                                           │
│  ├── Wait for page load                                         │
│  └── Call takeSnapshot(page, 'product-listing-page')           │
│                                                                  │
│  Output: Screenshot saved to reports/snapshots/                 │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 2: SNAPSHOT CAPTURE                      │
│                                                                  │
│  Chromatic Helper Function                                      │
│  ├── Captures full-page screenshot                              │
│  ├── Includes: DOM + CSS + Images + Fonts                       │
│  ├── Saves to: reports/snapshots/product-listing-page.png      │
│  └── Returns: { snapshotId, hasDifferences, diffUrl }          │
│                                                                  │
│  Status: ✅ WORKING (Local storage only)                        │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 3: CHROMATIC UPLOAD                      │
│                                                                  │
│  Command: npx chromatic --playwright -t=<TOKEN>                 │
│                                                                  │
│  What Happens:                                                   │
│  ├── Scans reports/snapshots/ directory                         │
│  ├── Reads git information (commit, branch)                     │
│  ├── Uploads snapshots to Chromatic cloud                       │
│  ├── Links to git commit                                        │
│  └── Triggers cloud processing                                  │
│                                                                  │
│  Status: ⚠️ NEEDS SETUP (Requires Chromatic account + token)   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                  STEP 4: CHROMATIC CLOUD PROCESSING              │
│                                                                  │
│  Chromatic Cloud Infrastructure                                 │
│  ├── Receives uploaded snapshots                                │
│  ├── Renders in cloud browser                                   │
│  ├── Searches for existing baseline                             │
│  ├── Performs pixel-by-pixel comparison                         │
│  ├── Generates diff image (if changes detected)                 │
│  └── Updates build status                                       │
│                                                                  │
│  Status: ⚠️ NEEDS SETUP (Requires cloud upload first)          │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 5: BASELINE COMPARISON                   │
│                                                                  │
│  First Run (No Baseline):                                       │
│  ├── Status: 🆕 NEW                                             │
│  ├── Action: Review and approve to create baseline              │
│  └── Result: Baseline created in cloud                          │
│                                                                  │
│  Subsequent Runs (Baseline Exists):                             │
│  ├── Compare: New snapshot vs Baseline                          │
│  ├── If identical: ✅ UNCHANGED                                 │
│  ├── If different: ⚠️ CHANGED                                   │
│  └── Generate: Diff image showing changes                       │
│                                                                  │
│  Status: ⚠️ NEEDS SETUP (Requires baseline approval)           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    STEP 6: REVIEW IN UI                          │
│                                                                  │
│  Chromatic Web UI (https://chromatic.com)                       │
│                                                                  │
│  View Options:                                                   │
│  ├── Side-by-side: Baseline | Actual                           │
│  ├── Overlay: Diff with highlights                              │
│  ├── Strobe: Toggle between versions                            │
│  └── Spotlight: Zoom on changes                                 │
│                                                                  │
│  Actions:                                                        │
│  ├── Accept: Update baseline with new version                   │
│  ├── Reject: Keep current baseline                              │
│  └── Comment: Discuss with team                                 │
│                                                                  │
│  Status: ⚠️ NEEDS SETUP (Requires Chromatic account)           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Storage Architecture

### Current State (Local Only)

```
Your Computer
└── chromatic-playwright-bdd-visual-testing/
    └── reports/
        └── snapshots/
            ├── product-listing-page.png ✅ (Local file)
            ├── add-product-page.png ✅ (Local file)
            └── edit-product-page.png ✅ (Local file)

Chromatic Cloud
└── (Empty - No account/upload yet) ❌
```

### After Chromatic Setup

```
Your Computer
└── chromatic-playwright-bdd-visual-testing/
    └── reports/
        └── snapshots/
            ├── product-listing-page.png (Temporary)
            ├── add-product-page.png (Temporary)
            └── edit-product-page.png (Temporary)
                        ↓
                    (Upload)
                        ↓
Chromatic Cloud ☁️
└── Your Project: chromatic-playwright-bdd-visual-testing
    ├── Builds
    │   ├── Build #1 (commit abc123)
    │   │   ├── product-listing-page
    │   │   ├── add-product-page
    │   │   └── edit-product-page
    │   └── Build #2 (commit def456)
    │       └── ...
    │
    └── Baselines (Approved Versions)
        ├── main branch
        │   ├── product-listing-page ✅ (Baseline)
        │   │   ├── Image data
        │   │   ├── DOM archive
        │   │   ├── CSS styles
        │   │   ├── Git info (commit, author)
        │   │   ├── Approval info (who, when)
        │   │   └── History (v1, v2, v3...)
        │   │
        │   ├── add-product-page ✅ (Baseline)
        │   │   └── ...
        │   │
        │   └── edit-product-page ✅ (Baseline)
        │       └── ...
        │
        └── feature/new-ui branch
            └── (Branch-specific baselines)
```

---

## Comparison Process Detail

### Pixel-by-Pixel Comparison

```
Baseline Image                 Actual Image
┌─────────────────┐           ┌─────────────────┐
│ ████████████    │           │ ████████████    │
│ ██  Header  ██  │           │ ██  Header  ██  │
│ ████████████    │           │ ████████████    │
│                 │           │                 │
│ Product List    │           │ Product List    │
│ ┌─────────────┐ │           │ ┌─────────────┐ │
│ │ Product 1   │ │           │ │ Product 1   │ │
│ │ $10.00      │ │           │ │ $10.00      │ │
│ └─────────────┘ │           │ └─────────────┘ │
│ ┌─────────────┐ │           │ ┌─────────────┐ │
│ │ Product 2   │ │           │ │ Product 2   │ │
│ │ $20.00      │ │           │ │ $25.00 ⚠️   │ │ ← Changed!
│ └─────────────┘ │           │ └─────────────┘ │
└─────────────────┘           └─────────────────┘
        ↓                             ↓
        └─────────────┬───────────────┘
                      ↓
              Chromatic Comparison
              ┌─────────────────┐
              │ For each pixel: │
              │ 1. Get RGB      │
              │ 2. Compare      │
              │ 3. Calculate Δ  │
              │ 4. Mark if > 0  │
              └─────────────────┘
                      ↓
              Diff Image Generated
              ┌─────────────────┐
              │ ████████████    │
              │ ██  Header  ██  │ ← Unchanged
              │ ████████████    │
              │                 │
              │ Product List    │
              │ ┌─────────────┐ │
              │ │ Product 1   │ │ ← Unchanged
              │ │ $10.00      │ │
              │ └─────────────┘ │
              │ ┌─────────────┐ │
              │ │ Product 2   │ │
              │ │ $25.00 🔴   │ │ ← HIGHLIGHTED!
              │ └─────────────┘ │
              └─────────────────┘
```

### What Gets Compared

```
Full Page Components:
├── Navigation Bar
│   ├── Logo (image comparison)
│   ├── Title text (content + style)
│   ├── Background color (RGB values)
│   └── Height/padding (layout)
│
├── Page Header
│   ├── Title (text + font + size + color)
│   ├── Button (style + position + text)
│   └── Spacing (margins + padding)
│
├── Content Area
│   ├── Table structure (layout)
│   ├── Table headers (text + style)
│   ├── Table rows (data + style)
│   ├── Cell content (text + formatting)
│   └── Borders (width + color + style)
│
├── Interactive Elements
│   ├── Buttons (style + position + text)
│   ├── Links (color + underline + hover state)
│   └── Forms (inputs + labels + validation)
│
└── Page Layout
    ├── Background color
    ├── Overall dimensions
    ├── Responsive breakpoints
    └── Scroll behavior
```

---

## Setup Status Checklist

### ✅ Completed (Working Now)

```
[✅] NPM packages installed
     ├── chromatic@15.2.0
     └── @chromatic-com/playwright@0.12.8

[✅] Playwright installed
     └── chromium browser ready

[✅] Snapshot capture function created
     └── tests/support/chromatic-helpers.js

[✅] Test integration complete
     ├── Cucumber.js configured
     ├── Step definitions created
     └── Hooks implemented

[✅] Tests running successfully
     └── 5 out of 6 scenarios passing

[✅] Snapshots being captured
     ├── product-listing-page.png
     ├── add-product-page.png
     └── edit-product-page.png
```

### ⚠️ Pending (Needs Setup)

```
[❌] Chromatic account
     └── Action: Sign up at https://chromatic.com/
     └── Time: 5 minutes

[❌] Project token
     └── Action: Copy token from Chromatic
     └── Action: Add to .env file
     └── Time: 1 minute

[❌] Cloud upload
     └── Action: Run npx chromatic --playwright
     └── Time: 2 minutes

[❌] Baseline approval
     └── Action: Review and approve in Chromatic UI
     └── Time: 5 minutes

Total Setup Time Remaining: ~15 minutes
```

---

## Quick Setup Commands

```bash
# Step 1: Create Chromatic account
open https://www.chromatic.com/

# Step 2: Configure token
echo "CHROMATIC_PROJECT_TOKEN=your_token_here" > .env

# Step 3: Run tests (if not already done)
npm run dev  # Terminal 1
npm run test:e2e  # Terminal 2

# Step 4: Upload to Chromatic
npx chromatic --playwright

# Step 5: Review and approve
# Click the URL from the output
# Approve each snapshot in the UI

# Step 6: Test visual regression
# Make a UI change, then:
npm run test:e2e
npx chromatic --playwright
# Review changes in Chromatic UI
```

---

## Visual Comparison Example

### Scenario: Button Color Changed

#### Before (Baseline)
```css
button {
  background-color: #007bff; /* Blue */
  color: white;
  padding: 10px 20px;
}
```

#### After (Actual)
```css
button {
  background-color: #28a745; /* Green */
  color: white;
  padding: 10px 20px;
}
```

#### Chromatic Detection

```
Baseline Image:
┌──────────────┐
│   [Blue]     │ ← Original button
│   Submit     │
└──────────────┘

Actual Image:
┌──────────────┐
│   [Green]    │ ← New button
│   Submit     │
└──────────────┘

Diff Image:
┌──────────────┐
│   [🔴Red]    │ ← Highlighted change
│   Submit     │
└──────────────┘

Status: ⚠️ CHANGED
Changes: 156 pixels (button background)
Percentage: 0.3% of total page
```

---

## Summary

### What You Have
✅ Complete test framework  
✅ Snapshot capture working  
✅ Local screenshots saved  

### What You Need
⚠️ Chromatic account (5 min)  
⚠️ Token configuration (1 min)  
⚠️ Cloud upload (2 min)  
⚠️ Baseline approval (5 min)  

### After Setup
✅ Cloud-based baselines  
✅ Automatic comparison  
✅ Visual diff reports  
✅ Team collaboration  
✅ Full visual regression testing  

**Total time to complete setup: ~15 minutes** ⏱️
