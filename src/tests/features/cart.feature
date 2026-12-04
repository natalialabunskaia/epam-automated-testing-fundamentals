Feature: Cart

Scenario: User can add a product to the cart

    Given I am on the "Home" page
    When I add the first featured product to the cart
    And I open the shopping cart
    Then the heading of the Cart page should be displayed
    And the heading should be equal to "Shopping Cart"
    And the selected product should be displayed in the cart
    And the product name should match the selected product name
