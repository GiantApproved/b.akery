# Prediction confidence bars

- **Published where:** Each leaderboard card (`Leaderboard.astro`) — "Panel confidence" 0–100%
- **Data source:** `src/data/mockData.ts` → `predictions[].confidence`
- **Method:** Stored integer per prediction. Rendered as a width percentage on a progress bar. No weighting, no average across panelists, no market price.
- **Base:** A single "current panel sentiment" score in the seed book for that reconstructed bet.
- **Excludes / caveats:** Not a probability. Not a poll of the five named people. Not calibrated. The tape note under each card is the qualitative check; the bar is the vibe.
- **Last re-verified:** 2026-08-28
- **Convention:** 0 = the book treats the panel as unbelieving; 100 = the book treats the panel as certain. Neither pole is a measurement of the world.
