# Dyson Swarms Mentioned = 48

- **Published where:** Hero HUD — "Dyson Swarms Mentioned"
- **Data source:** Spoken blocks in six *Moonshots with Peter Diamandis* transcripts on podscripts.co, fetched 2026-08-28
- **Corpus (closed):**

| Episode | URL |
|---|---|
| EP #242 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/elons-5-trillion-bet-the-end-of-human-drivers-and-chamaths-market-warning-ep-242 |
| EP #248 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/sam-altmans-attack-amazon-vs-starlink-and-what-opus-47-actually-means-248 |
| EP #249 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/irans-ai-supply-chain-threat-claude-vs-saas-and-elons-60b-cursor-bet-ep-249 |
| EP #264 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/brian-armstrong-on-bitcoin-anthropic-drops-fable-5-mythos-5-newlimits-435m-age-reversal-ep-264 |
| EP #266 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/the-10b-satellite-empire-putting-ai-in-orbit-why-chips-beat-rockets-chinas-1-open-model-ep-266 |
| EP #279 | https://podscripts.co/podcasts/moonshots-with-peter-diamandis/bernie-demands-the-labs-stop-wall-street-turns-gpus-into-bonds-grok-47-takes-1-with-emad-mostaque-ep-279 |

- **Method:** Keep lines that start with `Starting point is` (spoken transcript blocks; drop page chrome). Count case-insensitive matches of `\bdyson\s+(swarm|swarms|sphere|spheres)\b`. Runnable: `python3 scripts/count-dyson.py <transcript.txt> ...` Per episode on 2026-08-28: 242=9, 248=7, 249=12, 264=9, 266=4, 279=7. Sum **48**.
- **Base:** Those six episodes only. Not the whole catalogue. Auto-transcripts are messy; the regex is exact, the speech-to-text is not.
- **Excludes / caveats:** Bare "Dyson" without swarm/sphere (two spoken hits in this fetch: one "to Dyson" in #279, one extra bare in #249) does **not** count. Header/SEO blurbs outside `Starting point is` lines do not count. "Dyson sphere" counts as the same family as "Dyson swarm." Expanding the corpus changes the number; the receipt must change with it.
- **Last re-verified:** 2026-08-28
- **Convention:** "Mentioned" means a spoken-block regex hit in this corpus, not "times the panel intended the joke."
