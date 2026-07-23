# Bite Log — proof the gates fail on purpose

A gate that has never failed is a decoration (contract R11, minted by L-004). Every new or changed gate class gets a same-day fail → restore → pass proof against the real files, recorded here. Narrated proof is not proof; this file is the artifact, and the core gate checks it exists with dated entries.

Entry format: `## YYYY-MM-DD — <gate class>` with **Planted**, **Command**, **Observed**, **Restored** fields.

---

## 2026-07-21 — Ledger future-date check

- **Planted:** all ledger dates rewritten to 2027-01-01 in the live LEDGER.md
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; both entries flagged with the R7 message ("dates come from the clock, not inference")
- **Restored:** file restored from backup; clean run green

## 2026-07-21 — Ledger required-fields check

- **Planted:** the `**Fix:**` field deleted from L-001
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; "L-001: missing or empty field 'Fix'"
- **Restored:** file restored; clean run green

## 2026-07-21 — Placeholder scan (instance files)

- **Planted:** a literal placeholder value appended to STATUS.md
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; placeholder flagged with the L-001 message. Note: the scan's own first clean run also failed legitimately on the ledger's quoted defect string — that mention-vs-use flaw became ledger L-003 and the role-based exemption; the scan was re-verified to bite after the fix
- **Restored:** file restored; clean run green

## 2026-07-22 — Placeholder scan extended to new public files

- **Planted:** a literal placeholder value appended to CREDENTIALS.md, newly added to the scan list
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; CREDENTIALS.md flagged
- **Restored:** file restored; clean run green

## 2026-07-22 — Attribution footer check (core v0.2.0, contract R13)

- **Planted:** every b.akery reference stripped from the live STANDING-CONTRACT.md, no exception recorded in config
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; "no b.akery attribution line and no recorded exception (R13)"
- **Restored:** contract restored from backup; clean run green

## 2026-07-22 — Bite-log field check (core v0.2.0, contract R11)

- **Planted:** all `Restored` fields deleted from this file
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; "entries missing 'Restored' field" — the bite log bit itself
- **Restored:** file restored from backup; clean run green

## 2026-07-22 — Manual-mode expiry (core v0.2.0, contract R11)

- **Planted:** ENFORCEMENT.md state flipped to temporary-manual while a package.json shipping-path hint was created
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; "manual mode expired; wire the gate into the canonical command (L-004)"
- **Restored:** state and file system restored; clean run green

## 2026-07-22 — Ruling entry format, three classes (core v0.3.0, DR-005 seeded-corpus proof)

- **Planted:** against a seeded valid RULINGS.md fixture (green on first run, satisfying the frozen-format acceptance criterion): a future date; the verbatim quote stripped from "Owner said"; the Card field flipped to disagree with its enclosing section header
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1 on each plant, each with its own named failure — future date, missing verbatim quote, moved-or-misfiled entry
- **Restored:** each plant reverted between runs; fixture deleted after the proof (a seeded corpus is a test, not history); clean run green

## 2026-07-22 — Lineage manifest check (core v0.3.0, DR-005)

- **Planted:** an unregistered card directory (`skills/phantom-card`) created outside the lineage manifest
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1; "card not in the lineage manifest — unregistered kit change or unnamed local invention"
- **Restored:** directory removed; clean run green

## 2026-07-23 — Six classes previously unproven (L-010): contract structure, cross-references, duplicate ids, required files, STATUS vocabulary, instruments

- **Planted:** in sequence against the live files, restoring between each: the `## Rules` header renamed; a phantom `Contract R99` reference appended to the ledger; a duplicate `L-001` entry appended; STANDING-CONTRACT.md moved aside; a `maybe` status row appended; an instrument file moved aside
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1 on every plant, each with its own named failure — missing Rules section, phantom reference named, duplicate id named, file missing, "status 'maybe' is not receiver vocabulary", instrument file missing
- **Restored:** each plant reverted from backup; clean run green after every restoration

## 2026-07-23 — Three new classes in core v0.3.1 (L-010): enforcement-version assertion, per-entry bite-log fields, lineage-required-with-cards

- **Planted:** the enforcement matrix's version string set to 0.2.0 against a 0.3.1 core; a `Restored` field deleted from a single bite entry; LINEAGE.md moved aside while cards were installed
- **Command:** `node gates/validate.mjs`
- **Observed:** exit 1 on each, with the entry or file named. Bonus catch: the version assertion's first clean run failed on its own author's regex, which greedily captured the sentence's trailing period and declared "0.3.1." unequal to "0.3.1" — the check's first catch was itself, in the L-003 tradition; regex corrected and re-proven
- **Restored:** all reverted; final clean run green at core v0.3.1
