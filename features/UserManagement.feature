@UserManagement
Feature: User Management

  Background:
    Given User is logged into ETASSR application

  @TC01 @Smoke
  Scenario: Verify all users are displayed in grid view
    When User navigates to User Management
    Then User Management page should be displayed
    And User grid should be visible
    And User search option should be available

  @TC02 @CreateUser
  Scenario: Verify a new user can be created
    When User navigates to User Management
    And User clicks on New User
    Then Add New User form should be displayed
    When User enters valid user details
    And User submits the new user form
    Then User created successfully message should appear

  @TC03 @Regression
  Scenario: Verify Add New User form fields
    When User navigates to User Management
    And User clicks on New User
    Then Add New User form should be displayed
    And All user details fields should be visible
    And User details fields should be editable

  @TC04 @Regression
  Scenario: Verify user can cancel adding a new user
    When User navigates to User Management
    And User clicks on New User
    And User enters valid user details
    And User clicks Cancel
    Then Add New User form should be closed