const fs = require("fs");

const report = JSON.parse(
  fs.readFileSync("./reports/cucumber-report.json", "utf8")
);

let totalFeatures = 0;
let totalScenarios = 0;
let passedScenarios = 0;
let failedScenarios = 0;

const featureNames = [];

report.forEach(feature => {

  totalFeatures++;

  featureNames.push(feature.name);

  feature.elements.forEach(scenario => {

    totalScenarios++;

    const hasFailedStep = scenario.steps.some(
      step =>
        step.result &&
        step.result.status === "failed"
    );

    if (hasFailedStep) {
      failedScenarios++;
    } else {
      passedScenarios++;
    }
  });

});

const passRate = (
  (passedScenarios / totalScenarios) * 100
).toFixed(2);

console.log("\n=================================");
console.log("ETASSR EXECUTION SUMMARY");
console.log("=================================");

console.log(`Features Executed : ${totalFeatures}`);
console.log(`Scenarios Executed: ${totalScenarios}`);
console.log(`Passed            : ${passedScenarios}`);
console.log(`Failed            : ${failedScenarios}`);
console.log(`Pass Rate         : ${passRate}%`);

console.log("\nModules Covered:");

featureNames.forEach(name => {
  console.log(`✓ ${name}`);
});

if (failedScenarios === 0) {

  console.log("\nAnalysis:");
  console.log(
    "All scenarios executed successfully."
  );

  console.log(
    "Framework is stable for regression testing."
  );

  console.log(
    "Suitable for UAT validation."
  );

} else {

  console.log("\nAnalysis:");
  console.log(
    `${failedScenarios} scenario(s) require investigation.`
  );

}