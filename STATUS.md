# STATUS

Component status in receiver language. Four terms, defined once: **shipped** — in this kit, gated, usable today. **in-progress** — named and being built; not here yet. **private** — exists, deliberately unpublished until it passes its own gates. **not planned** — a standing refusal, governed by a pre-commitment, not a roadmap gap.

| Component | Status | Note |
|---|---|---|
| Standing contract template | shipped | `templates/standing-contract.md` |
| Correction ledger template | shipped | `templates/correction-ledger.md` |
| Calculation provenance template | shipped | `templates/calculation-provenance.md` |
| Render-and-look log template | shipped | `templates/render-and-look-log.md` |
| Versioned core gate (`gates/core.mjs`) | shipped | copied verbatim into projects; extend, never replace (contract R12) |
| Kit gate profile (`gates/validate.mjs`) | shipped | core + kit-only checks; the worked example of extending |
| Project gate template (`templates/gates/validate.mjs`) | shipped | project profile scaffold with recorded-exception config |
| Bite log (`gates/BITE-LOG.md`) | shipped | dated fail-restore-pass proofs; gate-checked (contract R11) |
| Enforcement matrix (`gates/ENFORCEMENT.md`) | shipped | per-layer causality map + machine-read manual-mode expiry |
| Planted-error protocol | shipped | `gates/README.md` §3 |
| Disclosure-order rule | shipped | the protocol; its mechanized check is in-progress |
| Kit's own contract + ledger (self-application) | shipped | `STANDING-CONTRACT.md`, `LEDGER.md` |
| Agent install prompt | shipped | `INSTALL.md` — paste into any agent; the owner answers business questions only |
| Local MCP server (planned `npx akery`) | in-progress | stdio, local-first; a remote endpoint is barred by the hosted-layer instrument |
| Pre-registered instruments | shipped | `instruments/` |
| Standalone worked example project | in-progress | self-application is the current example |
| Live voice-callback demo | shipped | live on the evidence page; its phone field shipped in the same release as the dialing callback, per the rule that it never could before |
| Credentials guide | shipped | `CREDENTIALS.md` — vault pattern; keys never appear in chat |
| Single-file bundle generator | shipped | `scripts/build-flatpack.mjs` — whole kit as one fetchable markdown file |
| Recipe cards (agent skills) | shipped | `skills/` — cleanup, editor-in-chief, ledger, ship-check; owner names the chore |
| Ruling entry format (frozen, DR-005) | shipped | `templates/rulings.md` — read-back-gated, append-only, gate-validated |
| Card lineage artifact | shipped | `gates/LINEAGE.md` — kit-owned manifest + rename log; renames blocked pending respec |
| Rulings layout (shared file vs per-card tails) | in-progress | decided by the head-to-head trial; parity ships the donor-evidenced format |
| Editorial pass on public copy | shipped | reader-facing prose passed pre-publish; the ledger keeps its written form — append-only records don't get restyled (L-010) |
| Reasoning engine (dialectic) | private | ships v0.2 when it passes its own gates, Apache-2.0 (decision record DR-001) |
| Research layer (orchestration substrate) | private | thesis writing publishes; code stays on its own clock |
| Hosted anything | not planned | see `instruments/hosted-requests.md` — a pre-commitment, not a roadmap item |
