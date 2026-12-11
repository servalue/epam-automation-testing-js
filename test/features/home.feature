Feature: Home Page

    Background:
        Given I open the EPAM home page

    Scenario: Display the correct URL and page title
        Then the page URL should be "https://www.epam.com/"
        And the page title should be "EPAM | Software Engineering & Product Development Services"

    Scenario: Display the main header elements
        Then the header logo should be visible
        And the search button should be visible
        And the menu button should be visible

    Scenario: Display the main slider
        Then the main slider should be visible