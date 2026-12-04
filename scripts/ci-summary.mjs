import fs from "node:fs";
import path from "node:path";

const reportPath = path.resolve("test-results/results.json");
const summaryPath = process.env.GITHUB_STEP_SUMMARY;

if (!summaryPath) {
  console.log("GITHUB_STEP_SUMMARY is not available; skipping workflow summary.");
  process.exit(0);
}

if (!fs.existsSync(reportPath)) {
  fs.appendFileSync(summaryPath, [
    "## API Automation Results",
    "",
    "> Playwright JSON report was not generated. Check the test step logs.",
    ""
  ].join("\n"));
  process.exit(0);
}

const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
const stats = report.stats ?? {};
const expected = Number(stats.expected ?? 0);
const unexpected = Number(stats.unexpected ?? 0);
const flaky = Number(stats.flaky ?? 0);
const skipped = Number(stats.skipped ?? 0);
const total = expected + unexpected + flaky + skipped;
const durationSeconds = (Number(stats.duration ?? 0) / 1000).toFixed(2);
const status = unexpected === 0 ? "PASSED" : "FAILED";

const rows = [
  "## API Automation Results",
  "",
  `**Overall status: ${status}**`,
  "",
  "| Metric | Result |",
  "|---|---:|",
  `| Total tests | ${total} |`,
  `| Passed | ${expected} |`,
  `| Failed | ${unexpected} |`,
  `| Flaky | ${flaky} |`,
  `| Skipped | ${skipped} |`,
  `| Duration | ${durationSeconds}s |`,
  "",
  `- **Node.js:** ${process.version}`,
  `- **Workflow:** ${process.env.GITHUB_WORKFLOW ?? "API Automation"}`,
  `- **Run:** ${process.env.GITHUB_SERVER_URL ?? "https://github.com"}/${process.env.GITHUB_REPOSITORY ?? ""}/actions/runs/${process.env.GITHUB_RUN_ID ?? ""}`,
  ""
];

fs.appendFileSync(summaryPath, rows.join("\n"));
console.log("Published Playwright results to the GitHub Actions job summary.");
