const reporter = require("cucumber-html-reporter");

const options = {
    theme: "bootstrap",
    jsonFile: "reports/cucumber-report.json",
    output: "reports/cucumber-report.html",
    reportSuiteAsScenarios: true,
    launchReport: true,
    metadata: {
        "Project Name": "ETASSR Automation",
        "Test Environment": "UAT",
        Browser: "Chromium",
        Platform: "Windows",
        Executed: "Local"
    }
};

reporter.generate(options);

console.log("HTML Report Generated Successfully");