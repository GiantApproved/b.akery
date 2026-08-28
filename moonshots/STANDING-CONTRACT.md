# Standing Contract — Moonshots lore tracker

Facts this dashboard must not get wrong, and rules every session that edits it honors. The kit this repo also contains is a neighbor, not this product.

## Facts

- F1. This product is **The Moonshots Podcast Prediction & Lore Tracker**, a fan-built command deck for the *Moonshots with Peter Diamandis* podcast universe. It is not affiliated with the show, the panel, or their companies.
- F2. The seat it serves is a listener who wants both the jokes and the bets held still — fun with the mates, serious about where enthusiasm meets the tape.
- F3. The system of record for every on-screen figure is `src/data/mockData.ts`. Components read that file; they do not keep a second copy of a published number.
- F4. HUD counters (Dyson Swarms Mentioned = 42, Supersonic Tsunamis Sighted = 18) are **seed lore tallies**, not episode-transcript counts, until a counted corpus exists. "Total 2026 Predictions Tracked" is the count of rows in `predictions` whose `targetYear` is 2026.
- F5. Prediction confidence bars and cooked-o-meter percentages are **panel-sentiment scores in the seed book**, not measurements of labor markets, science, or prices.
- F6. Predictions are reconstructions from publicly discussed show themes. They are not official panel filings, quotes under oath, or investment advice.
- F7. Status vocabulary on the deck is exactly `Active`, `Triggered / Accurate`, and `Failed / Cooked` (data values: `active`, `triggered`, `cooked`).
- F8. Public copy may be cinematic. Claims about the world stay narrower than the voice.

## Rules

- R1. **No number without provenance.** Any figure the visitor can read has a receipt in `docs/provenance/`, or it does not ship.
- R2. **Seed and simulation stay labeled.** Lore tallies, sentiment scores, and reconstructions say so on the surface that shows them — not only in this file.
- R3. **One source of record.** Changing a published number means changing `src/data/mockData.ts` and its provenance in the same change.
- R4. **Disclosure before commitment.** If a future surface collects an email, a waitlist, or any other commitment, the qualifying disclosure renders before the field or button.
- R5. **The tracker does not certify.** Copy never claims this deck is an official scorekeeper, a market, or a safety review.
- R6. **Escaped failures enter LEDGER.md before the fix.**
- R7. **Dated statements use the system clock** (`date -u`), never an inferred date.
- R8. **Client JavaScript stays an island.** Only HUD counters and glossary search/filter load on the client. The rest is static HTML.

---

<sub>Maintained with the **b.akery** method — b.akery.org. This origin line is asked for by the method's prose license (CC BY 4.0) and checked by the gate; the honest removal path is in the kit's NOTICE.</sub>
