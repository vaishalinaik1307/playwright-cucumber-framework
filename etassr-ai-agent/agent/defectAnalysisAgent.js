const { Ollama } = require("ollama");
const fs = require("fs");
const path = require("path");

const ollama = new Ollama();

const projectRoot = path.resolve(__dirname, "../..");

const reportPath = path.join(
    projectRoot,
    "reports",
    "cucumber-report.json"
);

const outputPath = path.join(
    projectRoot,
    "reports",
    "AI-Defect-Analysis.txt"
);

// Format timestamp in local timezone
function timestamp(date = new Date()) {
    return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "medium",
        hour12: true
    }).format(date);
}

// Preliminary classification based on recorded errors
function classifyFailure(error) {
    const message = String(error || "").toLowerCase();

    if (
        message.includes("cannot read properties") ||
        message.includes("is not a function") ||
        message.includes("referenceerror") ||
        message.includes("strict mode violation")
    ) {
        return "Automation";
    }

    if (
        message.includes("expected negative test") ||
        message.includes("invalid test credentials")
    ) {
        return "Test Data / Expected Failure";
    }

    if (
        message.includes("http 500") ||
        message.includes("internal server error")
    ) {
        return "Application (Suspected)";
    }

    if (
        message.includes("econnrefused") ||
        message.includes("enotfound") ||
        message.includes("net::err_")
    ) {
        return "Environment / Network";
    }

    return "Needs Investigation";
}

async function defectAnalysis() {
    try {
        const analysisStarted = new Date();

        console.log("Reading:", reportPath);

        const report = JSON.parse(
            fs.readFileSync(reportPath, "utf8")
        );

        if (!Array.isArray(report)) {
            throw new Error("Invalid Cucumber JSON report format.");
        }

        const reportModified = fs.statSync(reportPath).mtime;

        let totalScenarios = 0;
        let passedScenarios = 0;
        let failedScenarios = 0;
        let incompleteScenarios = 0;

        let passedSteps = 0;
        let failedSteps = 0;
        let skippedSteps = 0;

        const failures = [];

        for (const feature of report) {
            for (const scenario of feature.elements || []) {

                if (
                    scenario.type &&
                    scenario.type !== "scenario"
                ) {
                    continue;
                }

                totalScenarios++;

                const steps = scenario.steps || [];

                const allResults = [
                    ...(scenario.before || []),
                    ...steps,
                    ...(scenario.after || [])
                ];

                let hasFailure = false;

                let allPassed =
                    allResults.length > 0 &&
                    steps.length > 0;

                for (const item of allResults) {
                    const status = item.result?.status;

                    if (status === "failed") {
                        hasFailure = true;

                        const error =
                            item.result?.error_message ||
                            "No error details available";

                        failures.push({
                            feature: feature.name,
                            scenario: scenario.name,
                            step: item.name ||
                                item.keyword ||
                                "Hook",
                            error: error,
                            classification:
                                classifyFailure(error)
                        });
                    }

                    if (status !== "passed") {
                        allPassed = false;
                    }
                }

                for (const step of steps) {
                    const status = step.result?.status;

                    if (status === "passed") passedSteps++;
                    if (status === "failed") failedSteps++;
                    if (status === "skipped") skippedSteps++;
                }

                if (hasFailure) {
                    failedScenarios++;
                } else if (allPassed) {
                    passedScenarios++;
                } else {
                    incompleteScenarios++;
                }
            }
        }

        const overallStatus =
            totalScenarios > 0 &&
            passedScenarios === totalScenarios
                ? "PASSED"
                : failedScenarios > 0
                    ? "FAILED"
                    : "INCOMPLETE";

        const summary = `
========================================
AI QA EXECUTION SUMMARY
========================================

JSON Last Updated : ${timestamp(reportModified)}
Analysis Started  : ${timestamp(analysisStarted)}

Total Scenarios   : ${totalScenarios}
Passed Scenarios  : ${passedScenarios}
Failed Scenarios  : ${failedScenarios}
Incomplete        : ${incompleteScenarios}

Passed Steps      : ${passedSteps}
Failed Steps      : ${failedSteps}
Skipped Steps     : ${skippedSteps}

Overall Status    : ${overallStatus}

========================================
`;

        let analysis = "";

        if (failures.length === 0) {

            analysis = `
DEFECT ANALYSIS
========================================

No failed steps detected.

Root Cause:
Not applicable. No recorded failures.

Recommendations:
${incompleteScenarios > 0
    ? "Investigate incomplete scenarios and non-passing statuses."
    : "No defect-specific corrective actions required."}
`;

        } else {

            const failureDetails = failures.map(
                (failure, index) => `
Failure ${index + 1}
Feature: ${failure.feature}
Scenario: ${failure.scenario}
Step: ${failure.step}
Preliminary Classification: ${failure.classification}
Error:
${failure.error}
`
            ).join("\n");

            console.log("Analyzing failures using Ollama...");

            const response = await ollama.chat({
                model: "llama3.2",
                messages: [
                    {
                        role: "system",
                        content: `
You are a senior QA defect analysis assistant.

Analyze the supplied Playwright Cucumber failures.

For each failure provide:

1. Failed scenario
2. Failed step
3. Failure classification
4. Evidence from the error
5. Possible root cause
6. Recommended corrective action

Classification categories:
- Automation
- Application (Suspected)
- Environment / Network
- Test Data / Expected Failure
- Needs Investigation

Rules:
- Use the preliminary classification as a hint,
  not as confirmed truth.
- Do not invent application defects.
- Do not treat skipped steps as failures.
- Distinguish confirmed evidence from hypotheses.
- A locator timeout alone does not prove
  an automation defect.
- If the cause is unclear, classify it as
  Needs Investigation.
- Never reproduce credentials or tokens.
- Keep recommendations specific and concise.
`
                    },
                    {
                        role: "user",
                        content: failureDetails
                    }
                ]
            });

            analysis = `
FAILURE CLASSIFICATION
========================================

${failureDetails}

AI ROOT CAUSE ANALYSIS
========================================

${response.message.content}
`;
        }

        const completedAt = new Date();

        const finalReport = summary +
            analysis +
            `
========================================
Analysis Completed: ${timestamp(completedAt)}
========================================
`;

        fs.mkdirSync(path.dirname(outputPath), {
            recursive: true
        });

        fs.writeFileSync(
            outputPath,
            finalReport,
            "utf8"
        );

        console.log(finalReport);
        console.log("Report saved to:", outputPath);

    } catch (error) {
        console.error(
            "Defect analysis failed:",
            error.message
        );

        process.exitCode = 1;
    }
}

defectAnalysis();