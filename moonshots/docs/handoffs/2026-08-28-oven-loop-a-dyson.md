# Handoff — Oven Loop A (Dyson HUD)

- **Date:** 2026-08-28
- **Hat:** Oven
- **Session id:** oven-2026-08-28-a
- **Goal this session was authorized for:** Loop A — replace seed 42 with a counted corpus (signal `docs/signals/2026-08-28-count-dyson-hud.md`)
- **Signals consumed:** `docs/signals/2026-08-28-count-dyson-hud.md`
- **Actions taken:** Counted `\bdyson\s+(swarm\|swarms\|sphere\|spheres)\b` in spoken blocks (`Starting point is`) of six public podscripts transcripts (EP 242, 248, 249, 264, 266, 279). Per-episode 9+7+12+9+4+7 = **48**. Book `hudMetrics.dyson` = 48, `basis: count`. Provenance `docs/provenance/hud-dyson.md`. Script `scripts/count-dyson.py`. HUD/footer copy no longer calls this counter a seed. Tsunami left seed. **No statuses scored.**
- **Book vs chat:** disk now says 48 with a receipt. Chat that still says 42 is stale.
- **Grounding:** Oven only; independence n/a (no Bench). Corpus is partial on purpose — named and closed.
- **Independence:** n/a
- **Preview?:** no (this is a count, not a tape pass)
- **Unsafe to inherit:** that 48 is the whole show; that auto-transcripts are clean; that 42 was ever measured; that sphere-vs-swarm were split (they were not)
- **Next authorized action and hat:** Dispatcher. Grounding may log this action. Do not Bench in this thread. Loop A for tsunami is not opened.
- **Burden vs value:** six fetches + a regex beat a fake 42. Missing it would have shipped a Hitchhiker joke as a metric.
- **Spend:** none claimed (fetch + local count)
