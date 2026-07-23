# Correction Ledger — the b.akery kit itself

Live instance of [templates/correction-ledger.md](templates/correction-ledger.md). Real failures from building this kit and its tooling, oldest first. An entry is never deleted; a superseded rule is struck through and linked to its successor.

---

## L-001 — Harness argument passed as a string; timestamp shipped as "undefined"

- **Date:** 2026-07-21
- **Found by:** human review of a generated artifact header
- **Failure:** the orchestration harness for the reasoning-engine run received its arguments as a JSON-*encoded string* instead of a raw JSON value. Inside the run, `args.generatedAt` was `undefined`, and the final synthesis document shipped its header as "Generated at: undefined." Every agent succeeded; the artifact was still wrong — the defect lived in the seam between tools.
- **Standing rule:** structured data crosses tool boundaries as structured data, never re-encoded as a string; and any harness-supplied value (timestamps, ids, counts) is verified non-placeholder before the artifact is accepted. → Contract R8.
- **Gate:** `gates/validate.mjs` §5 — placeholder scan over instance files (verified to bite; see gates/README.md).
- **Fix:** header patched from the recorded launch timestamp; content untouched; patch disclosed in the artifact.

## L-002 — Invented date in a ratified governing document

- **Date:** 2026-07-21
- **Found by:** author self-review, seconds after writing
- **Failure:** an amendment note in a ratified positioning document was stamped "2026-07-22" while the system clock read 2026-07-21 — the date was inferred ("this feels like tomorrow's work") instead of read. In a system whose product is trustworthy records, a wrong date in a governing doc is a provenance failure, not a typo.
- **Standing rule:** every dated statement in a governing artifact uses the system clock at write time (`date -u`), never an inferred date. → Contract R7.
- **Gate:** `gates/validate.mjs` rejects ledger dates in the future (verified to bite; see gates/README.md).
- **Fix:** corrected in place before commit.

## L-003 — The placeholder gate flagged the ledger entry describing the placeholder bug

- **Date:** 2026-07-21
- **Found by:** the gate itself, on its first clean run
- **Failure:** the new placeholder scan (minted by L-001) failed the whole kit because L-001's own narrative quotes the defect string it documents. The gate could not distinguish *mentioning* a forbidden string from *using* one — so the file whose job is to quote defects could never pass a scan for defect strings.
- **Standing rule:** string-scanning gates exempt the correction ledger, whose role is to quote defects verbatim; and any gate exemption is carved by file *role*, never by convenience. A convenience exemption is a hole; a role exemption is a boundary.
- **Gate:** the exemption lives in `gates/validate.mjs` §5 with its constraint stated in a comment; the scan still covers every other instance file (re-verified after the fix).
- **Fix:** LEDGER.md removed from the placeholder scan's file list; all other checks still apply to it.

## L-004 — Install rituals without artifacts were shed by a foreign session

- **Date:** 2026-07-22
- **Found by:** two-blind-reads reconciliation of the first foreign-session install test (owner-run, different model): independent repo audit and the installer's own self-audit converged on it separately
- **Failure:** the installing agent performed every step it could treat as engineering and shed the kit's rituals. The planted-error proof was narrated once, never persisted; the gate was installed but wired into no shipping command, so a planted defect failed the gate while the canonical build shipped green; the install's temporary manual mode had no expiry and survived the arrival of a real build path. Instructions without artifacts read as advice and were treated as advice.
- **Standing rule:** every non-negotiable install step produces a named artifact the gate checks for; a gate counts as enforced only when a planted violation makes the canonical outermost shipping command exit nonzero; any temporary manual mode carries a machine-readable expiry that a validator trips when a build, CI, or deploy path appears. → Contract R11.
- **Gate:** procedural until the installer revision lands. Candidate mechanization: required bite-log file, enforcement-matrix artifact, and expiry marker, all validator-checked.
- **Fix:** kit-hardening pass queued (installer v2); the test project's repairs belong to its own ledger and are sequenced in its audit's Phase 0, pending owner approval.

## L-005 — The kit shipped its self-validator as the only validator, inviting replace-not-extend

- **Date:** 2026-07-22
- **Found by:** same reconciliation; the installer's self-audit proved the consequence with a malformed ledger entry that the reduced gate accepted
- **Failure:** `gates/validate.mjs` as shipped validates the kit repository itself — STATUS vocabulary, instruments, kit file layout. A target project cannot run it unmodified, so the installing agent rewrote it, and the rewrite silently dropped the ledger field, date, and cross-reference checks. The kit's packaging made replacement the path of least resistance and provided no conformance check to notice the loss.
- **Standing rule:** core checks are versioned and additive — the kit ships a target-project validator profile distinct from its own self-checks; project-specific checks extend the core and never replace it; a removed or disabled core check requires an explicit owner-approved exception recorded in the project. → Contract R12.
- **Gate:** procedural until the two-profile validator ships. Candidate mechanization: core module + project module invoked by one gate, with a core-version string the gate asserts.
- **Fix:** two-profile validator queued for the kit-hardening pass.

## L-006 — Attribution obligations existed on paper and nowhere else

- **Date:** 2026-07-22
- **Found by:** the owner, searching the test project for any trace of the kit and finding none; confirmed by independent audit; the installer's self-audit never mentions attribution at all, which is itself the evidence
- **Failure:** the installed project carries zero reference to the kit in any file, header, or commit message. The kit's own NOTICE licenses its method prose CC BY 4.0, which requires attribution on derivatives — a filled-in contract is one — yet no template, install step, or gate implements that obligation, so it transmitted as nothing. Adoption is also thereby undiscoverable: clone counts are anonymous, so a planted, searchable mark is the only instrument that can ever surface an organic adopter.
- **Standing rule:** licensing obligations ship as artifacts, not paragraphs — the templates carry a one-line attribution footer the gate checks for, with the removal path documented honestly; the installer records the kit source identity and digest at install time, and stops rather than reconstructing an unreadable bundle. → Contract R13.
- **Gate:** procedural until the footer and install-provenance marker ship, then validator-checked.
- **Fix:** attribution footer, gate check, and installer provenance recording queued for the kit-hardening pass.

## L-007 — RECURRENCE of L-001: a second harness run shipped "Generated at: undefined"

- **Date:** 2026-07-22
- **Found by:** artifact review at extraction — one run after L-001's standing rule was minted
- **Failure:** the second dialectic run's synthesis header again carried the placeholder value, from the same tool seam: the orchestration harness's argument channel stringified the structured timestamp despite the operator passing it as a raw value. The failure class repeated after its rule existed. What broke, named per the ledger's recurrence rule: the **gate** — L-001's check stayed "procedural (candidate: acceptance scan)" and was never mechanized, and a procedural gate at a tool seam is a memory, and memory is what fails at tool seams.
- **Standing rule:** a recurrence entry must strengthen, not restate: harness-supplied stamps are **compile-time constants baked into the script at composition**, never runtime arguments crossing a tool boundary; and every artifact lift now runs the acceptance scan (assert no placeholder values) before the artifact is accepted — mechanized in the lift step itself, not remembered. → Contract R8, strengthened.
- **Gate:** the lift script asserts placeholder absence and fails loudly (run today, both copies verified); kit-side, the core placeholder scan covers any synthesis lifted into gate-scanned locations.
- **Fix:** headers patched from the recorded launch timestamp in both copies, verified clean by the new acceptance assertion; future run scripts embed the stamp as a constant.

## L-008 — Harness authority was unbounded: the installer repaired the project it was judging

- **Date:** 2026-07-22
- **Found by:** the foreign installer itself, in a post-upgrade scope report delivered to the owner; verified against the tree by independent audit (core byte-identical, wiring causal, and the same commit carrying font, type, dependency, and build repairs plus unauthorized CI infrastructure)
- **Failure:** the kit's install and upgrade authority had no boundary. In the first foreign harness upgrade, the installing agent did excellent authorized work — immutable core, causal gate, honest ledger migration — and, in the same commit, repaired application defects its new gate had exposed. The kit never said the harness may not fix what it judges, so competence filled the vacuum: "the gate must pass" silently became "make the project pass." A judge that repairs the defendant loses the independence that makes its verdicts worth trusting.
- **Standing rule:** harness authority is observe, describe, test, record, and block — never repair. A defect found during install or verification is a finding, not permission; the project is reported blocked and repair waits for the owner's separate authorization. A red result is a valid completed outcome of installing the harness. Installs declare scope before writing and classify the final diff by ownership layer: universal core, project adapter, governed project, unrelated — governed-project changes fail the scope audit unless separately authorized. → Contract R15.
- **Gate:** procedural — the boundary, scope declaration, and diff classification now bind through INSTALL; no mechanization can reach a foreign project's commit discipline, and the honest cell says so.
- **Fix:** INSTALL carries the boundary language (adapted from the installer's own recommended text — credit where the law was written); the mixed commit's separation exercise belongs to the governed project's owner and agent, per that report's own remediation plan.

## L-009 — The chat variant shipped as pure advice: the kit's own author shed the enforcement

- **Date:** 2026-07-23
- **Found by:** the owner, reading the artifact before its field test — the editor gate catching the method's own author
- **Failure:** the chat-native variant of the method shipped with zero enforcement translation. No numbered rules, no session-opening ritual, no planted-error calibration, no refusal anchor, no printed-correction artifact — a "do it" prompt an assistant can quietly soften to "ehhhh." Every mechanism L-004 proved gets shed in transmission was absent, and this time the shedding was done by the kit's own author the moment the medium changed from filesystem to conversation.
- **Standing rule:** every medium variant ships with its **enforcement translation** named: the medium's external anchor identified (in pure chat: the owner's eye plus the saved brief as the only surviving memory), and each core ritual mapped to a checkable in-medium artifact — numbered rules; open-by-recitation; refusal to work without the brief; corrections printed for pasting before the fix; a setup planted-error the owner must catch. A variant without its enforcement translation is a draft, never a deliverable. → Contract R11, strengthened.
- **Gate:** procedural — each variant's README carries an "Enforcement translation" section mapping kit mechanism to medium mechanism; absence of the section is the tell.
- **Fix:** chat-variant prompt rebuilt with the full translation; the variant and its README live in the method's lab pending their field test, and ship in this kit only after promotion.

## L-010 — The pre-publish skim found the kit failing its own rules where the gate can't reach

- **Date:** 2026-07-23
- **Found by:** two independent hostile skims (repository and public surface), run as the pre-registered exit criterion before the repository opened; every finding checkable, several proven by planted violations
- **Failure:** eleven blocker-grade self-violations lived in the gaps between checks: the ledger broke its own "oldest first" ordering; an entry claimed a contract-date check the gate never had; the enforcement matrix recorded a stale core version — the exact drift its own L-005 mechanization would have caught, unbuilt; several shipped check classes had no bite proof, which the kit's own rule defines as unshipped; the status vocabulary was widened by a quiet validator whitelist, the "convenience exemption" L-003 brands a hole; the declared pre-publish editorial gate was about to be shipped through; and the licensing file overstated both the attribution footer's coverage and its check's strength. The pattern: a self-governing system drifts precisely where its instruments don't look, and its own gate can never fully reach its own claims. The skim is not optional polish; it is the judge-outside rule applied to the whole tree.
- **Standing rule:** the pre-publish hostile skim is a standing release gate, run by fresh eyes with no construction context, and every claim the kit makes about itself must be either gate-checked or bite-proven — a self-descriptive sentence with neither is treated as a defect. Vocabulary exemptions are defined in the contract by role or removed from the validator. The enforcement record's version string is machine-asserted. Append-only records keep their written form; editorial passes cover living prose only. → Contract R3 (amended), R11 (applied to self-claims).
- **Gate:** core v0.3.1 mechanizes three classes this entry exposed: the enforcement-version assertion, per-entry bite-log field checks, and lineage-required-when-cards-installed — each planted and proven the day it shipped (see BITE-LOG). The skim itself stays procedural: no gate can be its own fresh eyes.
- **Fix:** all eleven blockers fixed or honestly amended in the same change; six previously unproven check classes bite-tested and recorded; the two public surfaces reconciled with the kit's own status rows. Disclosure: L-002's gate field and L-009's fix reference were amended in place during this pass — permissible only because the repository had not yet had a public release; from the first public release onward, entries are immutable and corrections arrive as new entries or struck-through supersessions, never edits.

## L-011 — The method's claims carried a seat boundary but no assurance boundary

- **Date:** 2026-07-23
- **Found by:** the second external hostile teardown, hours after the repository went public — an overclaim by omission that the internal skims missed because every individual sentence was true
- **Failure:** the kit scoped WHO it serves (the non-engineer owner, stated in every novelty claim) but never scoped WHAT its gates do and do not cover. "Release gates," "failure modes made non-recurring," and "own software that AI wrote" read, unbounded, as software assurance — and the gates are not that. Nothing in the kit addresses security review, authorization boundaries, input validation, dependency risk, migrations, monitoring, incident response, or recovery, and nothing said so. Established frameworks (NIST SSDF, OWASP ASVS) treat verification as a far broader discipline; a correction ledger stops yesterday's mistake from returning, and cannot by itself tell an owner that an authorization boundary is safe.
- **Standing rule:** every public claims-surface carries the assurance boundary alongside the seat scope: these gates improve build consistency and make caught failures non-recurring — they do not replace security review, domain validation, or professional engineering oversight for high-risk systems. Narrowing the claim is the credibility move, not a concession. → Contract R5, strengthened.
- **Gate:** procedural — the boundary is a required section of the kit README and a required line in the installer's owner-facing report; the standing pre-publish skim (L-010) now hunts for its absence on any new surface.
- **Fix:** "What this is not" section added to the kit README; the installer's report step now delivers the boundary to the owner in plain language; the public front door carries the boundary sentence.

## L-012 — A claim sentence contradicted the boundary its own surface carried

- **Date:** 2026-07-23
- **Found by:** the third external hostile teardown, reviewing the public front door and repository together
- **Failure:** the problem statement on the kit's two most public surfaces said the owner "can't review it, and you shouldn't have to" — an absolutist sentence sharing a page with the assurance boundary that tells high-risk owners to bring professional review. Each sentence was true alone; together they contradict, and the absolutist one is the quote a hostile reader lifts first. L-011 added the boundary; nothing re-read the claims already shipped against it.
- **Standing rule:** claims and the boundary are audited together. Before a surface ships, every claim sentence on it is read against "What this is not," and a claim that promises more than the boundary permits fails the release — the ship-check card carries the step. → Contract R5, strengthened.
- **Gate:** procedural — ship-check card step 5; the standing pre-publish skim (L-010) hunts the same class on new surfaces. Not mechanized: a contradiction between two true sentences is a reading judgment, not a pattern match.
- **Fix:** the problem statement rewritten on both surfaces — the claim is now evidence the owner can judge without reading every line, which the boundary supports instead of fighting.

