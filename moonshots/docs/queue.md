# Queue

Dispatcher writes the open row. One writer assignment at a time. Oldest served stays below, marked done.

## Open

| assigned-at (UTC) | hat | loop | signal | worker session id | assigned by |
|---|---|---|---|---|---|
| 2026-08-28 | Dispatcher | cycle | — | *next Dispatcher: Grounding may observe Loop A, then assign next* | Oven oven-2026-08-28-a |

## Done

| assigned-at | hat | loop | result handoff |
|---|---|---|---|
| 2026-08-28 | founding | setup | `docs/handoffs/2026-08-28-team-founded.md` |
| 2026-08-28 | Oven | A | `docs/handoffs/2026-08-28-oven-loop-a-dyson.md` |
