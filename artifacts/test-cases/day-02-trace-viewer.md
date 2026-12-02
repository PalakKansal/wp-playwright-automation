# Day 2 — Playwright Trace Viewer

## Project
WordPress E2E Practice

## Objective
Learn how to record, locate, and inspect Playwright traces to debug test execution.

## Application Under Test
- **Homepage:** `http://e2e-test.local/`
- **Test file:** `tests/homepage.spec.ts`

## Test Scenarios

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC-D02-01 | Run Playwright tests with tracing enabled | Tests execute with trace recording enabled |
| TC-D02-02 | Locate the generated trace file | The trace ZIP file can be located in the test results |
| TC-D02-03 | Open a trace using Trace Viewer | The recorded test execution can be inspected |
| TC-D02-04 | Inspect the execution timeline | The sequence of test actions is visible |
| TC-D02-05 | Inspect DOM snapshots | The page structure can be reviewed at different points in execution |

## Commands Used

Run tests with tracing enabled:

```bash
npx playwright test --trace on
```

Locate trace files:

```bash
find test-results -name "trace.zip"
```

Open a trace using the actual path returned by the previous command:

```bash
npx playwright show-trace "path/to/trace.zip"
```

Replace `path/to/trace.zip` with the real path to the generated trace file.

## Execution Record

- **Status:** Learning exercise completed
- **Test execution:** Trace-enabled Playwright run performed
- **Trace inspection:** Practised opening and inspecting a trace
- **Actual test result:** Refer to the recorded Playwright test output

## Key Learnings

- The Trace Viewer helps investigate what happened during test execution.
- The timeline shows the sequence of recorded actions.
- DOM snapshots help inspect the page structure at a particular point in time.
- Trace files are useful when investigating failed tests and unexpected behavior.

## Evidence

- Trace ZIP file: Generated under `test-results` when tracing is recorded.
- Trace Viewer: Opened using the Playwright CLI.
- Screenshots: Add if saved separately.

## Notes

Trace files may contain page content and other debugging information. Review them before sharing outside the project.
