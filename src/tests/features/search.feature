Feature: Product search

  Scenario: User can search for a product by its name
    Given I am on the "Home" page
    When I search for the first featured product by its name
    Then the product title should be displayed
    And the product title should match the searched product name