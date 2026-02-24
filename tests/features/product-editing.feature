Feature: Product Editing Visual Regression

  Scenario: Verify edit product page visual consistency
    Given user has created a product
    And user is on the edit product page for that product
    When user compares the edit product page with baseline image
    Then user should see no visual differences

  Scenario: Verify product update workflow
    Given user has created a product
    And user is on the edit product page for that product
    When user updates product details
    And user submits the update form
    Then user should be redirected to the product listing page
