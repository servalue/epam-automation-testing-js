Feature: Navigation menu

    Background:
        Given I open the EPAM home page

    Scenario: Open and close the hamburger menu
        Then the navigation menu should not be visible
        When I click the hamburger menu button
        Then the navigation menu should be visible
        When I click the hamburger menu button
        Then the navigation menu should not be visible

    Scenario: Display all main navigation menu items
        When I click the hamburger menu button
        Then the navigation menu should display the following items:
            | Services   |
            | Industries |
            | Insights   |
            | About      |
            | Careers    |

    Scenario: Navigate from menu to the Artificial Intelligence page
        When I click the hamburger menu button
        And I expand the Services menu
        Then the Artificial Intelligence link should be visible
        When I click the Artificial Intelligence link
        Then I should be redirected to "https://www.epam.com/services/artificial-intelligence"