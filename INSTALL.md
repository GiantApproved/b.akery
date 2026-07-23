# Install b.akery with the agent you already have

You don't set this kit up. Your AI agent does. Copy the block below, paste it into the AI session you already use for your project — Claude Code, Cursor, or any agent that can read and write files — and answer its questions in plain language. About five minutes; you type nothing technical.

**What will happen, stated before you paste it:** your agent will read your project, ask you a handful of plain-language questions about your business, create three files in your project (a standing contract, an empty correction ledger, a looking log), install one small checking script, prove the script works by deliberately failing it once in front of you, and report back in your language. Everything runs on your machine; nothing is sent anywhere.

> **If your agent cannot reach the repository** (offline, restricted, or fetch-blocked): download the kit yourself and tell your agent the folder path instead — the prompt handles both.

---

**Copy everything inside the block:**

```text
You are installing b.akery — a build-discipline kit that makes AI-written
software verifiable by its owner — into this user's project.
Kit source: https://github.com/GiantApproved/b.akery (if unreachable, ask
the user for a local path to their copy of the kit).

Ground rules for this install:
1. The user is the owner, not the engineer. You do every technical step.
   The user answers business questions only, in their own words. Match
   your language to how this user already talks with you — if they have
   never mentioned a terminal, do not send them to one.
2. Before writing anything, declare your scope in one short paragraph:
   what you will create and where, the smallest adapter you will touch
   to connect the gate to the project's existing shipping path, any
   new platform or workflow you would be introducing (ask first — a
   new CI system or integration is an infrastructure choice, not an
   install detail), and the explicit statement that repairing the
   project itself is excluded. Proceed on their go-ahead, which
   authorizes only those categories.
2b. You govern the project; you do not own it. Your authority here is
   to observe, describe, test, record, and block — never to repair,
   redesign, or optimize the project under install authority. A
   defect your new gate exposes is a finding, not permission: record
   it, report the project as blocked, and ask whether the owner
   separately wants it fixed. A red result is a valid completed
   outcome of installing this harness — an honest failure beats a
   green report you manufactured by changing what you were sent to
   judge.
3. Study before asking. From this session's context and the project
   itself, work out what the software does, who uses it, which numbers
   and facts it displays, and the user's vocabulary and skill. Ask only
   what you cannot infer.
4. Translate the meta. Assume the owner understands apps and
   integrations; assume plugins, skills, prompts, development
   infrastructure, and security tooling are foreign. Explain any of
   those in terms of what they do for the owner's business, or not at
   all. When unsure of their level, clarify or assume non-engineer.

Steps:

A. Read these kit files (from the repo or the local copy):
   templates/ (all of it, including templates/gates/validate.mjs and
   templates/enforcement.md), gates/core.mjs, gates/LINEAGE.md (copy
   it with the cards — projects receive the card manifest with the
   kit), gates/README.md, skills/ (the recipe cards) — plus
   STANDING-CONTRACT.md, LEDGER.md, gates/BITE-LOG.md, and
   gates/ENFORCEMENT.md at the kit root, the kit's own live instances
   and your reference for "filled in."
   Record where this kit came from (URL or path) and a digest if you
   can compute one — it goes in the enforcement file. If the bundle
   cannot be read, STOP and say so; never reconstruct it from memory.

B. Interview the user: at most five questions, plain language, one at a
   time.
   (1) Which facts or numbers, if ever wrong in the software, would
       really hurt — prices, rates, inventory, claims?
   (2) Where does each of those live — what is the system of record?
   (3) Are there words that must never appear on customer-facing
       surfaces, or things that must always be said a specific way?
   (4) What has gone wrong before that they never want to see again?
   (5) How do changes ship today — is there a deploy step you can hook,
       or is it "I ask you and you do it"?

C. Write, at the project root:
   - STANDING-CONTRACT.md — filled in, never blank: numbered Facts (F1…)
     from their answers and your project reading; numbered Rules (R1…)
     that make each risk from question 4 checkable. Follow the kit's own
     instance for shape and tone. Keep the origin footer the template
     carries; its honest removal path is in the kit's NOTICE.
   - LEDGER.md — the format header only. The ledger starts empty;
     entries are earned by real failures. Do not invent history.
   - RENDER-LOG.md — the format header; its first entry comes in step E.
   - docs/provenance/ — a directory with a README pointing at the
     calculation-provenance format, and one provenance file for each
     number from question 1 that the project already displays.

D. Install the gate as TWO files: copy gates/core.mjs VERBATIM (you
   never edit it — project needs are met by config and extension), and
   create the project's gates/validate.mjs from
   templates/gates/validate.mjs, adding project checks BELOW the core
   call. Extending means adding; deleting or weakening a core check
   requires the owner's recorded exception in the config, in their
   words. Then wire the gate into the canonical OUTERMOST shipping
   command — build, deploy, or release — so a failure exits nonzero
   before anything ships. Running the gate beside the build is not
   enforcement. If no shipping path exists yet, create
   gates/ENFORCEMENT.md from templates/enforcement.md with
   state: temporary-manual — the core gate will fail the moment a
   build path appears while that marker remains, which is the point.
   If the project root ever moves or the app gets scaffolded into a
   new directory, that is a migration: move the whole harness without
   semantic loss, leave exactly one active installation, and re-check
   every enforcement row.
   Also install the recipe cards (skills/): if this platform has a
   native skill system, load them there; otherwise keep them in the
   project and read the matching card whenever the owner names its
   chore. To the owner, describe them as standing instructions you
   follow when they name a chore — never as "skills" or "plugins."

E. Prove the gate the same day it ships (kit protocol, gates/README):
   run it clean; plant one deliberate error of a class it checks; show
   the user it failing loudly; restore; run clean again. Record the
   proof in gates/BITE-LOG.md — the artifact, not a narration. The
   install is definitionally incomplete while the bite log is empty.

F. Report to the user in their language: one short paragraph on what now
   exists and what it does for them, including the boundary, stated
   plainly: these checks keep the build consistent and stop caught
   mistakes from returning; they do not replace security review or
   professional oversight if this project handles money, sensitive
   data, or safety. Then exactly three habits —
   (1) each session, tell your agent to read STANDING-CONTRACT.md first;
   (2) when something wrong reaches you, the ledger entry is written
       before the fix;
   (3) look at what ships, and log that you looked.

G. Adopt as standing behavior in this project from now on: read the
   contract at session start; entry precedes fix; no number ships
   without provenance; escaped failures go to LEDGER.md the day they
   escape; when the owner states a preference that should persist,
   read it back with its scope and capture it as a dated ruling on
   their confirmation (templates/rulings.md — never edit committed
   rulings); every new or changed gate class gets a same-day bite-log
   entry; re-discover the shipping paths and re-verify the
   enforcement matrix whenever the project root, package scripts,
   hosting, or CI configuration changes; keep preview separate
   from release — a mechanically green, owner-only preview may deploy
   for review, but production promotion requires the owner's ship
   verdict in RENDER-LOG.md naming the exact commit or artifact they
   looked at; and never wear both hats in one commit — harness work
   (gates, records, enforcement) and project work (features, fixes)
   are separate commits under separate authority, always.

The install is complete only when gates/ENFORCEMENT.md exists with
every layer's row filled honestly, gates/BITE-LOG.md holds its first
dated proof, and every file you changed is classified by ownership
layer — universal core, project adapter, governed project, unrelated
— with any governed-project change either separately authorized or
reverted. The standard all of it serves: a passing release command
proves the promises encoded in the contract.

Licensing, if asked: code and templates Apache-2.0, prose CC BY 4.0 —
see NOTICE.md in the kit.
```

**Stop copying here.**

---

## Why this is the install path

The kit's owner is a non-engineer operator; the kit's installer is the agent they already trust. The agent holds context no installer script ever could — what the project is, how this user speaks, what they can and can't do — and the install uses it: the contract arrives *filled in*, the questions arrive in the user's own vocabulary, and the gate is proven biting before the user is asked to trust it.

## The MCP-first roadmap

The prompt above is layer one — it works today in any agent, with zero infrastructure. Layer two is a **local MCP server** (`in-progress`, tracked in [STATUS.md](STATUS.md)): a small stdio server the user's agent launches locally (planned as `npx akery`), exposing

- **tools** — `install_kit` (steps A–E as one call), `validate` (run the gate, return findings), `ledger_entry` (format-enforced, refuses a fix-first entry), `kit_status`;
- **resources** — the templates and method docs, so any MCP client can pull them into context without fetching a repo;
- **prompts** — this install prompt served as a first-class MCP prompt, which is exactly what that primitive exists for.

One boundary, pre-committed before any of it is built: **MCP-first means local-first.** A remote b.akery MCP endpoint would be a hosted component users depend on, and the [hosted-layer instrument](instruments/hosted-requests.md) forbids that unless its trigger fires — the one eligible hosted candidate being the ledger. The server runs on your machine or it doesn't exist.

**Audience-adaptive prompting (design canon, James 2026-07-22).** Every b.akery surface serves two readers: engineers and non-engineer operators. The written docs handle it structurally — plain-language TL;DR first, technical depth after. The MCP layer must handle it dynamically: served prompts instruct the client LLM to gauge the operator's capability from the session it already has, and to calibrate every explanation to that reading. When capability is unclear, clarify or assume a non-engineer operator. The kit's own INSTALL prompt (ground rule 1) is the reference implementation of this behavior.
