#!/usr/bin/env node
// b.akery KIT gate — this repository's own profile of the core (contract R12).
// It is also the worked example of the rule it enforces: project checks EXTEND
// the versioned core, they never replace it. Run from the kit root:
//   node gates/validate.mjs
// Exit 0 = a passing command proves the promises encoded in the contract.

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { runCoreChecks, CORE_VERSION } from "./core.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

// ---- core checks (versioned, additive — never edited, only configured) ----
const failures = runCoreChecks(ROOT, {
  instanceFiles: ["README.md", "STATUS.md", "CREDENTIALS.md", "INSTALL.md"],
  renderLogException:
    "prose repository — render-and-look applies to rendered surfaces; the kit's public page gets its own log at launch",
});

// ---- kit-only checks below: this repo's project profile ----

// STATUS.md speaks only receiver vocabulary (contract R3)
const ALLOWED_STATUS = new Set(["shipped", "in-progress", "private", "not planned"]); // exactly contract R3 — no quiet extras (L-010)
const status = existsSync(join(ROOT, "STATUS.md")) ? readFileSync(join(ROOT, "STATUS.md"), "utf8") : null;
if (!status) failures.push("STATUS.md: file missing");
else {
  const rows = status.split("\n").filter((l) => /^\|/.test(l)).slice(2);
  for (const row of rows) {
    const cells = row.split("|").map((c) => c.trim());
    if (cells.length < 3 || !cells[2]) continue;
    if (!ALLOWED_STATUS.has(cells[2])) failures.push(`STATUS.md: status '${cells[2]}' is not receiver vocabulary`);
  }
}

// pre-registered instruments are present
for (const f of ["instruments/retirement-rule.md", "instruments/exposure-floor.md", "instruments/hosted-requests.md"]) {
  if (!existsSync(join(ROOT, f))) failures.push(`${f}: file missing`);
}

// ---- verdict ----
if (failures.length) {
  console.error(`GATE FAILED (core v${CORE_VERSION}) — ${failures.length} problem(s):`);
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}
console.log(`gates: all checks passed (core v${CORE_VERSION} + kit profile)`);
