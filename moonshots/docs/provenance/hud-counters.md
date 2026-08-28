# HUD counters

Dyson has its own receipt: [hud-dyson.md](hud-dyson.md) (48 spoken hits in a six-episode corpus).

- **Published where:** Hero HUD — "Supersonic Tsunamis Sighted"; "Total 2026 Predictions Tracked"
- **Data source:** `src/data/mockData.ts` → `hudMetrics`, `predictions`
- **Method:**

```ts
// Supersonic Tsunamis Sighted — still a seed constant
hudMetrics.find(m => m.id === "tsunami").value  // 18

// Total 2026 Predictions Tracked
predictions.filter(p => p.targetYear === 2026).length
```

- **Base:** Tsunami = lore seed from the 2026-08-28 product brief, not a transcript count. Book size = row count of reconstructed predictions targeting 2026.
- **Excludes / caveats:** Do not treat 18 as "times said on air." Do not silently change 18 without replacing this method.
- **Last re-verified:** 2026-08-28
- **Convention:** "Sighted" on the tsunami counter still means *seed-book entry*, not measurement.
