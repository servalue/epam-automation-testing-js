Feature: Site search

    Background:
        Given I open the EPAM home page

    Scenario: Display search panel elements
        When I open the search panel
        Then the search input should be visible
        And the find button should be visible
        And the frequent searches should be visible

    Scenario Outline: Search using a manually entered keyword
        When I open the search panel
        And I enter "<keyword>" into the search field
        And I submit the search
        Then I should be redirected to "https://www.epam.com/search?q=<keyword>"
        And at least one search result should be displayed

        Examples:
            | keyword    |
            | Automation |
            | Cloud      |
            | DevOps     |

    Scenario: Search using a frequent search suggestion
        When I open the search panel for frequent searches
        Then the frequent search option at index 1 should have text "Cloud"
        When I select the frequent search option at index 1
        Then the search input should have value "Cloud"
        When I submit the frequent search
        Then I should be redirected to "https://www.epam.com/search?q=Cloud"
        And at least one frequent search result should be displayed