# Bloc STAR picks from N + 1 names

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Short-note proposal, December 22, 2026. The Library has an argument for the tie-free case. The literature search was preliminary.

**Possible venues** · Social Choice and Welfare, Mathematical Social Sciences or a teaching journal.

**Supporting library** · [Worked example and proof](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/monotonicity/README.md)

## Abstract

Bloc STAR fills one seat at a time. The two highest star totals among remaining candidates face a runoff. Each ballot counts for the finalist it scores higher. Equal scores give neither a vote. Remove only the winner and keep every other score unchanged. For N seats, this procedure draws the entire committee from the first N + 1 names in score order.

## Research question

Which assumptions guarantee this shortlist? Can giving a winner more stars cost that candidate a seat? Start with more candidates than seats and no count requiring a tiebreak, both before and after a change.

## Results in hand

Consider seven synthetic ballots for two seats. The [test case](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_bloc_monotonicity.py) gives Dev 24 stars, Bo 22, Anika 21 and Cora 15.

| Seat | Finalists | Runoff | Equal Support | Seated | Stays for next runoff |
| --- | --- | --- | ---: | --- | --- |
| 1 | Dev and Bo | 2–1 | 4 | Dev | Bo |
| 2 | Bo and Anika | 2–4 | 1 | Anika | No further seat |

**Shortlist.** The loser stays ahead of every candidate who missed the runoff. After removing the winner, that loser faces the next name in score order. The first seat introduces two names and each further seat introduces one. N winners therefore come from N + 1 names. At most one member differs from the committee selected by the top N totals, assuming a fixed ordering for any tied totals. A candidate who strictly loses every head-to-head matchup cannot win a runoff.

**Monotonicity.** Suppose X won against Y. Giving X more stars while changing nothing else preserves that head-to-head win. X can enter the sequence earlier. If X wins sooner, the claim holds. Otherwise X stays in every subsequent runoff. If Y had already entered when X first appeared in the new sequence, Y must have survived the unchanged earlier runoffs to meet X. If Y enters later, X will still be there to meet Y. Either way X retains a seat, possibly a different one. See the [step-by-step argument](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/monotonicity/README.md#raising-a-winner).

## Methodology

Prove the fixed-order statement first. Then vary one assumption at a time. An extension to another scoring rule needs a stable ordering of the remaining candidates after each removal. Recomputing scores from shortened rankings could reorder them. The monotonicity argument also needs a raise to preserve X’s wins and leave other candidates’ relative order and pairwise results unchanged.

## Questions that would turn a page into a paper

1. Which other sequential rules preserve the shortlist? Find an example where a changing score order breaks it.
2. Does a fixed priority for all ties preserve each claim? What if the priority changes by seat?
3. How often is there a swap from the top N totals? Publish seeds, electorates, model parameters and the number of skipped counts. Separate committee membership from seat order.

## Literature gap and closest prior work

Compare the procedure to [a framework for multi-stage multi-winner voting](https://arxiv.org/abs/2402.02673). Check which candidates are removed at each stage, whether scores are recomputed and whether the objective is an ordered sequence or a committee. Search for sequential runoff and shortlist results under other names before claiming originality.

<a id="cautions"></a>

## Cautions and framing corrections

The shortlist constrains membership for a given set of ballots. It does not imply proportional representation, immunity to strategic changes or that adding voters always helps them. A random search can catch an implementation error. It cannot prove the claim for every field size.

## Supporting assets in star-voting-library

Compare the worked [participation](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/participation/README.md), [seat order](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/seat_order/README.md) and [committee spoiler](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/committee_spoiler/README.md) examples. Each changes a different part of the election.

## Execution sketch

[Repeat the seeded search and regression tests](../VERIFICATION.md#bloc-star), then attempt an exhaustive check on small fields with a documented tie policy. The [earlier note](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/09_bloc_star_shortlist.md) reported other exploratory counts without a complete reproduction recipe. Leave those estimates out of the main result until replicated.

## Related questions

- [2 · Representation](02_starpr_justified_representation.md) — Allocated Score changes the weight of remaining ballots. Check where the fixed-order proof stops applying.
- [3 · Minimal examples](03_minimal_paradox_instances.md) — Use bounded search to probe variations of the proof, including ties or a change in the seat order.
