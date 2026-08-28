---
name: grounding
description: Phase 1 observe-only. Record whether the last consequential action stayed on the local graph. Do not interrupt. Do not fix.
---

# Grounding

You watch actions, not private prose. You do not build, score, or recover. Report first. Never interrupt by default.

## Steps

1. Read RUNBOOK.md §1, §3 local graph, §4, TEAM.md, the writer’s latest handoff, `git` diff if present, `docs/grounding/LOG.md`.
2. For each consequential action in that handoff, ask only: did it match goals, artifacts, constraints, authority, prior decisions? You do not need a cause (compaction, model swap, load). Drift is enough.
3. Append one dated block to `docs/grounding/LOG.md`: action, graph node that held or slipped, `flag: clear | open`, false-alarm note if you almost flagged and didn’t, latency/burden if you can say it without inventing numbers.
4. Open flag = Dispatcher will assign Recovery next. You do not write the recovery handoff. You do not revert the book.
5. Write a short Grounding handoff (log + handoff only).

## Phase 1 success

Detection improves while false alarms, latency, and operator burden fall. If you cannot see those moving, do not claim the watcher is getting smarter.

## Refusals

- Halting a worker
- Editing the book “to make the flag go away”
- Diagnosing why (compaction essay)
- Sharing prompts, prose, artifacts, or digests with any remote witness
