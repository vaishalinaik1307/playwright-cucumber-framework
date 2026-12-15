const { Ollama } = require("ollama");
const fs = require("fs");
const path = require("path");

const ollama = new Ollama();

// ========================================
// 1. CONFIGURATION
// ========================================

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

const MODEL = "llama3.2";

// ========================================
// 2. HELPER FUNCTIONS
// ========================================

// Format timestamps in Indian Standard Time
function timestamp(date = new Date()) {
    return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "medium",
        hour12: true
    }).format(date);
}

// Remove terminal formatting and redact common secrets
function sanitize(value) {
    return String(value || "")
        .replace(/\x1b\[[0-9;]*m/g, "")
        .replace(
            /(password|token|authorization|api[_-]?key)\s*[:=]\s*["']?[^\s"',}]+/gi,
            "$1=[REDACTED]"
        )
        .replace(
            /Bearer\s+[A-Za-z0-9._~+/-]+/gi,
            "Bearer [REDACTED]"
        );
}

// Extract Playwright locator
function extractLocator(error) {
    const match = error.match(
        /waiting for locator\((['"`])(.+?)\1\)/
    );

    return match ? match[2] : null;
}

// Extract Playwright operation
function extractOperation(error) {
    const match = error.match(
        /locator\.(click|fill|clear|check|press|waitFor|count):/i
    );

    return match
        ? match[1].toLowerCase()
        : "unknown";
}

// ========================================
// 3. RULE-BASED FAILURE CLASSIFICATION
// ========================================

function classifyFailure(error) {
    const message = error.toLowerCase();

    // Automation code or locator ambiguity
    if (
        message.includes("strict mode violation") ||
        message.includes("referenceerror") ||
        message.includes("is not a function") ||
        message.includes("cannot read properties")
    ) {
        return {
            category: "Automation",
            confidence: "High",
            reason: "Automation code or locator ambiguity error"
        };
    }

    // Explicit connectivity errors
    if (
        message.includes("econnrefused") ||
        message.includes("enotfound") ||
        message.includes("net::err_connection_refused") ||
        message.includes("net::err_name_not_resolved")
    ) {
        return {
            category: "Environment / Network",
            confidence: "Medium",
            reason: "Explicit connectivity error detected"
        };
    }

    // Application server errors
    if (
        message.includes("http 500") ||
        message.includes("internal server error")
    ) {
        return {
            category: "Application (Suspected)",
            confidence: "Medium",
            reason: "Server-side error reported"
        };
    }

    // Locator timeouts need further evidence
    if (
        message.includes("locator.") &&
        message.includes("timeout")
    ) {
        return {
            category: "Needs Investigation",
            confidence: "Low",
            reason:
                "Locator timeout detected. Verify locator, DOM and navigation."
        };
    }

    return {
        category: "Needs Investigation",
        confidence: "Low",
        reason: "Insufficient evidence to determine the cause"
    };
}

// ========================================
// 4. GROUP COMMON FAILURES
// ========================================

function groupFailures(failures) {
    const groups = new Map();

    for (const failure of failures) {
        const key = JSON.stringify([
            failure.feature,
            failure.locator || "no-locator",
            failure.operation,
            failure.locator
                ? "locator-error"
                : failure.error.split("\n")[0]
        ]);

        if (!groups.has(key)) {
            groups.set(key, {
                feature: failure.feature,
                locator: failure.locator,
                operation: failure.operation,
                classification: failure.classification,
                scenarios: [],
                failures: []
            });
        }

        const group = groups.get(key);

        group.scenarios.push(failure.scenario);
        group.failures.push(failure);
    }

    return Array.from(groups.values());
}

// ========================================
// 5. MAIN DEFECT ANALYSIS
// ========================================

async function defectAnalysis() {
    try {
        const analysisStarted = new Date();

        console.log("Reading:", reportPath);

        if (!fs.existsSync(reportPath)) {
            throw new Error(
                "Cucumber JSON report not found: " + reportPath
            );
        }

        const report = JSON.parse(
            fs.readFileSync(reportPath, "utf8")
        );

        if (!Array.isArray(report)) {
            throw new Error("Invalid Cucumber JSON report format");
        }

        const jsonUpdatedAt = fs.statSync(reportPath).mtime;

        let totalScenarios = 0;
        let passedScenarios = 0;
        let failedScenarios = 0;
        let incompleteScenarios = 0;

        let passedSteps = 0;
        let failedSteps = 0;
        let skippedSteps = 0;
        let otherSteps = 0;

        const failures = [];

        // ========================================
        // 6. READ CUCUMBER EXECUTION RESULTS
        // ========================================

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
                    steps.length > 0 &&
                    allResults.length > 0;

                for (const item of allResults) {
                    const status = item.result?.status;

                    if (status !== "passed") {
                        allPassed = false;
                    }

                    if (status === "failed") {
                        hasFailure = true;

                        const error = sanitize(
                            item.result?.error_message ||
                            "No error details available"
                        );

                        const classification =
                            classifyFailure(error);

                        failures.push({
                            feature: sanitize(feature.name),
                            scenario: sanitize(scenario.name),
                            step: sanitize(
                                item.name ||
                                item.keyword ||
                                "Hook"
                            ),
                            error,
                            locator: extractLocator(error),
                            operation: extractOperation(error),
                            classification
                        });
                    }
                }

                // Count Gherkin steps separately from hooks
                for (const step of steps) {
                    const status = step.result?.status;

                    if (status === "passed") {
                        passedSteps++;
                    } else if (status === "failed") {
                        failedSteps++;
                    } else if (status === "skipped") {
                        skippedSteps++;
                    } else {
                        otherSteps++;
                    }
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

        // ========================================
        // 7. EXECUTION SUMMARY
        // ========================================

        const overallStatus =
            totalScenarios > 0 &&
            passedScenarios === totalScenarios
                ? "PASSED"
                : failedScenarios > 0
                    ? "FAILED"
                    : "INCOMPLETE";

        const groups = groupFailures(failures);

        let output = `
========================================
AI QA EXECUTION SUMMARY
========================================

JSON Last Updated : ${timestamp(jsonUpdatedAt)}
Analysis Started  : ${timestamp(analysisStarted)}

Total Scenarios   : ${totalScenarios}
Passed Scenarios  : ${passedScenarios}
Failed Scenarios  : ${failedScenarios}
Incomplete        : ${incompleteScenarios}

Passed Steps      : ${passedSteps}
Failed Steps      : ${failedSteps}
Skipped Steps     : ${skippedSteps}
Other Steps       : ${otherSteps}

Overall Status    : ${overallStatus}
Common Failure Groups: ${groups.length}

========================================
`;

        // ========================================
        // 8. HANDLE SUCCESSFUL EXECUTIONS
        // ========================================

        if (failures.length === 0) {

            output += `
DEFECT ANALYSIS
========================================

No failed steps detected.

Root Cause:
Not applicable. No recorded failures.

Recommendations:
${incompleteScenarios > 0
    ? "Investigate incomplete scenarios and non-passing steps."
    : "No defect-specific corrective actions required."}

`;

        } else {

            // ========================================
            // 9. PREPARE GROUPED FAILURE REPORT
            // ========================================

            output += `
COMMON FAILURE ANALYSIS
========================================
`;

            const groupData = groups.map((group, index) => {
                const scenarios = [
                    ...new Set(group.scenarios)
                ];

                const details = `
Group ${index + 1}
----------------------------------------

Feature: ${group.feature}
Affected Scenarios: ${scenarios.length}

Locator: ${group.locator || "Not available"}
Operation: ${group.operation}

Rule-Based Classification:
${group.classification.category}

Classification Confidence:
${group.classification.confidence}

Evidence-Based Reason:
${group.classification.reason}

Affected Scenarios:
${scenarios.map(s => "- " + s).join("\n")}

Sample Error:
${group.failures[0].error}

`;

                output += details;

                return {
                    groupId: index + 1,
                    feature: group.feature,
                    scenarios,
                    locator: group.locator,
                    operation: group.operation,
                    classification: group.classification,
                    sampleError: group.failures[0].error
                };
            });

            // ========================================
            // 10. OLLAMA ROOT CAUSE ANALYSIS
            // ========================================

            console.log(
                `Found ${groups.length} common failure group(s).`
            );

            console.log("Analyzing failures using Ollama...");

            const response = await ollama.chat({
                model: MODEL,
                messages: [
                    {
                        role: "system",
                        content: `
You are a senior Playwright and Cucumber QA
failure-triage assistant.

Your responsibility is to explain failures
using only the evidence provided.

IMPORTANT CLASSIFICATION RULES:

1. The rule-based classification supplied by
   JavaScript is authoritative for the report.

2. Do not override the rule-based classification.

3. You may suggest possible causes, but clearly
   label them as hypotheses.

4. A Playwright locator timeout does NOT prove
   a network or environment failure.

5. Classify network problems only when explicit
   connectivity evidence exists, such as:
   - ECONNREFUSED
   - ENOTFOUND
   - net::ERR_CONNECTION_REFUSED
   - net::ERR_NAME_NOT_RESOLVED

6. For locator timeouts, investigate:
   - Incorrect locator
   - Changed DOM structure
   - Incorrect page navigation
   - Element not rendered
   - Authentication failure

7. If multiple scenarios fail using the same
   locator, identify a possible shared issue.

8. Do not invent application defects,
   database failures or network problems.

9. Do not recommend increasing timeouts
   unless evidence shows slow element rendering.

10. Do not treat skipped steps as failures.

11. If evidence is insufficient, state:
    Root cause not confirmed.

12. Never reproduce passwords, tokens,
    credentials or other sensitive information.

For EACH failure group provide:

1. Confirmed Classification
   (copy the supplied rule-based category)

2. Classification Confidence
   (copy the supplied confidence)

3. Confirmed Evidence

4. Possible Root Cause

5. Recommended Corrective Actions

6. Additional Evidence Required

Keep the analysis concise, technical
and actionable.

Do not change the supplied classification.
`
                    },
                    {
                        role: "user",
                        content: JSON.stringify(groupData, null, 2)
                    }
                ]
            });

            // The authoritative classification remains
            // in the JavaScript-generated section.
            // Ollama provides supplementary analysis only.

            output += `
AI ROOT CAUSE INVESTIGATION
========================================

The classifications above are determined
by rule-based JavaScript logic.

The following AI analysis provides hypotheses
and investigation recommendations only.

${sanitize(response.message.content)}

`;
        }

        // ========================================
        // 11. ADD COMPLETION TIMESTAMP
        // ========================================

        output += `
========================================
Analysis Completed: ${timestamp()}
========================================
`;

        // ========================================
        // 12. SAVE REPORT
        // ========================================

        fs.mkdirSync(
            path.dirname(outputPath),
            { recursive: true }
        );

        fs.writeFileSync(
            outputPath,
            output,
            "utf8"
        );

        console.log(output);

        console.log(
            "Report saved to:",
            outputPath
        );

    } catch (error) {
        console.error(
            "Defect analysis failed:",
            error.message
        );

        process.exitCode = 1;
    }
}

// Execute the agent
defectAnalysis();