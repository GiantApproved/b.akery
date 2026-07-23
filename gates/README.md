# Gates

A gate is a check that blocks a release. Not a warning, not a dashboard — if it fails, nothing ships. Gates exist because rules that depend on memory die quietly; the correction ledger mints the rules, and the gates are where rules stop being promises. The standard the whole directory serves: **a passing release command proves the promises encoded in the contract.**

## 1. Two modules, one command (contract R12)

```
node gates/validate.mjs
```

The gate is two files. **`core.mjs`** is the versioned, portable discipline — contract structure, ledger fields and dates, cross-references in both directions, the placeholder scan with its role-based exemptions, the attribution footer, the bite log, and the enforcement-state marker. It is copied verbatim into projects and never edited. **`validate.mjs`** is the project profile — it calls the core, then adds this repository's own checks (STATUS vocabulary, instruments). Project checks extend the core; they never replace it, and disabling a core behavior requires the owner's recorded exception in the config. Wire the one command into the canonical outermost shipping path so a failure exits nonzero before anything ships — running it side-by-side is not enforcement (ledger L-004). The per-layer wiring map lives in [ENFORCEMENT.md](ENFORCEMENT.md).

## 2. Verified to bite

Every check class carries a dated fail → restore → pass proof in [BITE-LOG.md](BITE-LOG.md) — the artifact, not a narration (ledger L-004). Historical footnote worth keeping in view: the placeholder scan's first clean run failed *legitimately*, flagging the ledger entry that documents the placeholder bug — that mention-versus-use flaw became [ledger L-003](../LEDGER.md) and the role-based exemption. The gate's first catch was its own author.

## 3. Planted-error protocol

When you add or change a gate, prove it bites the same day:

1. Introduce a known-bad artifact of exactly the class the gate exists to catch.
2. Run the gate. It must fail, loudly, naming the problem.
3. Restore, run again, confirm clean.
4. Record the proof in [BITE-LOG.md](BITE-LOG.md) with its date. A gate without a dated bite entry is `in-progress`, not `shipped`.

Plant errors in the real files, not fixtures — a gate that only bites test fixtures has never been tested.

## 4. The disclosure-order rule (protocol; mechanized check in-progress)

On any surface with a **commitment instant** — a field that collects something, a button that triggers an action — every disclosure that qualifies the commitment must render *before* the commitment point, in reading order. A true sentence delivered after the phone number is collected is a failure, not a footnote.

To check by hand today: for each collecting surface, list what a reasonable person would want to know before committing; confirm each item appears earlier in the page's reading order than the input it qualifies. The mechanized version (DOM-order assertion in CI) is tracked in STATUS.md.

## 5. What a green run establishes — and what it cannot

A green run establishes exactly this: every promise currently encoded as a check ran against this release on the canonical shipping path, and none failed.

It cannot establish that the encoding captures what the owner actually meant. It cannot establish that a check has no false negatives — this repository's own placeholder scan misread mention as use on its first clean run ([L-003](../LEDGER.md)). And it says nothing about promise classes no check yet covers.

The distance between the standard at the top of this page and any single green run is exactly what the [correction ledger](../LEDGER.md) records. Every escape becomes a newly encoded promise, so what a green run establishes only grows.
