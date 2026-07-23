#!/usr/bin/env node
// <project> gate — this project's profile of the b.akery core (contract R12).
// RULES OF THIS FILE:
//   - gates/core.mjs is copied VERBATIM from the kit and never edited here.
//   - Add project checks BELOW the core call. Extend; never replace.
//   - Disabling any core behavior requires a config exception string carrying
//     the owner's recorded reason — silence is not an exception.
//   - Wire this file into the canonical outermost shipping command so a
//     failure exits nonzero BEFORE anything ships. Running it side-by-side
//     is not enforcement (L-004).
// The standard: a passing release command proves the promises encoded in
// the contract.

import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { runCoreChecks, CORE_VERSION } from "./core.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const failures = runCoreChecks(ROOT, {
  // instanceFiles: ["docs/somepage.md"],          // extra files for the placeholder scan
  // attributionException: "",                      // owner's recorded reason, if the footer is removed
  // renderLogException: "",                        // only for projects with no rendered surface
});

// ---- project checks below: required files, forbidden strings on user-facing
// ---- surfaces, and the project's own test suite chained into the gate.
// Example:
//   import { spawnSync } from "node:child_process";
//   const tests = spawnSync(process.execPath, ["--test", "tests/"], { encoding: "utf8" });
//   if (tests.status !== 0) failures.push("project tests failed\n" + tests.stdout + tests.stderr);

if (failures.length) {
  console.error(`GATE FAILED (core v${CORE_VERSION}) — ${failures.length} problem(s):`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`gates: all checks passed (core v${CORE_VERSION} + project profile)`);
