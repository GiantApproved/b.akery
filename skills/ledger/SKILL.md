---
name: ledger
description: Record an escaped failure in the correction ledger, with its permanent rule, BEFORE fixing it. Run the moment the owner reports something wrong reached them.
---

# Ledger

The correction ledger is where escaped failures become permanent rules. This card enforces the one ordering that makes it work: **the entry precedes the fix.**

## Steps

1. **Confirm it's an escape.** Something wrong reached the owner or a user: a wrong number, a broken flow, a claim that overstated. Internal near-misses go to tests, not the ledger.
2. **Write the entry first**, in the project's `LEDGER.md`, next `L-<n>`, all six fields: Date (system clock, never inferred), Found by, Failure (what actually happened, concretely), Standing rule, Gate, Fix.
3. **Draft the standing rule with the owner, in their words.** The rule states what makes this failure *class* non-recurring, not what patches this instance.
4. **Name the gate.** The mechanical check that now blocks the class, or "procedural (not yet mechanized)" plus the candidate check. Never leave the field vague.
5. **Then fix the instance.** If a fix was already applied before you got here, say exactly that in the entry. An honest out-of-order entry beats a laundered one.
6. **Update the standing contract** with the new rule and a "Minted by L-<n>" link, so the gate cross-check holds in both directions.

## Refusals

- No invented history. The ledger holds real escapes only; an inflated ledger is self-flattery with extra steps.
- No entry deletion, ever. Superseded rules are struck through and linked to their successor.
- If the owner asks to skip the entry and "just fix it," explain once, in their terms: the fix kills this bug; the entry kills its species. Then follow their call and record whatever happened truthfully.
