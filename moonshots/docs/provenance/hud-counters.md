# HUD meme-ticker counters

- **Published where:** Hero HUD (`Hud.astro` / `MemeTicker.tsx`) — "Dyson Swarms Mentioned", "Supersonic Tsunamis Sighted", "Total 2026 Predictions Tracked"
- **Data source:** `src/data/mockData.ts` → `hudMetrics` and `predictions`, as of the commit that last edited that file
- **Method:**

```ts
// Dyson Swarms Mentioned
hudMetrics.find(m => m.id === "dyson").value
// hardcoded seed: 42

// Supersonic Tsunamis Sighted
hudMetrics.find(m => m.id === "tsunami").value
// hardcoded seed: 18

// Total 2026 Predictions Tracked
predictions.filter(p => p.targetYear === 2026).length
```

- **Base:** Seed lore book, not a scanned episode archive. 42 and 18 are initial constants from the product brief (2026-08-28). The 2026 book size is the row count of reconstructed predictions targeting 2026.
- **Excludes / caveats:** These are not transcript mention-counts. They must remain labeled "seed" / "lore hits" on the HUD until a counted corpus replaces them. Changing 42 or 18 without replacing the method is a lore edit, not a measurement update.
- **Last re-verified:** 2026-08-28
- **Convention:** "Mentioned" and "Sighted" mean *entries in this seed book*, not *times said on air*.
