Feature: Product Listing Visual Regression

  Scenario: Verify product listing page visual consistency
    Given user is on the product listing page
    When user compares the listing page with baseline image
    Then user should see no visual differences

  Scenario: Detect visual changes in product listing
    Given user is on the product listing page
    And user has created 2 products
    When user compares the listing page with baseline image
    Then the snapshot should be captured successfully
