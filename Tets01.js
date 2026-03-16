/**
 * You receive an array of Playwright step result objects in the format `{ name, status, durationMs }`,
 * where status can be "passed", "failed", or "skipped". Write a JavaScript function that prints
 * a summary report with total steps, passed count, failed count, skipped count, total duration, and a
 * comma-separated list of failed step names.
 **/

function generateSummaryReport(steps) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let totalDuration = 0;
    const failedStepNames = [];

    for (const step of steps) {
        totalDuration += step.durationMs;

        if (step.status === "passed") {
            passed++;
        } else if (step.status === "failed") {
            failed++;
            failedStepNames.push(step.name);
        } else if (step.status === "skipped") {
            skipped++;
        }
    }

    console.log('========Playwright Test Summary=========');
    console.log(`Total Steps    : ${steps.length}`);
    console.log(`Passed         : ${passed}`);
    console.log(`Failed         : ${failed}`);
    console.log(`Skipped        : ${skipped}`);
    console.log(`Total Duration : ${totalDuration} ms`);
    console.log(`Failed Steps   : ${failedStepNames.length > 0 ? failedStepNames.join(", ") : "None"}`);
    console.log("========================================");
}

// Test Case 1: Mix of passed, failed, and skipped steps
console.log("\n--- Test Case 1: Mixed Results ---");
const steps1 = [
    { name: "Launch browser", status: "passed", durationMs: 300 },
    { name: "Navigate to login page", status: "passed", durationMs: 450 },
    { name: "Enter username", status: "passed", durationMs: 120 },
    { name: "Enter password", status: "failed", durationMs: 110 },
    { name: "Click login button", status: "failed", durationMs: 200 },
    { name: "Verify dashboard", status: "skipped", durationMs: 0 },
    { name: "Logout", status: "skipped", durationMs: 0 },
];
generateSummaryReport(steps1);

// Test Case 2: All steps passed
console.log("\n--- Test Case 2: All Passed ---");
const steps2 = [
    { name: "Open homepage", status: "passed", durationMs: 500 },
    { name: "Search product", status: "passed", durationMs: 300 },
    { name: "Add to cart", status: "passed", durationMs: 250 },
    { name: "Checkout", status: "passed", durationMs: 400 },
];
generateSummaryReport(steps2);

// Test Case 3: All steps failed
console.log("\n--- Test Case 3: All Failed ---");
const steps3 = [
    { name: "Load app", status: "failed", durationMs: 100 },
    { name: "Authenticate", status: "failed", durationMs: 200 },
    { name: "Submit form", status: "failed", durationMs: 150 },
];
generateSummaryReport(steps3);

// Test Case 4: Empty array
console.log("\n--- Test Case 4: Empty Steps Array ---");
generateSummaryReport([]);
