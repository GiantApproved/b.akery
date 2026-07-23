# Render-and-Look Log — template

Gates catch what can be mechanized. Your eyes catch the rest: the page that renders but reads wrong, the layout that passes every check and still looks broken on a phone. This log makes human looking a *gate* — a dated record that a person actually saw what shipped, at real sizes, before it shipped. It is deliberately the least automatable artifact in the kit, because its whole point is the part that doesn't automate: the owner's judgment.

**How to use:** copy to your project as `RENDER-LOG.md`. No user-facing change deploys without an entry. Look at the real render — light and dark, phone and desktop — not a screenshot someone summarized for you.

---

## Entry format

```markdown
## <YYYY-MM-DD> — <what changed, one line>

- **Surfaces looked at:** <pages/screens, with sizes — e.g. 375px and 1280px, light + dark>
- **Commit/artifact reviewed:** <the exact commit SHA or immutable preview the eyes were on>
- **Looked by:** <the human's name — a person, not a tool>
- **Verdict:** ship | fix-first
- **Caught:** <anything the looking found that the gates didn't — or "nothing", which is fine and still worth recording>
```

## Rules

- **"Looked" means looked.** Opening the page and scrolling it is the act. A passing build is not an entry; a tool's screenshot description is not an entry.
- **Record the "nothing" entries.** A log that only has catches is a log nobody trusts; the boring entries are what make the interesting ones evidence.
- **Anything caught here that a gate could have caught becomes a ledger entry.** The log feeds the ledger; the ledger feeds the gates; the gates shrink what the log has to catch. That loop is the system.
- **A preview is not a release.** A mechanically-green, owner-only preview may exist for review; production promotion requires a `ship` verdict here naming the exact commit or artifact reviewed. "The owner saw some version" is not a verdict on this version.

---

<sub>Maintained with the **b.akery** method — b.akery.org.</sub>
