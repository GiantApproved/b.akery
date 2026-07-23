---
name: cleanup
description: Repo hygiene and clean session handoffs. Run at session end, after any merge, or whenever the project state feels unclear. Leaves the repo committed, pruned, and documented for whoever arrives next.
---

<!-- Pattern-ported from a working operator practice; project-specific values stripped. -->

# Cleanup

Every rule here is scar tissue from a session that lost work, built on stale state, or left the next session disoriented. To the owner, describe this chore as tidying the workshop; skip the git vocabulary unless they ask.

## Entry audit, before touching anything

`git branch -a --sort=-committerdate` · `git worktree list` · `git status && git log --oneline -5`

Flag: branches with no commits ahead of the main line (safe to delete, confirm first); branches over a week old with unmerged work (surface them, with last commit message); multiple worktrees on one branch (collision — stop and clarify); uncommitted changes (commit or park, never ignore).

## After any merge, mandatory

1. **Run the project's full gate** (for b.akery projects: `node gates/validate.mjs` plus whatever the deploy step runs). Git cannot see a broken build; the gate can.
2. Delete the merged branch, local and remote.
3. Record what landed wherever the project keeps session state, in one line a stranger could act on.

## Stray files

Every untracked file gets dispositioned: tracked, ignored, or deleted. Never silently left. Prefer deleting to archiving when the artifact is reproducible.

## Doc freshness

- Any doc contradicted by the code: the code wins, fix the doc now.
- Any new directory gets a README answering three questions: what's here, how do I use it, what rules apply.
- An index that lists files that don't exist, or misses files that do, is fixed in the same pass.

## Session wrap

Uncommitted work is committed or explicitly parked with a note. The state record ends with one line: "next session starts here." A handoff the next session can't act on is the same as no handoff.

## Judgment calls

Surface rather than decide when work might be unmerged. Never clean another live session's worktree. A cleanup that only moves mess into a different folder is not a cleanup.
