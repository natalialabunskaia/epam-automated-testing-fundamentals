Feature: Product

Scenario Outline: User can change the currency on the product page

Given I am on the "Home" page
When I open the first featured product
Then the product price should contain "$"
And I open the currency dropdown and select the Euro currency
Then the product price should contain "€"
When I open the currency dropdown and select the Pound currency
Then the product price should contain "£"
