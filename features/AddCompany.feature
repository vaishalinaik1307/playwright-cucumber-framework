@Login
Feature: Add Company

Background:

    Given User is logged into ETASSR application

Scenario: Verify Add Company Form

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User clicks Add Company button

    Then Add Company page should be displayed

    And Company Name field should be visible and editable
    And Company Identification Number field should be visible and editable
    And Company Code field should be visible and editable
    And Company Type dropdown should be visible and editable
    And Active Status radio buttons should be visible and editable
    And Start Date field should be visible and editable
    And End Date field should be visible and editable
    And Address field should be visible and editable
    And Country dropdown should be visible and editable
    And State field should be visible and editable
    And City field should be visible and editable
    And Pincode field should be visible and editable
    And First Name field should be visible and editable
    And Last Name field should be visible and editable
    And Designation field should be visible and editable
    And Mobile Number field should be visible and editable
    And Phone Number field should be visible and editable
    And Email field should be visible and editable

Scenario: Add New Company Successfully

    When User expands the left menu
    And User clicks Admin menu
    And User clicks Company Management
    And User clicks Add Company button

    And User enters valid company details

    And User clicks Save button

    Then Company should be created successfully