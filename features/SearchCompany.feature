@Login
Feature: Company Search

Background:

    Given User is logged into ETASSR application

Scenario: Verify search with valid term

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User enters company search term "ABC"

    Then Matching company records should be displayed

Scenario: Verify search with no matching results

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User enters company search term "XYZ_INVALID"

    Then No records message should be displayed

Scenario: Verify search with empty search

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User clears company search box

    Then All company records should be displayed

Scenario: Verify search is case insensitive

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User enters company search term "abc"

    Then Matching company records should be displayed

Scenario: Verify partial search

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User enters company search term "Com"

    Then Matching company records should be displayed