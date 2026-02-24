Feature: Product Creation Visual Regression

  Scenario: Verify add product page visual consistency
    Given user is on the add product page
    When user compares the add product page with baseline image
    Then user should see no visual differences

  Scenario: Verify product creation workflow
    Given user is on the add product page
    When user fills in product details
    And user submits the product form
    Then user should be redirected to the product listing page
