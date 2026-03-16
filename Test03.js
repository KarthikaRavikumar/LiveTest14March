/*Given a raw Playwright error message string, write a function that trims extra spaces,
converts the message to lowercase, collapses multiple spaces into a single space, and prints a category.
Use `TIMEOUT` if the normalized message contains `"timeout"`, `LOCATOR` if it contains `"locator"`, otherwise
`GENERAL`.*/

function categorizeErrorMessage(rawMessage) {
    // Step 1: Trim leading/trailing spaces
    // Step 2: Convert to lowercase
    // Step 3: Collapse multiple spaces into a single space
    const normalized = rawMessage.trim().toLowerCase().replace(/\s+/g, ' ');

    // Step 4: Determine category (TIMEOUT takes priority over LOCATOR)
    let category;
    if (normalized.includes("timeout")) {
        category = "TIMEOUT";
    } else if (normalized.includes("locator")) {
        category = "LOCATOR";
    } else {
        category = "GENERAL";
    }

    console.log(`Normalized: ${normalized}`);
    console.log(`Category  : ${category}`);
}

// Test Case 1: Contains both "locator" and "timeout" → TIMEOUT takes priority
console.log("--- Test Case 1: Locator + Timeout (TIMEOUT wins) ---");
categorizeErrorMessage("  Locator   not found  after   TIMEOUT  ");

// Test Case 2: Contains only "locator"
console.log("\n--- Test Case 2: Locator only ---");
categorizeErrorMessage("   LOCATOR   could not be resolved  ");

// Test Case 3: Contains only "timeout"
console.log("\n--- Test Case 3: Timeout only ---");
categorizeErrorMessage("   Page  TIMEOUT   exceeded 30000ms   ");

// Test Case 4: Neither locator nor timeout → GENERAL
console.log("\n--- Test Case 4: General error ---");
categorizeErrorMessage("   Unexpected   error   occurred  during test  ");
