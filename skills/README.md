# Recipe cards

Pre-written instructions your agent follows for recurring chores. You never read them. You name the chore; the agent does it the same way, every time.

## The cards

| Say this to your agent | What happens |
|---|---|
| "Run **cleanup**" | Branches pruned, stray files dealt with, docs matched to reality, everything committed with a note for next time |
| "Edit this like the **editor-in-chief**" | Public copy tightened and de-jargoned. What any claim *says* never changes |
| "Make a **ledger** entry for this" | The failure you just found gets recorded, with its permanent rule, before anything is fixed |
| "Run the **ship-check**" | Every release gate runs, you look at what's shipping, and nothing goes out unverified |

## Why this matters to you

Without cards, quality depends on what you remember to ask for. With them, the chores have names, and naming one is the whole instruction. Your agent stops improvising the boring parts.

## For engineers

Each card is a `SKILL.md` with name/description frontmatter, one directory per skill, portable prose inside. Install: agents with a native skill system load the directories directly (Claude Code: copy into `.claude/skills/`); any other agent simply reads the file when the chore is named. Cards were pattern-ported from a working operator practice with all project-specific values stripped; provenance notes are in each file.

**Translation-layer rule (binds every card):** assume the owner understands apps and integrations. Assume plugins, skills, prompts, and anything meta to LLM function is foreign, including development infrastructure and security tooling. Explain those in terms of what they do for the owner's business, or don't explain them at all.

**When the owner corrects you (binds every card — DR-005):** read back the rule you heard and the scope you'll apply it to, in their words, and wait for their yes — the read-back confirmation is what makes a preference stand, not the utterance. Then append it as a dated ruling with their verbatim words (format: `templates/rulings.md`), surface any collision with a standing ruling inside the same read-back, and never edit a committed entry. Before running any chore, read the standing rulings for that card and honor them. To the owner, all of this is one sentence: "Noted — that's now a standing preference; I'll follow it every time."
