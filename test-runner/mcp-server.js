#!/usr/bin/env node
/**
 * SB0 Clean Test Runner — MCP Server
 * 
 * Exposes test operations via Model Context Protocol so the AI agent
 * can run tests, view results, see failures, and get screenshots/videos.
 * 
 * Tools:
 *   - run_all_tests: Run the full Playwright test suite
 *   - run_test: Run a specific test file
 *   - get_results: Get the latest test results summary
 *   - get_failures: Get detailed failure info (error, screenshot path)
 *   - list_tests: List all available test files
 *   - get_coverage: Get feature coverage report
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { execSync, exec } from "child_process";
import { readFileSync, existsSync, readdirSync } from "fs";
import { join, resolve } from "path";

const PROJECT_ROOT = resolve(join(import.meta.dirname, ".."));
const TEST_DIR = join(PROJECT_ROOT, "tests");
const RESULTS_DIR = join(PROJECT_ROOT, "test-results");

// ─── MCP Server Setup ─────────────────────────────────────────────
const server = new Server(
  { name: "sb0-clean-test-runner", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// ─── Tools ────────────────────────────────────────────────────────
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "run_all_tests",
      description: "Run the full Playwright test suite. Returns pass/fail summary with details.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "run_test",
      description: "Run a specific test file by name (e.g., 'demo-01-landing')",
      inputSchema: {
        type: "object",
        properties: {
          testName: { type: "string", description: "Test file name (without .spec.ts)" },
        },
        required: ["testName"],
      },
    },
    {
      name: "get_results",
      description: "Get the latest test results summary from the last run",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "get_failures",
      description: "Get detailed failure information including errors and screenshot paths",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "list_tests",
      description: "List all available test files with descriptions",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "get_coverage",
      description: "Get the feature coverage report showing what's tested and what's missing",
      inputSchema: { type: "object", properties: {} },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "run_all_tests":
      return runAllTests();
    case "run_test":
      return runSingleTest(args.testName);
    case "get_results":
      return getResults();
    case "get_failures":
      return getFailures();
    case "list_tests":
      return listTests();
    case "get_coverage":
      return getCoverage();
    default:
      return { content: [{ type: "text", text: `Unknown tool: ${name}` }] };
  }
});

// ─── Tool Implementations ─────────────────────────────────────────
async function runAllTests() {
  try {
    const output = execSync(
      "bunx playwright test --reporter=json",
      { cwd: PROJECT_ROOT, timeout: 600000, encoding: "utf-8", stdio: ["pipe", "pipe", "pipe"] }
    );
    const results = JSON.parse(output);
    return formatResults(results);
  } catch (err) {
    // Playwright exits with code 1 on failures but still outputs JSON
    if (err.stdout) {
      try {
        const results = JSON.parse(err.stdout);
        return formatResults(results);
      } catch {}
    }
    return { content: [{ type: "text", text: `Test run error: ${err.message}\n\nStderr: ${err.stderr?.substring(0, 1000)}` }] };
  }
}

async function runSingleTest(testName) {
  try {
    const output = execSync(
      `bunx playwright test ${testName} --reporter=json`,
      { cwd: PROJECT_ROOT, timeout: 120000, encoding: "utf-8", stdio: ["pipe", "pipe", "pipe"] }
    );
    const results = JSON.parse(output);
    return formatResults(results);
  } catch (err) {
    if (err.stdout) {
      try {
        const results = JSON.parse(err.stdout);
        return formatResults(results);
      } catch {}
    }
    return { content: [{ type: "text", text: `Test error: ${err.message}` }] };
  }
}

function formatResults(results) {
  const suites = results.suites || [];
  const summary = {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    duration: results.stats?.duration || 0,
    tests: [],
  };

  function processSpecs(specs, suiteName) {
    for (const spec of specs) {
      for (const test of spec.tests || []) {
        for (const result of test.results || []) {
          summary.total++;
          if (result.status === "passed") summary.passed++;
          else if (result.status === "failed") summary.failed++;
          else summary.skipped++;

          summary.tests.push({
            name: `${suiteName} > ${spec.title}`,
            status: result.status,
            duration: result.duration,
            error: result.error?.message?.substring(0, 300) || null,
          });
        }
      }
    }
  }

  for (const suite of suites) {
    processSpecs(suite.specs || [], suite.title || "");
    for (const sub of suite.suites || []) {
      processSpecs(sub.specs || [], sub.title || "");
    }
  }

  const text = [
    `## Test Results`,
    ``,
    `**${summary.passed}/${summary.total} passed** | ${summary.failed} failed | ${Math.round(summary.duration / 1000)}s`,
    ``,
    ...summary.tests.map((t) => `${t.status === "passed" ? "✅" : "❌"} ${t.name} (${Math.round(t.duration / 1000)}s)${t.error ? `\n   Error: ${t.error}` : ""}`),
  ].join("\n");

  return { content: [{ type: "text", text }] };
}

async function getResults() {
  // Check if HTML report exists
  const reportPath = join(PROJECT_ROOT, "playwright-report", "index.html");
  if (existsSync(reportPath)) {
    return { content: [{ type: "text", text: `HTML report available at: ${reportPath}\nRun 'bunx playwright show-report' to view.` }] };
  }
  return { content: [{ type: "text", text: "No results found. Run tests first with run_all_tests." }] };
}

async function getFailures() {
  if (!existsSync(RESULTS_DIR)) {
    return { content: [{ type: "text", text: "No test results directory found. Run tests first." }] };
  }

  const dirs = readdirSync(RESULTS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const failures = [];
  for (const dir of dirs) {
    const errorFile = join(RESULTS_DIR, dir, "error-context.md");
    if (existsSync(errorFile)) {
      const content = readFileSync(errorFile, "utf-8");
      failures.push({ test: dir, error: content.substring(0, 500) });
    }
  }

  if (failures.length === 0) {
    return { content: [{ type: "text", text: "No failures found. All tests may have passed." }] };
  }

  const text = failures.map((f) => `### ${f.test}\n${f.error}`).join("\n\n---\n\n");
  return { content: [{ type: "text", text: `## ${failures.length} Failures\n\n${text}` }] };
}

async function listTests() {
  const files = readdirSync(TEST_DIR)
    .filter((f) => f.endsWith(".spec.ts"))
    .sort();

  const text = files.map((f) => {
    const content = readFileSync(join(TEST_DIR, f), "utf-8");
    const desc = content.match(/\* (.+)/)?.[1] || "";
    return `- **${f.replace(".spec.ts", "")}**: ${desc}`;
  }).join("\n");

  return { content: [{ type: "text", text: `## Available Tests (${files.length})\n\n${text}` }] };
}

async function getCoverage() {
  const text = `## Feature Coverage Report

### Customer Features (7)
| Feature | Status |
|---------|--------|
| Landing page | ✅ Tested |
| Leonardo page | ✅ Tested |
| Property selection (general) | ⚠️ Partial |
| Property selection (Leonardo) | ⚠️ Partial |
| Service/package selection | ❌ Missing |
| Schedule selection | ❌ Missing |
| Checkout + coupons | ❌ Missing |

### Booking Flow (7)
| Feature | Status |
|---------|--------|
| 3D map loads | ✅ Tested |
| Map no MIME errors | ✅ Tested |
| Service step | ❌ Missing |
| Schedule validation | ❌ Missing |
| Coupon codes | ❌ Missing |
| Room-based pricing | ❌ Missing |
| SB0Pay redirect | ❌ Missing |

### Admin Backoffice (7)
| Feature | Status |
|---------|--------|
| Dashboard KPIs | ✅ Tested |
| Bookings table + panel | ✅ Tested |
| Employee management | ✅ Tested |
| Calendar/dispatch | ✅ Tested |
| Service tracking | ✅ Tested |
| Settings catalogue | ✅ Tested |
| Admin login | ❌ Missing |

### Legal & Integration (8)
| Feature | Status |
|---------|--------|
| Privacy policy | ❌ Missing |
| Terms of service | ❌ Missing |
| Cookie consent | ❌ Missing |
| Accessibility widget | ❌ Missing |
| Firebase Auth | ❌ Missing |
| Firestore writes | ❌ Missing |
| Webhook | ❌ Missing |
| Account page (auth) | ⚠️ Partial |

### Summary: ~48% coverage (14/29 features)`;

  return { content: [{ type: "text", text }] };
}

// ─── Start Server ─────────────────────────────────────────────────
const transport = new StdioServerTransport();
await server.connect(transport);
