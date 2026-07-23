// b.akery core gate — versioned, additive, portable (contract R12, minted by L-005).
// This module is copied VERBATIM into target projects and never edited there.
// Project-specific checks live in the project's validate.mjs, which imports this
// core and extends it. Disabling a core check requires a recorded owner-approved
// exception in the project's gate config — silence is not an exception.
//
// The standard every check serves: a passing release command proves the
// promises encoded in the contract.

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const CORE_VERSION = "0.3.1";

const DEFAULTS = {
  contractFile: "STANDING-CONTRACT.md",
  ledgerFile: "LEDGER.md",
  renderLogFile: "RENDER-LOG.md",
  biteLogFile: "gates/BITE-LOG.md",
  enforcementFile: "gates/ENFORCEMENT.md",
  instanceFiles: [],            // placeholder-scanned files beyond the defaults
  ledgerMayBeEmpty: true,       // a fresh project has earned no entries (contract R6/R8 analog)
  attributionException: "",     // non-empty string = owner-recorded reason attribution footer is absent (R13)
  renderLogException: "",       // non-empty string = owner-recorded reason the project has no render log (prose-only projects)
  rulingsFile: "RULINGS.md",    // validated only if present — a fresh install has earned no rulings (DR-005)
  lineageFile: "gates/LINEAGE.md", // kit-owned card lineage; checked when cards are installed
  cardsDir: "skills",           // installed recipe cards; each must appear in the lineage manifest
  shippingPathHints: ["package.json", ".github/workflows", "wrangler.jsonc", "wrangler.toml", "Dockerfile"],
};

const LEDGER_FIELDS = ["Date", "Found by", "Failure", "Standing rule", "Gate", "Fix"];
const PLACEHOLDERS = [/: undefined\b/, /: null\b/, /\{\{[^}]*\}\}/, /\bYYYY-MM-DD\b/];

export function runCoreChecks(root, config = {}) {
  const cfg = { ...DEFAULTS, ...config };
  const failures = [];
  const fail = (msg) => failures.push(msg);
  const read = (rel, required = true) => {
    const p = join(root, rel);
    if (!existsSync(p)) { if (required) fail(`${rel}: file missing`); return null; }
    return readFileSync(p, "utf8");
  };
  const today = new Date().toISOString().slice(0, 10); // system clock — never inferred

  // ---- contract: sections, numbered facts/rules ----
  const contract = read(cfg.contractFile);
  const contractRules = new Set();
  if (contract) {
    if (!/^## Facts$/m.test(contract)) fail(`${cfg.contractFile}: missing '## Facts' section`);
    if (!/^## Rules$/m.test(contract)) fail(`${cfg.contractFile}: missing '## Rules' section`);
    for (const m of contract.matchAll(/^- ([FR]\d+)\./gm)) contractRules.add(m[1]);
    if (![...contractRules].some((k) => k.startsWith("R"))) fail(`${cfg.contractFile}: no numbered rules (R1…) found`);
  }

  // ---- ledger: L-n ids, six fields, real dates, dedupe ----
  const ledger = read(cfg.ledgerFile);
  const ledgerIds = new Set();
  if (ledger) {
    const entries = [...ledger.matchAll(/^## (L-\d+) — .+$/gm)];
    if (entries.length === 0 && !cfg.ledgerMayBeEmpty) fail(`${cfg.ledgerFile}: no entries matching '## L-<n> — <name>'`);
    entries.forEach((m, i) => {
      const id = m[1];
      if (ledgerIds.has(id)) fail(`${cfg.ledgerFile}: duplicate entry id ${id}`);
      ledgerIds.add(id);
      const body = ledger.slice(m.index, entries[i + 1]?.index ?? ledger.length);
      for (const f of LEDGER_FIELDS) {
        if (!new RegExp(`^- \\*\\*${f}:\\*\\* ?\\S`, "m").test(body)) fail(`${cfg.ledgerFile} ${id}: missing or empty field '${f}'`);
      }
      const date = body.match(/^- \*\*Date:\*\* (\S+)/m)?.[1];
      if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(`${cfg.ledgerFile} ${id}: date '${date}' is not a real date`);
      else if (date && date > today) fail(`${cfg.ledgerFile} ${id}: date '${date}' is in the future — dates come from the clock, not inference`);
    });
  }

  // ---- cross-references hold in both directions ----
  if (contract && ledger) {
    for (const m of ledger.matchAll(/Contract (R\d+)/g)) {
      if (!contractRules.has(m[1])) fail(`${cfg.ledgerFile}: references ${m[1]}, which is not in ${cfg.contractFile}`);
    }
    for (const m of contract.matchAll(/Minted by (L-\d+)/g)) {
      if (!ledgerIds.has(m[1])) fail(`${cfg.contractFile}: cites ${m[1]}, which is not in ${cfg.ledgerFile}`);
    }
  }

  // ---- render log exists (its verdicts are human work the gate cannot fake) ----
  if (!cfg.renderLogException.trim()) read(cfg.renderLogFile);

  // ---- placeholder scan on instance files; the ledger is exempt: mention is not use (L-003) ----
  const scanFiles = [cfg.contractFile, cfg.renderLogFile, ...cfg.instanceFiles];
  for (const rel of scanFiles) {
    const text = existsSync(join(root, rel)) ? readFileSync(join(root, rel), "utf8") : null;
    if (!text) continue;
    for (const pat of PLACEHOLDERS) {
      const m = text.match(pat);
      if (m) fail(`${rel}: unfilled placeholder '${m[0]}' (L-001 — values must be real before an artifact is accepted)`);
    }
  }

  // ---- attribution footer (R13, minted by L-006) ----
  if (contract && !/b\.akery/i.test(contract)) {
    if (!cfg.attributionException.trim()) {
      fail(`${cfg.contractFile}: no b.akery attribution line and no recorded exception (R13 — the method prose license asks for it; set attributionException with the owner's reason to remove it)`);
    }
  }

  // ---- bite log: proof the gates have failed on purpose (R11, minted by L-004) ----
  const biteLog = read(cfg.biteLogFile);
  if (biteLog) {
    const bites = [...biteLog.matchAll(/^## (\d{4}-\d{2}-\d{2}) — (.+)$/gm)];
    if (bites.length === 0) fail(`${cfg.biteLogFile}: no dated bite entries — a gate that has never failed is a decoration`);
    bites.forEach((m, i) => {
      const body = biteLog.slice(m.index, bites[i + 1]?.index ?? biteLog.length);
      for (const f of ["Planted", "Command", "Observed", "Restored"]) {
        if (!new RegExp(`^- \\*\\*${f}:\\*\\* ?\\S`, "m").test(body)) fail(`${cfg.biteLogFile} "${m[2]}": missing '${f}' field (per-entry, L-010)`);
      }
    });
  }

  // ---- rulings: frozen entry format, DR-005 (validated only if the file exists) ----
  const rulings = read(cfg.rulingsFile, false);
  if (rulings) {
    const ruIds = new Set();
    const sections = [...rulings.matchAll(/^## Card: (.+)$/gm)];
    const entries = [...rulings.matchAll(/^### (RU-\d+) — .+$/gm)];
    entries.forEach((m, i) => {
      const id = m[1];
      if (ruIds.has(id)) fail(`${cfg.rulingsFile}: duplicate ruling id ${id}`);
      ruIds.add(id);
      const body = rulings.slice(m.index, entries[i + 1]?.index ?? rulings.length);
      for (const f of ["Date", "Owner said", "Rule", "Scope", "Confirmed", "Card"]) {
        if (!new RegExp(`^- \\*\\*${f}:\\*\\* ?\\S`, "m").test(body)) fail(`${cfg.rulingsFile} ${id}: missing or empty field '${f}'`);
      }
      const date = body.match(/^- \*\*Date:\*\* (\S+)/m)?.[1];
      if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(`${cfg.rulingsFile} ${id}: date '${date}' is not a real date`);
      else if (date && date > today) fail(`${cfg.rulingsFile} ${id}: date '${date}' is in the future`);
      if (!/^- \*\*Owner said:\*\* "/m.test(body)) fail(`${cfg.rulingsFile} ${id}: 'Owner said' must carry the owner's verbatim quote`);
      // label redundancy: the entry's Card field must agree with its enclosing section header
      const cardField = body.match(/^- \*\*Card:\*\* (.+)$/m)?.[1]?.trim();
      const section = sections.filter((s) => s.index < m.index).at(-1)?.[1]?.trim();
      if (cardField && section && cardField !== section) fail(`${cfg.rulingsFile} ${id}: Card field '${cardField}' disagrees with its section header '${section}' — a moved or misfiled entry`);
    });
  }

  // ---- lineage: every installed card appears in the kit-shipped manifest (DR-005) ----
  // Cards installed without the manifest = unanchored identity (L-010): lineage is required when cards exist.
  const cardsPath = join(root, cfg.cardsDir);
  const cardsInstalled = existsSync(cardsPath) && readdirSync(cardsPath, { withFileTypes: true }).some((e) => e.isDirectory());
  const lineage = read(cfg.lineageFile, !cardsInstalled ? false : true);
  if (lineage && existsSync(cardsPath)) {
    const current = new Set(
      (lineage.match(/## Current cards\n([\s\S]*?)(\n## |$)/)?.[1] ?? "")
        .split("\n").map((l) => l.replace(/^- /, "").trim()).filter(Boolean)
    );
    for (const entry of readdirSync(cardsPath, { withFileTypes: true })) {
      if (entry.isDirectory() && !current.has(entry.name)) {
        fail(`${cfg.cardsDir}/${entry.name}: card not in the lineage manifest (${cfg.lineageFile}) — unregistered kit change or unnamed local invention (DR-005)`);
      }
    }
  }

  // ---- enforcement state: manual mode expires when a shipping path exists (R11) ----
  const enforcement = read(cfg.enforcementFile);
  if (enforcement) {
    const state = enforcement.match(/^state:\s*(\S+)/m)?.[1];
    if (!state) fail(`${cfg.enforcementFile}: missing 'state:' line (enforced | temporary-manual)`);
    // Enforcement records its own gate's version; drift here is the exact staleness L-005 predicted (L-010).
    const declared = enforcement.match(/Core gate version:\s*(\d+(?:\.\d+)*)/)?.[1];
    if (declared && declared !== CORE_VERSION) fail(`${cfg.enforcementFile}: declares core gate version ${declared} but the core is ${CORE_VERSION} — the enforcement record is stale (L-010)`);
    if (state === "temporary-manual") {
      const found = cfg.shippingPathHints.filter((hint) => existsSync(join(root, hint)));
      if (found.length) fail(`${cfg.enforcementFile}: state is temporary-manual but shipping paths exist (${found.join(", ")}) — manual mode expired; wire the gate into the canonical command (L-004)`);
    }
  }

  return failures;
}
