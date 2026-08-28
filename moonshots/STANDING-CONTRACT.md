# Standing Contract — Moonshots lore tracker

Facts this dashboard must not get wrong, and rules every session that edits it honors.

## Facts

- F1. This product is **The Moonshots Podcast Prediction & Lore Tracker**, a fan-built command deck for the *Moonshots with Peter Diamandis* podcast universe. It is not affiliated with the show, the panel, or their companies.
- F2. The seat it serves is anyone — listener or agent — who wants the jokes and the bets held still. There is no human dispatcher. Humans and LLM agents are signalers (runbook §12), not operators.
- F3. The system of record for every on-screen figure is `src/data/mockData.ts`. Components read that file; they do not keep a second copy of a published number.
- F4. HUD counter "Dyson Swarms Mentioned" is a spoken-hit count in the six-episode public transcript corpus named in `docs/provenance/hud-dyson.md` (48 as of 2026-08-28). "Supersonic Tsunamis Sighted" (18) remains a **seed lore tally**, not a transcript count. "Total 2026 Predictions Tracked" is the count of rows in `predictions` whose `targetYear` is 2026.
- F5. Prediction confidence bars and cooked-o-meter percentages are **panel-sentiment scores in the seed book**, not measurements of labor markets, science, or prices.
- F6. Predictions are reconstructions from publicly discussed show themes. They are not official panel filings, quotes under oath, or investment advice.
- F7. Status vocabulary on the deck is exactly `Active`, `Triggered / Accurate`, and `Failed / Cooked` (data values: `active`, `triggered`, `cooked`).
- F8. Public copy may be cinematic. Claims about the world stay narrower than the voice.
- F9. The **book** is the product (`src/data/mockData.ts` and its receipts). The page is the looking glass. Agents operate the book in a repository that is not b.akery.

## Rules

- R1. **No number without provenance.** Any figure the visitor can read has a receipt in `docs/provenance/`, or it does not ship.
- R2. **Seed and simulation stay labeled.** Lore tallies, sentiment scores, and reconstructions say so on the surface that shows them — not only in this file.
- R3. **One source of record.** Changing a published number means changing `src/data/mockData.ts` and its provenance in the same change.
- R4. **Disclosure before commitment.** If a future surface collects an email, a waitlist, or any other commitment, the qualifying disclosure renders before the field or button.
- R5. **The tracker does not certify.** Copy never claims this deck is an official scorekeeper, a market, or a safety review.
- R6. **Escaped failures enter LEDGER.md before the fix.**
- R7. **Dated statements use the system clock** (`date -u`), never an inferred date.
- R8. **Client JavaScript stays an island.** Only HUD counters and glossary search/filter load on the client. The rest is static HTML.
- R9. **Signals are evidence, not authority.** Humans and LLM agents share an ingress schema (`docs/signals/`). They do not share a right to score or to amend this contract. The Promise Ledger moves only on a confirmed `ratify` signal; LLM workers cannot ratify.
- R10. **Independence is the look.** A public tape pass requires a Bench session that is not the Oven and not the signaler, a tape test that already existed, and no open Grounding flag on that action. A human look is extra evidence, not the gate.
- R11. **One book-writer at a time.** Dispatcher assigns a single hat. Oven and Bench never run concurrent writers against the book. Grounding may observe in parallel because it does not write the book (Phase 1).

---

<sub>Maintained with the **b.akery** method — b.akery.org. This origin line is asked for by the method's prose license (CC BY 4.0) and checked by the gate; the honest removal path is in the kit's NOTICE.</sub>
