# Contributing

## What this project most wants from you: evidence

The highest-value contribution here is not code. It is **evidence from your own use of the method**:

- a correction-ledger entry from your project — a real escaped failure and the rule it minted;
- a gate escape — something wrong that shipped *past* the checks, with enough detail to reproduce;
- a replication — you ran the method on your own system and are willing to say what happened, good or bad.

Open these as issues with the `evidence` label. Evidence is reviewed fast, because judging it is exactly what the maintainer does all day. A ledger entry from a stranger's project is worth more to this method than a hundred stars.

## Code contributions

Welcome, and reviewed conservatively. The maintainer is a non-engineer operator — which is the point of the project, and shapes the process honestly:

- **CI reviews first.** The same gates that check the method check your pull request. A red gate is a complete review.
- **Green gates are necessary, not sufficient.** Human review follows, slowly and carefully. Small, single-purpose changes merge; large speculative ones mostly won't.
- **Docs, templates, and prose changes** are reviewed directly by the maintainer and move faster than code.
- A future technical co-maintainer will exist someday. They will have announced themselves through the quality of their *evidence* contributions over time — commit access is earned in the issues, not the pull requests.

## Ground rules

- **Sign-off:** every commit carries a [DCO](https://developercertificate.org/) `Signed-off-by` line (`git commit -s`). There is no CLA and there will not be one.
- **Governance:** solo maintainer (BDFL). Issues are triaged weekly. "No" is a complete sentence, said kindly.
- **Scope:** this kit stays small on purpose. Feature proposals that grow its surface need a problem from the ledger, not an idea from the shower.
- **License:** contributions land under the repository's licenses (Apache-2.0 code, CC BY 4.0 prose).
