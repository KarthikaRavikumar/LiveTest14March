/*You have an array of all supported browsers and another array of 
temporarily blocked browsers. Write a function that returns the runnable browsers, 
the blocked browsers, and a printable execution plan string such as 
`"Run on: chromium, webkit | Skip: firefox"`.*/

function getExecutionPlan(supportedBrowsers, blockedBrowsers) {
    const runnableBrowsers = supportedBrowsers.filter(browser => !blockedBrowsers.includes(browser));
    const skippedBrowsers = supportedBrowsers.filter(browser => blockedBrowsers.includes(browser));
    const executionPlan = `Run on: ${runnableBrowsers.join(", ")} | Skip: ${skippedBrowsers.join(", ")}`;
    return { runnableBrowsers, skippedBrowsers, executionPlan };
}

const supportedBrowsers = ["chromium", "firefox", "webkit"];
const blockedBrowsers = ["firefox"];

const result = getExecutionPlan(supportedBrowsers, blockedBrowsers);
console.log(result);