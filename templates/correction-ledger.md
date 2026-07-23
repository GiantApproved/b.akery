# Correction Ledger — template

The ledger is where escaped failures go to become permanent rules. An "escaped failure" is anything wrong that reached *you* — a wrong number on a page, a broken flow, a claim that overstated. The model will produce failures; that is priced in. What the ledger refuses is the same failure twice.

This file is the compounding asset. Templates and prompts are copyable by anyone; a ledger full of your system's real scars, each welded to a rule and a gate, is history nobody can fork.

**How to use:** copy to your project root as `LEDGER.md`. When a failure escapes, write the entry **before** the fix — the rule outlives the bug, and writing it first keeps the fix honest. Entries are append-only: never deleted, only superseded (strike through, link the successor).

---

## Entry format

```markdown
## L-<n> — <one-line name of the failure>

- **Date:** <YYYY-MM-DD, from the system clock — never inferred>
- **Found by:** <who or what caught it — a person, a gate, a customer>
- **Failure:** <what actually happened, concretely — what was wrong, where, and what a reader/user would have experienced>
- **Standing rule:** <the rule that makes this failure class non-recurring — added to the standing contract, linked back here>
- **Gate:** <the mechanical check that now blocks it — or "procedural (not yet mechanized)" with the candidate check named>
- **Fix:** <what was done to this instance>
```

## Rules for the ledger

- **The entry precedes the fix.** A fix without a rule is a patch; the failure will be back wearing different clothes.
- **Real failures only.** Hypotheticals go in tests, not the ledger. An inflated ledger is self-flattery with extra steps.
- **"Gate: procedural" is honest but temporary.** A rule with no mechanical check depends on memory, and memory is what failed. Track un-mechanized rules; mechanize the recurring ones first.
- **Recurrence is a system defect.** If a failure class repeats after its rule exists, the entry for the recurrence names what broke: the rule, the gate, or the discipline. That entry is the most valuable one in the file.

---

<sub>Maintained with the **b.akery** method — b.akery.org.</sub>
