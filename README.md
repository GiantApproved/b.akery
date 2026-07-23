# b.akery

Plain-language contracts, a correction ledger, and release gates you can run: how a non-engineer owns software that AI wrote.

**Status:** `shipped` — the contract formats, this kit's own working instances, a runnable gate. `in-progress` — a standalone worked example; a live voice-callback demo. `private` — the reasoning engine and the research layer. Full map: [STATUS.md](STATUS.md).

---

## The problem

AI writes the code. You can't review it, and you shouldn't have to. What you can do is judge evidence, if the system is built to produce evidence you can judge. b.akery is that system. You bring intent and judgment; the kit supplies everything between: rules the build must honor, a ledger that turns every failure into a permanent rule, numbers that carry receipts, and gates that block unverified work from shipping.

The model isn't smarter. Its failure modes are made non-recurring.*

<sub>*Scope: this is a system for a non-engineer **owner** operating the loop over AI-written software. Regression tests and postmortems are old ideas. An owner who runs them without reading code is the new seat.</sub>

## Start here

You do not set this kit up. Your AI agent does.

1. Open [INSTALL.md](INSTALL.md). Copy the prompt block into the AI session you already use for your project.
2. Answer its questions in your own words. They are business questions: which numbers can never be wrong, where they live, what has burned you before.
3. When it finishes, you have three habits. Each session starts with "read the standing contract." Every failure that reaches you becomes a ledger entry before the fix. You look at what ships, and log that you looked.

That is the whole operating model. The agent does every technical step, then proves the safety check works by failing it once in front of you.

## What you get

The seven working components, plus the pre-registered instruments they answer to:

| Piece | What it does for you | Where |
|---|---|---|
| **Standing contract** | The facts your software must never get wrong, written once, enforced every session | [templates/standing-contract.md](templates/standing-contract.md) |
| **Correction ledger** | Every escaped failure becomes a dated rule. The same failure twice means the system broke, not the model | [templates/correction-ledger.md](templates/correction-ledger.md) |
| **Calculation provenance** | No number ships without the query that reproduces it | [templates/calculation-provenance.md](templates/calculation-provenance.md) |
| **Render-and-look log** | Your eyes are a gate: dated proof a human saw what shipped | [templates/render-and-look-log.md](templates/render-and-look-log.md) |
| **Release gates** | Checks that block a release, with a validator you can run today | [gates/](gates/) |
| **Credentials guide** | How your agent uses your keys without ever seeing them in chat | [CREDENTIALS.md](CREDENTIALS.md) |
| **Recipe cards** | Recurring chores your agent runs by name: cleanup, editing, ledger entries, the ship-check | [skills/](skills/) |
| **Pre-registered instruments** | The rules this project bound itself to before the evidence existed | [instruments/](instruments/) |

## For engineers

Manual install: copy [templates/](templates/) into your project, fill the contract, wire [gates/validate.mjs](gates/validate.mjs) into deploy (`node gates/validate.mjs`), and write ledger entries before fixes.

This repository runs on itself. It carries its own [standing contract](STANDING-CONTRACT.md) and [correction ledger](LEDGER.md), already non-empty: building the kit produced real failures, and their rules now gate this repo. The gate's first catch was its own author ([L-003](LEDGER.md)). One rule governs every instrument here: the judge sits one level outside the claim. Self-graded evidence is context, never verdict. Where a rule cites "DR-nnn," it refers to the method's decision records — governance decisions debated and ratified in the method's private lab; the operative content is always restated in the rule that cites it.

Shipped systems built with this method, with receipts, are documented on the [evidence page](https://jamesdnichols.com/b.akery). The standard all of it serves, named by the first foreign session ever to install this kit: **a passing release command proves the promises encoded in the contract.**

## What this is not

These gates improve build consistency and make caught failures permanently non-recurring. They are not a software-assurance system: nothing here replaces security review, authorization design, input validation, dependency auditing, backup and recovery planning, or professional engineering oversight for high-risk systems — disciplines that frameworks like NIST's SSDF and OWASP's ASVS treat as their own full practices. Best fit: websites, internal tools, workflow automation, and prototypes. If your software moves money, holds sensitive data, or can hurt someone when it fails, the kit's discipline helps and does not suffice — bring a professional review. Narrow claims are the point of this kit; this is ours.

## The honesty section

This method has one longitudinal case study: its author. That is n=1, claimed as n=1. The [retirement rule](instruments/retirement-rule.md) was written before any second case exists. It defines what would let this project claim more, and puts that evidence under the subject's control, not the author's.

## Contributing

The contribution this project values most is **evidence**: a ledger entry from your own use, a gate escape, a replication. Code is welcome and reviewed conservatively. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code and templates: [Apache-2.0](LICENSE). Method prose: CC BY 4.0. The b.akery name: [not licensed](TRADEMARK.md). Map: [NOTICE.md](NOTICE.md).
