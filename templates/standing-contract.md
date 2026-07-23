# Standing Contract — template

The standing contract is the file your AI tool reads at the start of every session: the facts of your business the software must never get wrong, and the rules every build must honor. It is written in plain language because *you* are its author and its judge. It is the difference between re-explaining your business every session and owning a system that already knows.

**How to use:** copy this file to your project root as `STANDING-CONTRACT.md`. Fill both sections. Point your AI tool at it first, every session ("Read STANDING-CONTRACT.md before doing anything"). When a correction ledger entry mints a new rule, add it here with a pointer to the entry that minted it.

---

## Facts

Things that are simply true, that the software must reflect. One line each, numbered `F1…`, specific enough to be checkable.

> - F1. We sell &lt;what&gt; to &lt;whom&gt; at &lt;price basis&gt;. Prices come from &lt;source of truth&gt;, nowhere else.
> - F2. The words &lt;internal jargon list&gt; never appear on customer-facing surfaces.
> - F3. &lt;Metric&gt; means &lt;exact definition, with its zero-point&gt;. Any surface using it uses this definition.

## Rules

Standing rules every session must honor, numbered `R1…`. Two kinds: rules you wrote on day one, and rules **minted by ledger entries** (link each to its entry — rules with a scar attached get honored).

> - R1. No number ships without provenance (see calculation-provenance format).
> - R2. Nothing deploys unless the gates pass.
> - R3. &lt;Rule minted by a real failure&gt;. → Minted by L-&lt;n&gt;.

## Rules for the contract itself

- Keep it short enough to be read every session. If it grows past roughly two pages, it has stopped being a contract and started being documentation — split the detail out and keep the rules here.
- Facts change; the contract changes with them, dated. A stale contract is worse than none, because it is trusted.
- The contract binds the *tool and the session*, not the owner. You can change any rule — in the file, dated, never silently in a prompt.

---

<sub>Maintained with the **b.akery** method — b.akery.org. This origin line is asked for by the method's prose license (CC BY 4.0) and checked by the gate; the honest removal path is in the kit's NOTICE.</sub>
