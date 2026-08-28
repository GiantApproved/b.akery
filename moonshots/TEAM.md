# Team — who runs the book

There is no human operator. This file is the org chart. Roles are hats, not personalities. Spawn a session by naming one hat and pasting its card. If you cannot name a hat, you are Recovery or you stop.

**Roster is roles.** Identity is a session id, written in the handoff.

Read [RUNBOOK.md](RUNBOOK.md) §1 before this file. This file does not override the runbook.

## Org

| Hat | Card | Writes | Reads | Spawn when |
|---|---|---|---|---|
| **Dispatcher** | [team/dispatcher/SKILL.md](team/dispatcher/SKILL.md) | `docs/queue.md`, a handoff | queue, signals, grounding log, latest handoff | Start of a work cycle; after any handoff |
| **Oven** | [team/oven/SKILL.md](team/oven/SKILL.md) | book (unscored), tape tests at filing, glossary, chrome, provenance *method* | contract, book, assigned signal | Dispatcher assigns Loop A or B or `lore` |
| **Bench** | [team/bench/SKILL.md](team/bench/SKILL.md) | `status`, `tapeNote`, `scoredAt`, score provenance | existing tape tests, public artifacts | Dispatcher assigns Loop C or `tape` / `objection` |
| **Grounding** | [team/grounding/SKILL.md](team/grounding/SKILL.md) | `docs/grounding/LOG.md` only | actions, graph, handoffs | After a writer session; Phase 1 observe-only |
| **Recovery** | [team/recovery/SKILL.md](team/recovery/SKILL.md) | a recovery handoff only | disk vs last handoff | Open recovery handoff or open Grounding flag |
| **Console** | [team/console/SKILL.md](team/console/SKILL.md) | `docs/console/STATUS.md` | everything; computes nothing new | After Dispatcher, or when a stranger asks “are we grounded?” |
| **Purse** | [team/purse/SKILL.md](team/purse/SKILL.md) | `docs/provenance/token-spend.md` | spend claims in handoffs | When a handoff claims USD/tokens |

**Not a hat:** Promise Ledger. No worker “is” the contract. `ratify` signals wait. LLM workers cannot ratify.

## Serialization

The book has one writer at a time (contract R11). Allowed overlap: Grounding observing a writer, Console refreshing STATUS, Purse logging spend. Forbidden overlap: Oven + Bench, two Ovens, two Benches, Recovery + a writer.

Dispatcher is the only assigner. A worker who assigns themselves is ungrounded — Recovery, not a shrug.

## Independence matrix

```
signaler ≠ Oven ≠ Bench
```

If any two collapse into one session, the output is `preview` and the book does not change status. Do not “be the other hat later in the same thread.” New session, new id.

## Spawn (Cursor)

One Task (or one thread) per hat. Prompt:

```
Hat: <name>
Card: moonshots/team/<name>/SKILL.md
Read RUNBOOK.md §1 then the card.
Assignment: <paste the open row from docs/queue.md>
Session id: <new id>
Do not wear another hat. Write a handoff before you stop.
```

Do not spawn Bench in a thread that just ran Oven. Do not spawn Oven to “quickly fix” a Bench finding.

## Business the team actually runs

Until Loop A or B has a non-seed artifact, the only legitimate work is whatever Dispatcher selects from runbook §12. The inaugural queued job is Loop A (Dyson HUD count) from `docs/signals/2026-08-28-count-dyson-hud.md`.

Money: Purse logs token spend; nobody sells a hit. See runbook §9.

Home: this tree wants its own GitHub repo. It must not merge into b.akery.
