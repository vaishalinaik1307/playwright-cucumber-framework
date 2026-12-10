module.exports = {
  default: {
    require: [
      "step_definitions/*.js",
      "support/*.js"
    ],
    //publishQuiet: true
    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ]
  }
};