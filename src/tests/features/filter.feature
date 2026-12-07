Feature: Filter

Scenario Outline: User can filter products by category
    Given I am on the "Home" page
    When I select the "<category>" category
    Then the category page heading should be displayed
    And the category page heading should be equal to "<category>"
    
Examples:
  | category              |
  | Apparel & accessories |
  | Makeup                |
  | Skincare              |
  | Fragrance             |
  | Men                   |
  | Hair Care             |
  | Books                 |