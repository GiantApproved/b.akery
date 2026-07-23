---
name: ship-check
description: The pre-release ritual. Run before anything user-facing ships. Nothing releases on a red gate, an unproven check, or an unlooked-at surface.
---

# Ship-check

A release is a claim that the work is verified. This card is the verification, in order, no skips.

## Steps

1. **Run the gates.** `node gates/validate.mjs` plus the project's build checks. Red means stop; the failure text says what to fix. A release on a red gate is never an option this card offers.
2. **Planted-error freshness.** Any gate added or changed since the last release gets a same-day bite test: plant a known-bad artifact of the class it catches, watch it fail loudly, restore, and record the proof in `gates/BITE-LOG.md` — the artifact, not a narration. A gate without a dated bite entry is unproven, and unproven gates don't count.
3. **Numbers check.** Every new or changed public figure has a calculation-provenance record. No record, no ship — or the figure comes out.
4. **Disclosure-order check.** For each surface with a commitment instant (a field that collects, a button that triggers): every disclosure that qualifies the commitment renders *before* it, in reading order. A true sentence after the commitment point is a failure.
5. **Claims-vs-boundary audit.** Read every claim sentence on the shipping surface against the boundary section ("What this is not"). A claim that promises more than the boundary permits fails the release, even when every word of it is true alone (ledger L-012 — the contradiction was caught by an outside reader, not a gate).
6. **The owner looks.** Ask the owner to open what's shipping — real render, phone and desktop sizes — and give a verdict: ship or fix-first. Record it in the render-and-look log with their name. This step is theirs alone; a screenshot you describe to them is not looking.
7. **Release**, and note anything the looking caught that a gate could have caught. That note is a ledger entry waiting to happen; offer to write it.

## To the owner, this card is one sentence

"Before it goes out: the checks run, the numbers carry receipts, no claim outruns the stated limits, nothing's promised before it's asked for, and you've seen it with your own eyes."
