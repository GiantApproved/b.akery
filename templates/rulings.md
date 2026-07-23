# Rulings — template (entry format FROZEN, v0.1 · DR-005)

Rulings are the owner's standing preferences for how chores run — captured the moment feedback is given, binding every future session. The **entry format below is frozen**; where entries live is still under trial (this template expresses the shared-file candidate; the per-card-tail candidate embeds identical entries at the bottom of each card). Both layouts express the same entries, so nothing recorded now is lost whichever layout wins.

**The capture protocol (the part that makes a ruling real):**

1. The owner says something that should persist ("stop doing X," "always phrase it like Y").
2. The session **reads back** the rule it heard and the scope it will apply to, in the owner's language. *No rule stands until the owner confirms the read-back* — the utterance alone is not ratification; interpretation is where drift enters.
3. If the new ruling collides with a standing one for the same card, the session surfaces the collision inside the read-back and the owner resolves it there. The loser is struck through and linked, never deleted.
4. The entry is appended. Committed entries are never edited in place. A card's current state is its section's last entry, in file order.

To the owner this whole protocol is one sentence: "Noted — that's now a standing preference; I'll follow it every time."

---

## Entry format

```markdown
## Card: <card name>

### RU-<n> — <one-line name of the preference>

- **Date:** <YYYY-MM-DD, system clock — never inferred>
- **Owner said:** "<their words, verbatim>"
- **Rule:** <the minted rule — what the session will now always do>
- **Scope:** <where it applies: which surfaces, which situations>
- **Confirmed:** <the read-back confirmation — when and how the owner said yes>
- **Card:** <card name — must match the section header above; the gate checks they agree>
```

## Rules for this file

- **Append-only.** Supersession is `~~strikethrough~~ — superseded by RU-<m>`, in place, linked. History is the asset.
- **The verbatim quote is non-negotiable.** The owner's words are the anchor the minted rule is audited against.
- **Rulings that bind more than one card** promote to the standing contract; that judgment rides the next capture's read-back, not a background process.
- **Operating envelope (DR-005):** this file assumes serialized, owner-attended sessions. No scheduled job or concurrent session writes rulings until a concurrency design exists.

---

<sub>Maintained with the **b.akery** method — b.akery.org.</sub>
