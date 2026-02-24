Feature: Product Editing Visual Regression

  Scenario: Verify edit product page visual consistency
    Given user has created a product
    And user is on the edit product page for that product
    When user compares the edit product page with baseline image
    Then user should see no visual differences
