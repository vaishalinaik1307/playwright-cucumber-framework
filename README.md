# Playwright Cucumber Automation Framework

## Overview

This project is a test automation framework built using **Playwright**, **Cucumber (BDD)**, and **JavaScript** to automate web application testing for a leading insurance company.

The framework follows industry-standard automation practices including the **Page Object Model (POM)**, **Behavior Driven Development (BDD)**, reusable test data management, reporting, hooks, fixtures, and modular step definitions.

The objective of this framework is to improve test coverage, reduce regression effort, and enable reliable automated validation of critical business workflows.

---

## Technology Stack

- Playwright
- JavaScript (Node.js)
- Cucumber BDD
- Page Object Model (POM)
- Git & GitHub
- HTML Reporting
- JSON Test Data Management

---

## Framework Features

### Behavior Driven Development (BDD)

Business scenarios are written using Gherkin syntax to improve collaboration between Business Analysts, Testers, and Developers.

Example:

```gherkin
Feature: Company Management

Scenario: Add New Company
Given User navigates to Company Management page
When User enters company details
And User submits the form
Then Company should be created successfully
```

### Page Object Model (POM)

The framework implements the Page Object Model design pattern to improve maintainability and code reusability.

Benefits:

- Reduced code duplication
- Better test readability
- Easier maintenance
- Scalable automation architecture

### Test Data Management

Test data is maintained separately using JSON files.

Examples:

- addCompanyData.json
- editCompanyData.json
- searchCompanyData.json

This approach enables data-driven testing and simplifies maintenance.

### Reusable Step Definitions

Common actions such as login, navigation, search, add, edit, and validation are implemented as reusable step definitions.

### Hooks and Fixtures

Framework-level setup and teardown activities are handled through hooks and fixtures.

Examples:

- Browser initialization
- Context creation
- User login
- Screenshot capture on failures
- Browser cleanup

### Automated Reporting

Execution results are captured through automated reports to support test result analysis and defect investigation.

---

## Project Structure

```text
playwright-cucumber-framework
│
├── agents
├── etassr-ai-agent
├── features
├── pages
├── reports
├── screenshots
├── step_definitions
├── support
├── testData
├── package.json
├── cucumber.js
└── generateReport.js
```

---

## Key Automated Scenarios

### Authentication

- Login Validation
- Session Verification

### Company Management

- Add Company
- Edit Company
- Search Company
- Export Company Information

### Contract Management

- Contract Creation
- Contract Search
- Contract Validation

---

## AI Agent Experiments

As part of continuous learning and innovation, AI-powered automation experiments have been incorporated into the project.

Current initiatives include:

### Feature Generation Agent

Automatically generates BDD feature files from requirements or user stories.

### Report Analysis Agent

Analyzes automation execution results and provides summarized insights.

Future enhancements include:

- Requirement Analysis Agent
- Test Case Generation Agent
- Defect Analysis Agent
- Release Readiness Agent

---

## Installation

Clone the repository:

```bash
git clone https://github.com/vaishalinaik1307/playwright-cucumber-framework.git
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Test Execution

Execute all scenarios:

```bash
npm test
```

Execute specific feature:

```bash
npx cucumber-js features/AddCompany.feature
```

---

## Reporting

Generate execution reports:

```bash
node generateReport.js
```

Reports are generated after execution and can be used for result tracking and analysis.

---

## Future Roadmap

- CI/CD Integration
- GitHub Actions Pipeline
- Advanced Reporting Dashboard
- API Automation Integration
- AI-Assisted Test Case Generation
- Self-Healing Locator Strategy
- Intelligent Regression Selection

---

## Author

**Vaishali Naik**

Principal Consultant | Quality Engineering | Test Management | Business Analysis

Specializations:

- Test Strategy
- Quality Engineering
- Automation Testing
- Agile Delivery
- Banking & Financial Services
- Insurance Domain Testing
- AI-Assisted Quality Engineering

---

## Disclaimer

This repository demonstrates automation framework design, engineering practices, and AI-assisted testing concepts. The business workflows, test data, and examples are provided for learning and demonstration purposes and do not contain confidential client information.