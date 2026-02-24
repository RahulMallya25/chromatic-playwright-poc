# Baseline Management Workflow

This document explains how to manage visual regression baselines in Chromatic.

## What is a Baseline?

A **baseline** is an approved reference snapshot stored in Chromatic cloud. All future snapshots are compared against the baseline to detect visual changes.

## Initial Baseline Creation

### First Run

1. **Run your tests**
   ```bash
   npm run test:e2e
   ```

2. **Upload snapshots to Chromatic**
   ```bash
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```

3. **Review in Chromatic UI**
   - Click the URL provided in the CLI output
   - You'll see all captured snapshots marked as "New"
   - Review each snapshot carefully

4. **Approve snapshots**
   - Click "Accept" on snapshots that look correct
   - These become your baselines for future comparisons
   - Rejected snapshots won't be used as baselines

### What Gets Stored?

- **Full-page archives** (DOM + CSS + assets)
- **Metadata** (timestamp, git commit, browser info)
- **Baseline history** (previous versions retained)

All stored in Chromatic cloud - nothing in your local repository.

## Baseline Approval Process

### When Changes Are Detected

1. **Run tests after making UI changes**
   ```bash
   npm run test:e2e
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```

2. **Chromatic compares snapshots**
   - New snapshot vs. approved baseline
   - Pixel-by-pixel diffing
   - Highlights changed areas

3. **Review differences in Chromatic UI**
   - **Baseline view** - Original approved snapshot
   - **Actual view** - New snapshot from current run
   - **Difference overlay** - Highlighted changes

4. **Make a decision**
   - **Accept** - Intentional change, update baseline
   - **Reject** - Unintended change, keep current baseline

### Approval Workflow

```
Code Change → Run Tests → Upload to Chromatic → Review Diff
                                                      ↓
                                            Accept or Reject?
                                                      ↓
                                    Accept: New baseline created
                                    Reject: Current baseline retained
```

## Updating Baselines

### Scenario: Intentional UI Changes

You've updated the product card styling and want to update the baseline.

1. **Make your UI changes**
   ```typescript
   // Updated styling in ListProductsPage.tsx
   style={{ backgroundColor: '#f8f8f8' }} // Changed from #f0f0f0
   ```

2. **Run tests**
   ```bash
   npm run test:e2e
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```

3. **Review in Chromatic UI**
   - You'll see the background color change highlighted
   - Verify this is the expected change

4. **Approve the change**
   - Click "Accept" in Chromatic UI
   - This snapshot becomes the new baseline
   - Future tests will compare against this new baseline

### Scenario: Unintended Changes

You notice an unexpected layout shift in the diff.

1. **Review the difference**
   - Check what changed
   - Determine if it's a bug or expected

2. **If it's a bug**
   - Click "Reject" in Chromatic UI
   - Fix the bug in your code
   - Re-run tests
   - Verify the snapshot now matches the baseline

3. **If it's expected**
   - Click "Accept" to update the baseline

## Baseline Branching

### Feature Branch Workflow

Chromatic supports branch-specific baselines to prevent false positives.

1. **Create a feature branch**
   ```bash
   git checkout -b feature/new-product-card
   ```

2. **Make UI changes and run tests**
   ```bash
   npm run test:e2e
   npx chromatic --playwright -t=<YOUR_TOKEN>
   ```

3. **Chromatic creates branch baseline**
   - First run on new branch creates branch-specific baseline
   - Subsequent runs on this branch compare against branch baseline
   - Main branch baseline remains unchanged

4. **Merge to main**
   ```bash
   git checkout main
   git merge feature/new-product-card
   ```

5. **Chromatic merges baselines**
   - Branch baseline becomes the new main baseline
   - Seamless transition without manual intervention

### Branch Strategy Benefits

- ✅ No false positives from feature branches
- ✅ Parallel development without conflicts
- ✅ Clean baseline history
- ✅ Automatic baseline merging

## Baseline History

### Viewing History

1. Go to Chromatic UI
2. Select a snapshot
3. Click "History" tab
4. See all previous versions with:
   - Timestamp
   - Git commit
   - Who approved
   - What changed

### Rolling Back

If you need to revert to a previous baseline:

1. View baseline history
2. Select the version you want
3. Click "Use as baseline"
4. Confirm the rollback

## Best Practices

### 1. Review Before Approving

- Don't auto-approve all changes
- Carefully review each diff
- Verify changes are intentional
- Check for unintended side effects

### 2. Document Approvals

When approving significant changes:
- Add a comment in Chromatic UI
- Link to the PR or issue
- Explain why the change was made

### 3. Regular Baseline Maintenance

- Review baselines quarterly
- Archive outdated baselines
- Update baselines for deprecated features
- Keep baseline history clean

### 4. Team Collaboration

- Assign reviewers for visual changes
- Require approval from designers
- Use Chromatic's team features
- Set up approval workflows

### 5. CI Integration

- Run Chromatic on every PR
- Block merges if changes aren't approved
- Use `--exit-zero-on-changes` for non-blocking mode
- Configure auto-approval for trusted branches

## Chromatic UI Features

### Comparison Tools

1. **Unified Diff**
   - Side-by-side comparison
   - Synchronized scrolling
   - Zoom controls

2. **Split Diff**
   - Baseline on left, actual on right
   - Easy to spot differences

3. **Spotlight Mode**
   - Focus on changed areas
   - Zoom in on specific regions

4. **Strobe Diff**
   - Rapidly toggle between baseline and actual
   - Spot subtle changes

### Filtering and Search

- Filter by status (new, changed, unchanged)
- Search by snapshot name
- Filter by component or page
- Sort by change percentage

## Troubleshooting

### Baseline Not Found

**Symptom:** "No baseline found" message

**Solution:**
- This is normal for first run
- Approve the snapshot to create baseline
- Subsequent runs will have a baseline

### Unexpected Differences

**Symptom:** Changes detected but nothing changed in code

**Possible causes:**
- Dynamic content (timestamps, random data)
- Font rendering differences
- Browser version changes
- Network-loaded assets changed

**Solutions:**
- Use consistent test data
- Mock dynamic content
- Pin browser versions
- Use Chromatic's ignore regions feature

### Baseline Out of Sync

**Symptom:** Baseline doesn't match current UI

**Solution:**
1. Review baseline history
2. Identify when it diverged
3. Re-run tests on main branch
4. Approve to sync baseline

## Advanced Configuration

### Ignore Regions

Ignore dynamic areas that shouldn't affect visual tests:

```typescript
await takeSnapshot(page, 'product-listing', {
  ignore: ['.timestamp', '.random-banner'],
});
```

### Threshold Configuration

Adjust sensitivity for change detection:

```typescript
await takeSnapshot(page, 'product-listing', {
  threshold: 0.1, // 10% threshold
});
```

### Delay Before Snapshot

Wait for animations to complete:

```typescript
await takeSnapshot(page, 'product-listing', {
  delay: 500, // 500ms delay
});
```

## Resources

- [Chromatic Baseline Documentation](https://www.chromatic.com/docs/baselines)
- [Branching Strategy Guide](https://www.chromatic.com/docs/branching-and-baselines)
- [Approval Workflows](https://www.chromatic.com/docs/review)
- [Team Collaboration](https://www.chromatic.com/docs/collaborators)
