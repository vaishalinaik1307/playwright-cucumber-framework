@Login
Feature: Company Management

Background:

Given User is logged into ETASSR application

Scenario: View Companies

When User expands the left menu
And User clicks Admin menu
And User clicks Company Management

Then Company Management page should be displayed
And Company grid should be displayed
And Search box should be displayed
And Company Name column should be displayed
And Company Code column should be displayed
And Company data should be displayed