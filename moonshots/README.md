# The Moonshots Podcast Prediction & Lore Tracker

A static command deck for the *Moonshots with Peter Diamandis* universe: running jokes, panel bets, industries the show treats as already in the oven, and the mental models underneath the enthusiasm.

Fun with the mates. Serious about the tape.

**Not affiliated with the show.** Seed data until episode transcripts are counted.

## What this is

A fan-built, dark-mode dashboard that holds still the things the podcast says quickly:

- **HUD / meme ticker** — lore counters (Dyson swarms, supersonic tsunamis) and the size of the 2026 book
- **Prediction leaderboard** — reconstructed 2026 bets from the core panel, each with a status badge, a confidence bar, and a one-line tape note
- **Cooked-o-meter** — doneness scores for industries the panel treats as obsolete-adjacent
- **Glossary** — searchable definitions for memes, technical terms, and economic models

Built with Astro (static), Tailwind CSS, TypeScript, and a single React island for glossary search plus HUD count-up. Meant to deploy as a Cloudflare Pages static site from `dist/`.

## What this is not

This is a lore tracker, not a scoring authority. It does not certify markets, science, safety, or labor statistics. Counters and doneness percentages are seed lore tallies. Predictions are reconstructions from publicly discussed themes — not official panel filings. Receipts: [docs/provenance/](docs/provenance/).

## Run it

```bash
cd moonshots
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```bash
npm run build    # writes dist/ for Cloudflare Pages
npm run preview  # serves the static build
```

Cloudflare Pages settings: root directory `moonshots`, build command `npm run build`, output directory `dist`.

## Data

All published figures come from [`src/data/mockData.ts`](src/data/mockData.ts). Edit that file; do not hardcode a second copy of a number in a component.

## Contract

This app keeps its own [standing contract](STANDING-CONTRACT.md). Read it at the start of a session that edits the deck.
