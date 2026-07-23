state: temporary-manual

# Enforcement Matrix — <project>

> The standard every row serves: **a passing release command proves the promises encoded in the contract.**

Installed from: <kit URL or local path, recorded at install time — if the source could not be read, the install should have stopped>
Kit digest: <sha256 of the bundle, if computable>
Core gate version: <from gates/core.mjs CORE_VERSION>

| Layer | Command / path | Gate causal? | Bite-tested? | Evidence |
|---|---|---|---|---|
| Standalone | `node gates/validate.mjs` | — | — | gates/BITE-LOG.md |
| Local build | <the canonical outermost build command> | — | — | — |
| CI | <workflow / status name> | — | — | <run URL> |
| Preview | <owner-only review deploy path> | — | — | <artifact/commit> |
| Release | <production promotion path> | — plus human verdict | — | <RENDER-LOG entry + commit> |

## Rules for this file

- `state:` is machine-read by the core gate. `temporary-manual` is permitted only while NO build, CI, hosting, or release path exists — the gate fails the moment one appears while this marker remains. Flip to `enforced` in the same change that wires the gate in.
- "Causal" means a planted violation makes that layer's command exit nonzero before anything ships. Running the gate beside the command is not enforcement.
- A preview is not a release: mechanically-green, owner-only previews may deploy for review; production promotion requires a ship verdict in RENDER-LOG.md naming the exact commit or artifact reviewed.
- Re-verify every row whenever the project root, package scripts, hosting config, or CI config changes — shipping paths move, and the matrix follows reality, not memory.

---

<sub>Maintained with the **b.akery** method — b.akery.org.</sub>
