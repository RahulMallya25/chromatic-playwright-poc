# BDD Test Examples and Patterns

This document provides examples of Gherkin scenarios and step definition patterns for visual regression testing with Chromatic.

## Table of Contents

1. [Basic Visual Regression Scenarios](#basic-visual-regression-scenarios)
2. [Step Definition Patterns](#step-definition-patterns)
3. [Snapshot Capture Examples](#snapshot-capture-examples)
4. [Advanced Scenarios](#advanced-scenarios)
5. [Best Practices](#best-practices)

## Basic Visual Regression Scenarios

### Example 1: Simple Page Comparison

```gherkin
Feature: Product Listing Visual Regression

  Scenario: Verify product listing page visual consistency
    Given user is on the product listing page
    When user compares the listing page with baseline image
    Then user should see no visual differences
```

**What it does:**
- Navigates to product listing page
- Captures a snapshot
- Compares with baseline in Chromatic cloud
- Asserts no differences detected

### Example 2: Page with Data

```gherkin
Feature: Product Listing with Data

  Scenario: Verify product listing with multiple products
    Given user has created 3 products
    And user is on the product listing page
    When user compares the listing page with baseline image
    Then the snapshot should be captured successfully
```

**What it does:**
- Creates test data (3 products)
- Navigates to listing page
- Captures snapshot with data
- Verifies snapshot was captured

### Example 3: Form Page Comparison

```gherkin
Feature: Product Creation Form

  Scenario: Verify add product page visual consistency
    Given user is on the add product page
    When user compares the add product page with baseline image
    Then user should see no visual differences
```

**What it does:**
- Navigates to add product form
- Captures form snapshot
- Compares with baseline

## Step Definition Patterns

### Navigation Steps

#### Pattern: Navigate to Specific Page

```typescript
Given('user is on the {word} page', async function(this: CustomWorld, pageName: string) {
  const urls: Record<string, string> = {
    'listing': '/products',
    'add': '/products/add',
    'edit': '/products/edit/:id',
  };
  
  await this.page?.goto(`http://localhost:5173${urls[pageName]}`);
  await this.page?.waitForLoadState('networkidle');
});
```

**Usage:**
```gherkin
Given user is on the listing page
Given user is on the add page
```

#### Pattern: Navigate with Parameters

```typescript
Given('user is on the edit page for product {string}', async function(this: CustomWorld, productId: string) {
  await this.page?.goto(`http://localhost:5173/products/edit/${productId}`);
  await this.page?.waitForLoadState('networkidle');
});
```

**Usage:**
```gherkin
Given user is on the edit page for product "abc-123"
```

### Snapshot Capture Steps

#### Pattern: Capture Named Snapshot

```typescript
When('user compares the {word} page with baseline image', async function(this: CustomWorld, pageName: string) {
  this.snapshotResult = await takeSnapshot(this.page!, `${pageName}-page`);
});
```

**Usage:**
```gherkin
When user compares the listing page with baseline image
When user compares the add page with baseline image
```

#### Pattern: Capture with Custom Name

```typescript
When('user captures snapshot named {string}', async function(this: CustomWorld, snapshotName: string) {
  this.snapshotResult = await takeSnapshot(this.page!, snapshotName);
});
```

**Usage:**
```gherkin
When user captures snapshot named "product-card-hover-state"
```

### Assertion Steps

#### Pattern: Assert No Differences

```typescript
Then('user should see no visual differences', async function(this: CustomWorld) {
  expect(this.snapshotResult?.snapshotId).toBeTruthy();
  // Actual comparison happens in Chromatic cloud
});
```

**Usage:**
```gherkin
Then user should see no visual differences
```

#### Pattern: Assert Snapshot Captured

```typescript
Then('the snapshot should be captured successfully', async function(this: CustomWorld) {
  expect(this.snapshotResult?.snapshotId).toBeTruthy();
  console.log('Snapshot ID:', this.snapshotResult?.snapshotId);
});
```

**Usage:**
```gherkin
Then the snapshot should be captured successfully
```

### Data Setup Steps

#### Pattern: Create Multiple Items

```typescript
Given('user has created {int} products', async function(this: CustomWorld, count: number) {
  for (let i = 1; i <= count; i++) {
    await this.page?.goto('http://localhost:5173/products/add');
    await this.page?.fill('#name', `Product ${i}`);
    await this.page?.fill('#price', `${i * 10}`);
    await this.page?.fill('#description', `Description ${i}`);
    await this.page?.click('button[type="submit"]');
  }
});
```

**Usage:**
```gherkin
Given user has created 5 products
Given user has created 10 products
```

#### Pattern: Create with Specific Data

```typescript
Given('user has created a product with name {string} and price {float}', 
  async function(this: CustomWorld, name: string, price: number) {
    await this.page?.goto('http://localhost:5173/products/add');
    await this.page?.fill('#name', name);
    await this.page?.fill('#price', price.toString());
    await this.page?.click('button[type="submit"]');
});
```

**Usage:**
```gherkin
Given user has created a product with name "Laptop" and price 999.99
```

## Snapshot Capture Examples

### Example 1: Basic Snapshot

```typescript
import { takeSnapshot } from '../support/chromatic-helpers';

When('user captures the current page', async function(this: CustomWorld) {
  this.snapshotResult = await takeSnapshot(
    this.page!,
    'my-snapshot-name'
  );
});
```

### Example 2: Snapshot with Retry Logic

The `takeSnapshot` helper already includes retry logic:

```typescript
// Automatically retries up to 3 times with exponential backoff
this.snapshotResult = await takeSnapshot(this.page!, 'snapshot-name');
```

### Example 3: Multiple Snapshots in One Scenario

```gherkin
Scenario: Capture multiple page states
  Given user is on the add product page
  When user captures snapshot named "empty-form"
  And user fills in product details
  And user captures snapshot named "filled-form"
  And user submits the product form
  Then user should be redirected to the product listing page
```

### Example 4: Snapshot After Interaction

```gherkin
Scenario: Capture hover state
  Given user is on the product listing page
  When user hovers over the first product card
  And user captures snapshot named "product-card-hover"
  Then the snapshot should be captured successfully
```

**Step definition:**
```typescript
When('user hovers over the first product card', async function(this: CustomWorld) {
  await this.page?.locator('.product-card').first().hover();
  await this.page?.waitForTimeout(500); // Wait for hover animation
});
```

## Advanced Scenarios

### Scenario 1: Responsive Testing

```gherkin
Feature: Responsive Product Listing

  Scenario Outline: Verify product listing on different viewports
    Given user sets viewport to <width>x<height>
    And user is on the product listing page
    When user compares the listing page with baseline image
    Then user should see no visual differences

    Examples:
      | width | height |
      | 1920  | 1080   |
      | 1366  | 768    |
      | 768   | 1024   |
      | 375   | 667    |
```

**Step definition:**
```typescript
Given('user sets viewport to {int}x{int}', async function(this: CustomWorld, width: number, height: number) {
  await this.page?.setViewportSize({ width, height });
});
```

### Scenario 2: Dark Mode Testing

```gherkin
Feature: Dark Mode Visual Regression

  Scenario: Verify product listing in dark mode
    Given user enables dark mode
    And user is on the product listing page
    When user compares the listing page with baseline image
    Then user should see no visual differences
```

**Step definition:**
```typescript
Given('user enables dark mode', async function(this: CustomWorld) {
  await this.page?.emulateMedia({ colorScheme: 'dark' });
});
```

### Scenario 3: Error State Testing

```gherkin
Feature: Form Validation Visual Regression

  Scenario: Verify validation error display
    Given user is on the add product page
    When user submits the form without filling any fields
    And user captures snapshot named "validation-errors"
    Then the snapshot should be captured successfully
```

### Scenario 4: Loading State Testing

```gherkin
Feature: Loading State Visual Regression

  Scenario: Verify loading spinner display
    Given user is on the product listing page
    When user triggers a slow network condition
    And user refreshes the page
    And user captures snapshot named "loading-state"
    Then the snapshot should be captured successfully
```

## Best Practices

### 1. Descriptive Snapshot Names

❌ Bad:
```gherkin
When user captures snapshot named "test1"
```

✅ Good:
```gherkin
When user captures snapshot named "product-listing-with-3-items"
```

### 2. Consistent Test Data

❌ Bad:
```gherkin
Given user has created some products
```

✅ Good:
```gherkin
Given user has created 3 products
```

### 3. Wait for Stability

Always wait for page to be stable before capturing:

```typescript
await this.page?.waitForLoadState('networkidle');
await this.page?.waitForTimeout(500); // Wait for animations
await takeSnapshot(this.page!, 'snapshot-name');
```

### 4. Isolate Scenarios

Each scenario should be independent:

```gherkin
# ❌ Bad - Scenarios depend on each other
Scenario: Create product
  Given user creates a product

Scenario: Edit product
  Given user edits the product from previous scenario

# ✅ Good - Each scenario is independent
Scenario: Create product
  Given user is on the add product page
  When user creates a product
  Then product should be created

Scenario: Edit product
  Given user has created a product
  When user edits the product
  Then product should be updated
```

### 5. Use Background for Common Steps

```gherkin
Feature: Product Management

  Background:
    Given the application is running
    And the database is empty

  Scenario: Add product
    Given user is on the add product page
    # ... rest of scenario

  Scenario: List products
    Given user is on the product listing page
    # ... rest of scenario
```

### 6. Meaningful Assertions

```gherkin
# ❌ Bad - Generic assertion
Then the test should pass

# ✅ Good - Specific assertion
Then user should see no visual differences
Then the snapshot should be captured successfully
```

### 7. Group Related Scenarios

```gherkin
Feature: Product Listing Visual Regression

  Scenario: Empty state
    # ...

  Scenario: With one product
    # ...

  Scenario: With multiple products
    # ...

  Scenario: With pagination
    # ...
```

## Running Specific Scenarios

### Run by Tag

Add tags to scenarios:

```gherkin
@smoke @visual
Scenario: Verify product listing page
  # ...

@regression @visual
Scenario: Verify product listing with data
  # ...
```

Run specific tags:
```bash
npx cucumber-js --tags "@smoke"
npx cucumber-js --tags "@visual and @smoke"
```

### Run by Feature

```bash
npx cucumber-js tests/features/product-listing.feature
```

### Run by Line Number

```bash
npx cucumber-js tests/features/product-listing.feature:10
```

## Debugging Tips

### 1. Add Debug Steps

```typescript
When('user pauses for debugging', async function(this: CustomWorld) {
  await this.page?.pause(); // Opens Playwright Inspector
});
```

### 2. Take Screenshots

```typescript
When('user takes a debug screenshot', async function(this: CustomWorld) {
  await this.page?.screenshot({ path: 'debug-screenshot.png' });
});
```

### 3. Console Logging

```typescript
When('user logs page title', async function(this: CustomWorld) {
  const title = await this.page?.title();
  console.log('Page title:', title);
});
```

## Resources

- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [Gherkin Reference](https://cucumber.io/docs/gherkin/reference/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Chromatic Playwright Guide](https://www.chromatic.com/docs/playwright/)
