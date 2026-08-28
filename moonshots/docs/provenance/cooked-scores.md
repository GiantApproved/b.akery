# Cooked-o-meter doneness scores

- **Published where:** Cooked-o-meter industry cards (`CookedMeter.astro`)
- **Data source:** `src/data/mockData.ts` → `industries[].cooked` and `industries[].doneness`
- **Method:** Each score is a stored integer 0–100 on the industry row. Doneness labels are stored with the row (not derived at render) so the three required cards stay: Junior software 85 / Crispy; Digital transformation consulting 95 / Well Done; Hollywood B-roll 70 / Medium Rare.
- **Base:** Panel-justified obsolescence sentiment in this seed book. One score per named industry slice (e.g. *junior* software, not all software).
- **Excludes / caveats:** Not BLS series, not revenue, not headcount. Must stay labeled as panel-justified / seed on the section lede. Adjacent industries (call centers, stock photo, paralegal discovery) are the same class of score.
- **Last re-verified:** 2026-08-28
- **Convention:** 100 = the panel treats the slice as already substituted; 0 = untouched. "Cooked" is metaphor, never a safety or legal finding.
