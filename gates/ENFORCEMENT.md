state: enforced

# Enforcement Matrix — the b.akery kit itself

> **The standard every row serves: a passing release command proves the promises encoded in the contract.** Named by the first foreign session to install this kit (independent audit, 2026-07-22). Many checks, one command, one verdict.

Installed from: not applicable — this repository is the kit source. Core gate version: 0.3.1.

| Layer | Command / path | Gate causal? | Bite-tested? | Evidence |
|---|---|---|---|---|
| Standalone | `node gates/validate.mjs` | yes | yes | [BITE-LOG.md](BITE-LOG.md) |
| CI | `.github/workflows/gates.yml` — the same command, every push and PR | yes | yes — same command as standalone | this repository's Actions history |
| Bundle build | CI builds the single-file bundle every push; a broken bundle fails the run | yes | a build proven by CI exit code, not a check | this repository's Actions history |
| Release / distribution | b.akery.org serves `/kit.zip` and `/kit.md`; this repository is the public source | yes — distribution artifacts regenerate only from a gated tree; a red gate ships nothing | yes | [BITE-LOG.md](BITE-LOG.md) + Actions history |

Rules this file operates under (contract R11): the `state:` line and the version line are machine-read by the core gate — `temporary-manual` fails the gate the moment a shipping path exists, and a stale version string fails it outright. Any new layer (deploy step, publish command, package release) gets a row **before** it ships, and its row is honest or the gate is theater. Rows above were last updated in the same change that opened this repository to the public (ledger L-010).
