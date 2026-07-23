# Calculation Provenance — template

Every number you publish is a claim someone can check — a customer, a buyer, a skeptic. This format makes each one carry its own receipt: where the data came from, the exact query or formula that produced it, and what it deliberately leaves out. A number that can't fill this template doesn't ship. That rule once demoted its author's best-looking statistic; the receipts for that story live on the method's [evidence page](https://jamesdnichols.com/b.akery).

**How to use:** create `docs/provenance/` in your project. One file per published figure (or one file per surface, one section per figure). Link the provenance file anywhere the number appears in source, so no one edits the number without meeting its receipt.

---

## Format

```markdown
# <the figure, exactly as published — e.g. "3.4x return on ad spend (ROAS) on $250,000 of spend">

- **Published where:** <page/section that displays it>
- **Data source:** <system of record and date range — named precisely enough to re-pull>
- **Method:** <the exact query, formula, or script — runnable, not described. Paste it.>
- **Base:** <what the denominator/population is — the thing overstatement hides in>
- **Excludes / caveats:** <what this number does NOT include, stated plainly>
- **Last re-verified:** <YYYY-MM-DD — system clock>
- **Convention:** <for any metric with a zero-point (ROAS, POAS — profit on ad spend — break-even): which convention, stated once, matching the published vocabulary>
```

## Rules

- **Never mix bases.** A figure computed on one denominator never sits next to a figure on another without both bases labeled. Mixed bases are how honest numbers assemble a dishonest paragraph.
- **Simulations are labeled simulations, everywhere they appear.** A counterfactual ("cutting X would have saved Y") is a model, not a measurement.
- **If a re-verification weakens the number, the published number changes** — the receipt never bends to protect the claim. Demoting your own statistic is the cheapest credibility you will ever buy.
- **Rounding is a display decision.** The provenance records the unrounded value; surfaces may round, the record never does.

---

<sub>Maintained with the **b.akery** method — b.akery.org.</sub>
