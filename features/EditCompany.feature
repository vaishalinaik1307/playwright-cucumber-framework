@Login
Feature: Edit Company

Background:

    Given User is logged into ETASSR application

Scenario: Edit Existing Company

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User clicks Edit Company icon

    Then Edit Company page should be displayed

    When User updates company details

    And User clicks Cancel button

    Then Company details should be updated successfully