@Login
Feature: Company Export

Background:

    Given User is logged into ETASSR application

Scenario: Export All Companies

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User clicks Export button

    Then Company export file should be downloaded
