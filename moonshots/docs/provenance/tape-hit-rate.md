# Tape-hit rate

- **Published where:** HUD eyebrow and site footer — `Tape-hit rate X% · hits/total triggered`
- **Data source:** `src/data/mockData.ts` → `predictions`, via `tapeHitRate()`
- **Method:**

```ts
const total = predictions.length;
const hits = predictions.filter(p => p.status === "triggered").length;
const pct = total === 0 ? 0 : Math.round((hits / total) * 100);
```

- **Base:** All rows in the seed prediction book. A "hit" is `status === "triggered"` (the reconstruction judges the bet to have met its public test). `cooked` and `active` are not hits.
- **Excludes / caveats:** This is a score of the seed book, not of the show's accuracy as a whole. Rounding is display-only; the unrounded value is `hits / total`.
- **Last re-verified:** 2026-08-28
- **Convention:** Triggered means "the named public test occurred," not "the far thesis is complete."
