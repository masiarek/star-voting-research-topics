# Does Allocated Score deliver justified representation?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 24, 2026. The score-based definitions and their guarantees need proof or a counterexample.

**Possible venues** · Social Choice and Welfare, Mathematical Social Sciences or a computational social choice conference.

**Supporting library** · [STAR-PR methods](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/01_Learn/STAR_PR/README.md) and [examples where they diverge](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/02_Examples/method_divergences/README.md).

## Abstract

If a group is large enough for one seat and agrees on a favorite, what representation should it receive? Compare Allocated Score (a STAR-PR method), Sequentially Spent Score (SSS) and Reweighted Range Voting (RRV). Include Bloc STAR, which repeats a runoff without reducing the influence of voters who helped elect someone.

## Research question

For each rule, which groups have a representation guarantee on approval ballots and which guarantees extend to 0–5 stars? How do the answers depend on fractional allocation, sorting by weighted scores, the definition of approval and tie resolution?

## Methodology

Start with n voters, k seats and approval ballots. A group of at least ℓ × n / k voters who all approve at least ℓ common candidates is **ℓ-cohesive**. For every such group, ask which of the following conditions holds.

| Test | What the committee must provide |
| --- | --- |
| Justified representation (JR) | For ℓ = 1, at least one group member approves at least one winner. |
| Proportional justified representation (PJR) | At least ℓ winners belong to the union of the group’s approval sets. |
| Extended justified representation (EJR) | At least one group member approves at least ℓ winners. |

1. **Freeze the rule.** Specify the quota and fractional transfers for each spending rule. RRV uses reweighting. For normalized scores and weight 1 / (1 + sum of the voter’s scores for elected candidates), binary 0/1 scores give sequential proportional approval voting’s harmonic weights. Verify normalization, candidate selection and ties before transferring a theorem.
2. **Separate definitions.** On 0/5 ballots treat 5 as approval. For general scores, test multiple declared approval thresholds. Separately define a utility version that adds stars across elected candidates and specifies what a group could afford. State the exact inequality before testing it.
3. **Test the boundary.** Compare Allocated Score with a specified Monroe-style allocation on binary ballots. Check fractional quotas, exhausted support and tied supporters. Similar examples alone do not establish equivalence.
4. **Build a table of claims.** Record rule version, axiom, domain, treatment of ties and evidence. Keep proofs, checked counterexamples and searches with no counterexample separate. For a failure, publish the ballots, the group and its entitlement, every seat allocation and the violated inequality.

## Literature gap and closest prior work

Start with [JR and EJR](https://arxiv.org/abs/1407.8269), [PJR](https://arxiv.org/abs/1611.09928) and the [approval committee reference](https://arxiv.org/abs/2007.01795). Compare [additive utilities in participatory budgeting](https://arxiv.org/abs/2008.13276) and [full proportional justified representation](https://arxiv.org/abs/2501.12015). These use different premises about voter satisfaction and group entitlement.

For neighboring domains, compare [negative preferences](https://arxiv.org/abs/2101.01435), [positive and negative votes](https://arxiv.org/abs/2503.01985) and [a linear theory of multi-winner voting](https://arxiv.org/abs/2503.03082). [Proportionality and strategyproofness](https://arxiv.org/abs/2104.08594) provides a precedent for automated reasoning. Check the [earlier search notes](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/02_starpr_justified_representation.md#literature-gap-and-closest-prior-work) for alternative names of each rule.

## Cautions and framing corrections

The [solid coalition example](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/03_Criteria/solid_coalitions/README.md) asks whether a quota of voters can elect a shared favorite. JR can hold even when that favorite loses, because a group member may approve another winner. Check the actual approval sets. A violation under one threshold need not carry over to another.

## Supporting assets in star-voting-library

**Follow one ballot across seats.** Compare [Allocated Score](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/01_Learn/STAR_PR/allocated_score.md), [SSS](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/01_Learn/STAR_PR/sequentially_spent_score.md) and [RRV](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/01_Learn/STAR_PR/reweighted_range_voting.md). Track how much influence the voter retains after the first winner.

- Compare the [tabulator](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py) and [divergence search](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/find_divergence.py) with the [count-versus-weight example](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/03_Criteria/allocated_count_vs_weight/README.md).
- Use [`abc_tabulation.py`](https://github.com/masiarek/star-voting-library/blob/master/06_Other/abcvoting_tabulation_engine/abc_tabulation.py) and the [approval cross-check tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_abcvoting_crosscheck.py) for the restricted binary domain.
- Inspect the [case definitions](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/bv_election_specs.py), [registry](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/BV_registry.md) and [case list](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/bv_cases.csv) before comparing software. The [creation](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.py) and [export](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/fetch_bv_export.py) tools describe how existing examples were generated. A local proof check needs no live election.

## Execution sketch

Begin with one threshold and one synthetic profile where the group has exactly one quota. Repeat it with two allocation conventions. Try to reproduce the same representation failure across all tie orders, and record when only some orders fail. Extend the search to ℓ = 2 once the one-seat test is reproducible.

## Related questions

- [9 · Bloc STAR’s shortlist](09_bloc_star_shortlist.md) — Bloc STAR keeps remaining scores fixed. Its shortlist gives a baseline for what changes when support is spent after each seat.
- [3 · Minimal examples](03_minimal_paradox_instances.md) — Use a minimal-example search to find a small group and committee that violate a proposed guarantee.
