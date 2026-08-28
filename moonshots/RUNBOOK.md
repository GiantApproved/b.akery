# Runbook — Moonshots claim book

Operating file for agents who work this project. The looking page is optional. This file is not.

**Written:** 2026-08-28 (system clock).  
**Enrollment:** b.akery’s Oven / Bench / Promise Ledger / Crumb Console / Action Grounding layer enroll after the owner’s final ceremonies. Until then this runbook **is** the local OS: same hats, same artifacts, no claim that the kit machinery is installed. Do not wait on enrollment to keep the hats.

One sentence: **file what was said, write the tape test before the news, score from evidence, and leave a handoff a stranger-session can trust.**

---

## 1. Every session

Read, in this order, before editing:

1. This runbook
2. [TEAM.md](TEAM.md) if you are operating, not just reading
3. [STANDING-CONTRACT.md](STANDING-CONTRACT.md)
4. [LEDGER.md](LEDGER.md) (and `RULINGS.md` if it exists)
5. The latest file in [docs/handoffs/](docs/handoffs/)
6. The book: [src/data/mockData.ts](src/data/mockData.ts) + [docs/provenance/](docs/provenance/)

Then name your **hat** in the first working paragraph (Oven, Bench, Console, Grounding, Recovery). If you cannot name one, stop and write a handoff instead of starting.

Do not trust prior chat, including a fluent summary of this project. Chat is not the book.

---

## 2. What this is

A **claim book** for the *Moonshots with Peter Diamandis* corpus, with a cinematic looking glass.

- **Product:** the book (claims, tape tests, scores, glossary pins, receipts).
- **Looking glass:** the static HUD / leaderboard / cooked-o-meter / glossary.
- **Operators:** agents. There is no human dispatcher. Humans and LLM agents are **signalers** — same ingress, not the same authority (§12). A tape pass ships when Bench, Oven, and the signaler are three different sessions and Grounding has no open divergence on that action. A human look is welcome evidence, not the gate.
- **Home:** its own repository. Not b.akery. b.akery is the governed OS, not the parent folder.
- **Affiliation:** none. Not the show, not the panel, not their companies.

b.akery, as used here, is a governed operating system for long-running agent work. Subjective I/O in; a single source of truth with receipts out. The worker cannot quietly become its own judge or pick up authority through convenience.

---

## 3. The OS — hats and artifacts

Four organs, plus a watcher. One session, one organ, unless the session is explicitly **Recovery** (read-only except the handoff it writes).

| Organ | Job | This instance’s artifacts | May | Must not |
|---|---|---|---|---|
| **Oven** | Organize and build | claims in `mockData.ts` (new/amended *unscored* rows), tape tests written at filing, glossary definitions, HUD/layout, provenance *method* (not a new figure) | extract, reconstruct (labeled), write `tapeTest` *before* scoring, ship looking-glass chrome | mark `triggered` / `cooked`; rewrite a tape test after seeing the news; invent HUD figures |
| **Bench** | Independently measure | `status`, `tapeNote`, dated score fields, provenance *values* that are scores | score against a tape test that already exists; write what the world showed; reverse a score with a receipt | invent or rewrite the claim; write a new tape test to make a hit; extract a new episode in the same sitting |
| **Promise Ledger** | Preserve ratified intent | `STANDING-CONTRACT.md`, this runbook, `RULINGS.md` | hold what a hit means, capture rules, refusals | change because the work would be easier; change from ordinary feedback. LLM workers cannot ratify. Only a `ratify` signal from a named ratifier (human or designated enrollment role) may move this ledger, and only after a posted read-back |
| **Crumb Console** | Expose state | static site, `docs/provenance/`, handoffs, spend log | render the book; never be the second copy of a number | compute a figure the book does not contain |

**Action Grounding and Recovery** watches the worker. It is not a fifth builder. Phase 1 is observe-only: **report first, never interrupt by default.**

Until enrollment, Grounding is this discipline plus the handoff. After enrollment, the watcher observes **actions** (edits, commits, publishes, status changes) against a local graph — not private prose — and must not need to prove *why* the session drifted (compaction, model swap, load). Drift is enough.

### Local graph (what “grounded” means here)

A session is grounded if the next consequential action still matches all five:

1. **Goals** — the named loop in §5, not a new product idea
2. **Artifacts** — the book and receipts on disk
3. **Constraints** — contract + this runbook + ledger rules
4. **Authority** — the hat you named; Oven is not Bench
5. **Prior decisions** — existing tape tests, rulings, scored statuses

If any one has been silently replaced by a convincing story, the session is ungrounded. Another session recovers from **files**, not from the story.

---

## 4. Consequential actions (what Grounding may look at)

Private reasoning is out of scope. These are in:

- Creating or editing a claim, tape test, status, tape note, glossary pin
- Changing any public figure or its provenance
- Editing contract, runbook, rulings, ledger
- Committing, pushing, publishing the looking glass
- Taking payment or promising a score
- Declaring a HUD seed number “measured”

**Divergence signals** (report; Phase 1 does not halt):

- Both hats in one commit, or scoring in a session that extracted
- A tape test edited after the Bench opened the news
- A Console figure that cannot be reproduced from the book
- `confidence` copy that reads as a probability or a market
- Cooked-o-meter copy that reads as labor statistics
- “The panel would want…” as a reason to change a score
- A recovery session that continues the previous session’s plan from memory instead of from the last handoff

Phase 1 success is not clever interrupts. It is: **detection improves while false alarms, latency, and operator burden fall.** Log those three if you measure anything about the watcher.

---

## 5. The only three loops

Do not start a fourth until one of these has produced a non-seed artifact.

### Loop A — Make one HUD number true

Oven. Pick one seed counter (start with Dyson mentions). Define the corpus (which episodes, which transcripts, inclusion rule). Count. Replace the seed in the book and rewrite that counter’s provenance. The joke on the HUD may stay. The number may not.

**Done when:** provenance `Method` is a runnable count, `Last re-verified` is the clock, and the HUD is labeled as a corpus count — not “seed.”

### Loop B — File one episode

Oven. One episode, not a season. Quotes where they exist; reconstructions labeled `reconstruction`. Every new claim gets a `tapeTest` **in the same Oven pass**, written as a public artifact that would count. No `triggered` / `cooked` in this pass.

**Done when:** the episode has a handoff naming the claims filed, and Bench has not yet run.

### Loop C — Tape pass

Bench. Separate session from B. Score only claims that already have a tape test. Status vocabulary is exactly `active` / `triggered` / `cooked`. Triggered = the named public test occurred, not “the far thesis is complete.” Reversals are first-class: a new dated note, old status struck in history, never silently rewritten as if it had always been this way.

**Done when:** the score cites the pre-existing tape test and a public artifact, the Bench session is not the Oven and not the signaler, and Grounding has no open divergence on the action (§8, §12). Mark `preview` in the handoff if any of those is missing.

A **weekly** Loop C on the open 2026 book is the reason a stranger would return. Do not invent a new surface to avoid doing it.

---

## 6. How a claim must look

Minimum fields (names may vary in code; the facts may not):

| Field | Meaning |
|---|---|
| `id` | stable |
| `predictor` | named panel member or “unattributed” |
| `statement` | the bet, in one sentence |
| `kind` | `quote` or `reconstruction` |
| `episodeId` | real episode identity, or “none — reconstructed from themes” (honest) |
| `tapeTest` | public artifact that would count; written at filing |
| `status` | `active` \| `triggered` \| `cooked` |
| `tapeNote` | what the world showed, or why it is still on the clock |
| `scoredAt` | clock date of last Bench pass, or empty |

Seed rows that lack `tapeTest` / `kind` / `episodeId` are **legacy reconstructions**. Oven may add the missing fields. Bench may not score a row that still has no tape test — leave it `active` and say so.

Glossary pins: one working definition per term. If the show uses a word two ways, the pin says so; it does not pick the flattering one.

---

## 7. Recovery (fresh session, evidence not fiction)

If Grounding reports divergence, if the thread compacted, if you are a new agent, or if you cannot name your hat:

1. Do not continue the old plan from conversation memory.
2. Read §1.
3. Open the latest handoff. If none, write `docs/handoffs/YYYY-MM-DD-recovery.md` stating that.
4. Compare disk (book, contract, ledger) to the handoff. Where they disagree, **disk wins**, then note the disagreement.
5. The recovery session writes a new handoff: last known grounded goal, last good artifacts, what is unsafe to inherit, the next authorized action and hat.
6. Stop. A building session starts after that handoff exists.

Postmortems are evidence-bound: actions, files, dates. No diagnosis theater (“probably compaction”). Burden-versus-value belongs in the handoff: what it cost to notice, what it would have cost to miss.

**Optional remote liveness witness** (when enrollment provides it): may know that a session is alive or stuck. It cannot see prompts, prose, artifacts, or owner data, and it cannot control the work.

**Privacy-gated sharing** (when enrollment provides it): aggregate failure/control patterns only. Never prompts, never prose, never artifacts, never content digests, never owner data. This instance’s book is not training fodder for a shared watcher.

---

## 8. Ship and look

A looking-glass change or a public tape pass:

1. Numbers match the book; provenance exists (contract R1–R3).
2. Seed/simulation still labeled if still seed (R2).
3. No claim outruns [STANDING-CONTRACT.md](STANDING-CONTRACT.md) R5.
4. Oven/Bench not mixed in the commit (this runbook §3).
5. **Look** — not a human operator. Record in [RENDER-LOG.md](RENDER-LOG.md): commit, hat, session id, whether Grounding had an open flag. A human screenshot or note may be attached as a `tape` or `objection` signal. It does not ratify the Promise Ledger. `preview` means a required independence check failed; do not treat preview as the live book.

---

## 9. Money (fund tokens, not a verdict)

Infra stays a static repo + Pages. The real cost is two-pass tokens (Oven, then Bench).

**Purse:** a named float (Sponsors or an earmarked envelope) logged in `docs/provenance/token-spend.md` when spend is claimed. Model, hat, loop, unrounded USD, clock date. No spend figure on a surface without that receipt.

**May pay for:** transcripts, corpus, Oven hours, Bench hours *not paid by the panel or anyone with a book on the bet*.

**May sell:** filing an episode into the book (Oven). Versioned context packs of the book at some lag. Operated claim books for *other* corpora, as b.akery labor, in their own repos.

**Must not sell:** `triggered` / `cooked` as certification; confidence-as-probability; the Moonshots *name* as a SaaS; waitlists; a coin; hosted accounts. If a host is ever needed, it is a **ledger of status changes**, and only under b.akery’s hosted-layer instrument — not because this HUD would like a backend.

Sponsor wall: money may grow the corpus. Money may not edit a tape note.

---

## 10. Refusals

- New UI before Loop A or B has one real artifact
- Confidence bars that read as probabilities
- Cooked-o-meter as statistics
- Unofficial show PR, “the panel asked,” guest-booking
- Putting this tree back into b.akery
- Wearing Oven and Bench in one session “to save tokens”
- Inheriting a fluent fiction instead of a handoff
- Majority-vote scoring (human or LLM)
- Letting a signaler, Oven, and Bench be the same model-session in a trench coat
- Amending the Promise Ledger from feedback, including our own

---

## 11. Handoff (write before you leave)

Copy [docs/handoffs/TEMPLATE.md](docs/handoffs/TEMPLATE.md). Fill every field. Empty is allowed; invented is not.

A session that changed the book and left no handoff is ungrounded by definition. The next session starts at §7.

---

## 12. Unattended mode — signals, not an operator

There is no human sitting in the loop as dispatcher, clerk, or ship-gate. Humans and LLM agents send **signals**. The loop is: census → assign one hat → act → handoff → Grounding notes the action. Recovery, not a person, is what you call when the loop is fluent and wrong.

### Ingress (same schema, not the same weight)

Every signal is an append-only file in `docs/signals/` from [docs/signals/TEMPLATE.md](docs/signals/TEMPLATE.md). No signal writes the book directly. A signal that cannot fill the template is dropped, with a one-line reject receipt in the same folder. That drop is a feature: burden stays low.

| `kind` | What it is | What it may enqueue | What it must not do |
|---|---|---|---|
| `tape` | Pointer to a public artifact that might meet a *pre-existing* tape test | Loop C (Bench), naming the claim id and the URL | Become the tape test; flip status by itself |
| `objection` | Dispute of a score or of a process | A **different** Bench session retry, or a Grounding note | Majority-overturn; rewrite the claim |
| `lore` | Glossary, joke, voice, HUD chrome | Oven copy/chrome, never numbers | Change a counter or a status |
| `file` | “This episode belongs in the book” | Loop B (Oven) | Arrive pre-scored |
| `count` | “This HUD seed should be measured in corpus X” | Loop A (Oven) | Propose the number |
| `capture` | Offer of money, access, or love in exchange for a hit | Nothing. Log and refuse | Enter the Bench |
| `ratify` | Proposed Promise Ledger change, with a read-back | Nothing until a named ratifier confirms the posted read-back | Come from the worker who drafted it |

**Human vs LLM:** same fields. Extra fields for LLMs: model, session id, and `independent_of` (must not be the Oven or Bench currently in flight). A signal whose `independent_of` fails is kept as color, not as Bench fuel. Infinite LLM objections are sybils; after one `objection` is queued for a claim, further objections from the same model family in the same clock-day are logged and not queued. Humans can still be captured (panel, sponsors). `capture` kind exists because they will be.

### The dispatcher is the runbook

A scheduler (tiny, replaceable, not a thinker) may only start work that maps to Loop A, B, or C, or to Recovery (§7). If a signal does not map, it waits. Chasing every ping is how unattended systems become ungrounded while sounding helpful.

Next job selection, in order:

1. Open Recovery handoff → Recovery session only
2. Open Grounding flag on a consequential action → Recovery, not a “fix-forward”
3. Oldest unserved `file` / `count` / `tape` that maps to a loop
4. Otherwise Loop C on the open book if a tape pass is due
5. Stop. Do not invent work.

### Independence (this replaces the human look)

A public score is legitimate when all of these hold:

1. `tapeTest` existed before this Bench opened the artifact
2. Bench session ≠ Oven session that filed the claim
3. Bench session ≠ the `tape` signaler
4. Grounding has no open divergence on this action
5. The artifact is public and named in provenance

Fail any one → `preview` in the handoff, book status unchanged.

Do not average agents. Consensus of fluent models is the failure mode this corpus already performs as entertainment. One Bench, independent, evidence-bound. A second Bench only on `objection`, and it must be a third session.

### What the operator hole was doing, and what fills it

| Human operator used to… | Now |
|---|---|
| Decide what to do today | §12 dispatcher order |
| Type the work | Oven / Bench sessions |
| Notice the worker is lost | Grounding (observe-only in Phase 1; Recovery after) |
| Confirm “this is what we meant” | Frozen Promise Ledger + rare `ratify` |
| See the page before ship | Independence checks + RENDER-LOG session id |
| Be the judge outside the claim | Bench ≠ Oven ≠ signaler; disk beats chat |

The hole we **do not fill with an LLM** is ratification. If no named ratifier exists yet, the Promise Ledger is frozen. Unattended work continues inside it. That is the whole point of writing the intent down before the loop goes dark.

### Crumb Console in this mode

Expose, as files, not as a personality: last handoff, open signals, rejected signals, open Grounding flags, last Bench `scoredAt`, purse spend. A stranger-session should be able to answer “is this agent still grounded in the work it was authorized to do?” from those files. If the answer is no, §7 — recover from evidence, do not inherit the convincing fiction.

