# Standing Contract — the b.akery kit itself

This is a live instance of [templates/standing-contract.md](templates/standing-contract.md), governing this repository. Every session that edits this kit honors these rules; the gate (`node gates/validate.mjs`) enforces the checkable ones.

## Facts

- F1. The project is **b.akery** (the "b." never expands; the pun is the point). Machine slug: **akery**. Repo: `GiantApproved/b.akery`.
- F2. The seat this kit serves is the **non-engineer operator** ("NEO" after first use): a person who owns production software and judges its evidence without writing its code.
- F3. Licensing: code and templates Apache-2.0; method prose CC BY 4.0; the b.akery name is not licensed (TRADEMARK.md). License grants on anything shipped are irrevocable — open in slices, smallest first.
- F4. The maintainer is a solo BDFL. Governance signals live in CONTRIBUTING.md; there is no CLA; contributions carry DCO sign-off.

## Rules

- R1. **The judge sits one level outside the claim.** No artifact in this kit certifies what its own author needs certified. Self-graded evidence is context, never verdict.
- R2. **Disclosure-order.** On any surface with a commitment instant (a field that collects, a button that triggers), the qualifying disclosure renders *before* the commitment point. A true claim delivered after the number is collected is a failure.
- R3. **Status vocabulary in public copy is `shipped / in-progress / private`, plus the refusal state `not planned`.** Nothing else; internal epistemic labels never ship to a reader. The four terms are defined in STATUS.md's header, and the gate's allowed set matches this rule exactly — an exemption is defined here by role or it does not exist (per L-003's boundary rule). (Amended by L-010.)
- R4. **No number without provenance.** Any figure in public copy carries a reproducible source per the calculation-provenance format, or it does not ship.
- R5. **Claims carry their scope on both axes.** The seat: "failure modes made non-recurring" is claimed for the non-engineer-owner seat, in the same sentence, every time. The assurance boundary: the gates improve build consistency and non-recurrence — they never claim to replace security review, domain validation, or engineering oversight for high-risk systems, and every public claims-surface says so. Claims and boundary are audited together at ship time: no claim sentence on a surface promises more than the boundary it ships beside permits. (Strengthened by L-011, L-012.)
- R6. **Escaped failures enter LEDGER.md before the fix lands.** The entry names the failure, the standing rule it mints, and the gate (or "procedural" if not yet mechanized). The same failure class recurring after its rule is a system defect, tracked as such.
- R7. **Every dated statement uses the system clock at write time** (`date -u`), never an inferred date. (Minted by L-002.)
- R8. **Structured data crosses tool boundaries as structured data**, never re-encoded as strings; harness-supplied values are verified non-placeholder before an artifact is accepted — and stamps are compile-time constants baked into scripts, never runtime arguments, because the seam failed twice. (Minted by L-001; strengthened by L-007.)
- R9. **No estate material.** Nothing enters this kit from the wound-down business's code, data, or brand; case studies are narrative about already-public facts.
- R10. **Vibes are voice; claims pass gates.** The looking-glass aesthetic lives in tone and design, never in a factual claim.
- R11. **Rituals ship as artifacts, and enforcement is causal.** Every non-negotiable step produces a named artifact a gate checks for; a gate is enforced only when a planted violation fails the canonical shipping command; temporary manual modes carry machine-readable expiries — and every medium variant of the method ships its enforcement translation: the medium's external anchor named, each ritual mapped to a checkable in-medium artifact. (Minted by L-004; strengthened by L-009.)
- R12. **Core checks are versioned and additive.** The kit ships a target-project validator profile distinct from its self-checks; project checks extend the core, never replace it; disabling a core check requires a recorded owner-approved exception. (Minted by L-005.)
- R13. **Licensing obligations ship as artifacts.** Attribution travels as a gate-checked template footer with an honest removal path; installs record kit source identity and digest, and stop rather than reconstruct an unreadable bundle. (Minted by L-006.)
- R14. **Rulings bind only through the read-back, inside the operating envelope.** No owner preference stands until the owner confirms the session's read-back of the minted rule and its scope; committed rulings are never edited in place; sessions are serialized and owner-attended — no scheduled job or concurrent writer touches rulings or ledger until a concurrency design exists; within that envelope, the backdating exposure is accepted in writing here. (DR-005, ratified 2026-07-22.)
- R15. **The harness governs; it does not own.** Harness authority is observe, describe, test, record, and block — repair of the governed project always requires the owner's separate authorization. A finding is not permission; a red result is a valid completed outcome; install and upgrade diffs are classified by ownership layer (core / adapter / governed / unrelated) before completion is claimed. (Minted by L-008.)
