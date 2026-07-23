# Card Lineage — kit-owned, append-only (DR-005)

Card identity across kit versions is information only the kit possesses: no project-side anchor can tell a renamed card from an unrelated arrival. This file is the shipped lineage signal — the current card manifest plus every rename and split, appended per release, checked at upgrade the way the canon hash is checked. Projects receive it with the kit and never edit it.

## Current cards

- editor-in-chief
- cleanup
- ledger
- ship-check

## Lineage log

### v0.1 — 2026-07-22

- Founding manifest: editor-in-chief, cleanup, ledger, ship-check. No predecessors.

## Rules for this file

- Every kit release that adds, renames, or splits a card appends an entry here **in the same release**.
- **Renames are currently blocked** (DR-005 open item): the mechanical relabel breaks the no-mutation invariant either way it runs. Until the respecification passes its own gate, a rename escalates to the owner at the upgrade walk, exactly as splits do.
- The gate checks that every installed card appears in the current manifest — an unlisted card is either an unregistered kit change (kit defect) or a local invention that needs its own name and entry.
