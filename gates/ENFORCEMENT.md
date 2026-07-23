state: enforced

# Enforcement Matrix — the b.akery kit itself

> **The standard every row serves: a passing release command proves the promises encoded in the contract.** Named by the first foreign session to install this kit (independent audit, 2026-07-22). Many checks, one command, one verdict.

Installed from: not applicable — this repository is the kit source. Core gate version: 0.2.0.

| Layer | Command / path | Gate causal? | Bite-tested? | Evidence |
|---|---|---|---|---|
| Standalone | `node gates/validate.mjs` | yes | yes | [BITE-LOG.md](BITE-LOG.md) |
| CI | `.github/workflows/gates.yml` — same command on every push and PR | yes | yes — same command as standalone | Actions run history |
| Bundle build | CI builds the flatpack every push; a broken bundle fails the run | yes | not a check — a build proven by CI exit code | Actions run history |
| Release / publish | Gate 4 checklist: repo split, public page, hostile skim | pending — no public release path exists yet | pending | HANDOVER quick state |

Rules this file operates under (contract R11): the `state:` line is machine-read by the core gate — `temporary-manual` fails the gate the moment a shipping path exists. Any new layer (deploy step, publish command, package release) gets a row **before** it ships, and its row is honest or the gate is theater.
