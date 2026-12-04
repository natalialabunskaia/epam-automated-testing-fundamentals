Feature: Login

  Scenario: User can log in with valid credentials
    Given I am on the "Home" page
    When I click the "Login or register" button in the "Navbar" menu
    Then I should be redirected to the "Login" page
    And the heading of the Login page should be displayed
    And the heading should be equal to "ACCOUNT LOGIN"
    When I fill in the "Login Name" field with a valid login name
    And I fill in the "Password" field with a valid password
    And I click the "Login" button
    Then I should be redirected to the "Account" page
    And the heading of the Account page should be displayed
    And the heading should be equal to "MY ACCOUNT"
    And the account page username should be equal to "Natalia"