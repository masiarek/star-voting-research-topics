# How small can a STAR Voting paradox be?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 24, 2026. The goal is a checked minimum under explicit bounds.

**Possible venues** · Mathematical Social Sciences, Social Choice and Welfare, IJCAI or AAMAS.

**Supporting library** · [Voting paradoxes](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/voting_paradoxes/README.md) and [participation examples](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/participation/README.md).

## Abstract

Suppose a group would prefer the winner if it stayed home. How few voters and candidates can produce this participation failure? A reproducible answer needs both a working example and a reason no smaller one works. Begin with [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), in which 0–5 star totals select two finalists and each ballot supports the finalist it scored higher.

## Research question

For a fixed number of candidates and a fixed score scale, what is the smallest electorate exhibiting each behavior? Start with one precise definition at a time.

| Question | What changes between the two counts? |
| --- | --- |
| [Participation](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/voting_paradoxes/no_show.md) | Add a sincere ballot. Does that voter strictly prefer the old winner? Check group participation separately. |
| [Monotonicity](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/monotonicity/README.md) | Raise only a winner’s score. Can that candidate lose? Adding a ballot that puts the winner first is a separate test. |
| Reinforcement | Two disjoint electorates elect the same unique winner. Can pooling them elect someone else? |
| Scale sensitivity | Apply a specified rounding or normalization rule. Can a finalist or winner change? State the invariance being tested. |

## Methodology

1. Fix m candidates, a maximum score k and a voter bound. Use k = 5 for standard STAR. For participation count the added voter in the larger profile. For reinforcement count the combined electorate.
2. Represent each distinct ballot by a nonnegative integer multiplicity. Encode the two highest totals and the head-to-head count. Equal Support gives neither finalist a preference vote. Start with strict outcomes, then pin an exact [tiebreak rule](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/ties/tiebreaking_star_vs_irv.md) for a separate run.
3. Link the original and changed profiles so that only the declared operation differs. Preserve candidate identities and any fixed priority under relabeling. A voter permutation can be ignored only if the rule treats voters anonymously.
4. Enumerate small cases or use a Boolean satisfiability solver (SAT) or integer linear program (ILP). For each example, publish the input, changed ballots, finalists, runoff counts and winners. Recount with a separate implementation.
5. Check every smaller size in the declared domain. Archive the model, solver version, logs and a proof that a separate checker can validate, or a complete enumeration. An unsatisfiable core identifies conflicting constraints. On its own it cannot certify that the encoding was correct or that the whole search was exhaustive.

## Literature gap and closest prior work

[Brandt, Geist and Peters](https://arxiv.org/abs/1602.08063) give a SAT approach to participation bounds. [Minimal voting paradoxes](https://ideas.repec.org/a/sae/jothpo/v34y2022i4p527-551.html) provides a comparison across paradoxes. [Automated reasoning about approval committees](https://arxiv.org/abs/2512.16895) is relevant to restricted score domains.

Check the [earlier bibliography](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/03_minimal_paradox_instances.md#literature-gap-and-closest-prior-work) for ordinal runoff rules and informal counterexamples. For different research questions, compare [Alaska’s alternative counts](https://arxiv.org/abs/2303.00108), [candidate incentives](https://arxiv.org/abs/2306.07147) and [landscape simulations](https://arxiv.org/abs/2606.02813). An existing example can give a useful upper bound even if it comes from outside a journal.

## Cautions and framing corrections

The fewest voters, fewest candidates and coarsest scale may occur in different examples. Publish a table by candidate count and scale, or specify the order of minimization. A timeout leaves a case open. A complete search up to a limit gives a bounded result. An unrestricted impossibility claim needs a general argument.

## Supporting assets in star-voting-library

**Compare a different rule.** The [ranked reversal walkthrough](https://masiarek.github.io/rcv-irv-library/reversals.html) and [Election Search example](https://masiarek.github.io/election-search/monotonicity.html#one-small-example-both-directions) illustrate how the elimination order can change. A STAR witness needs a separate count using actual star scores.

- Search the [paradox index](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/PARADOX_index.md) and [case table](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/paradox_cases.csv). Verify the method and tie assumptions before borrowing an example. Compare the [Burlington ranking example](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/burlington_2009/cases/burlington_2009_raise_kiss_nonmono.yaml), [taxonomy](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/voting_paradoxes/README.md) and [reinforcement cases](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/reinforcement_paradox/README.md).
- Recount with [`starvote_larry_hastings.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py) and the [comparison implementation](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/pref_voting_tabulation.py). See the [cross-check tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py), [notes](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md), [winner assertions](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_single_winner_positive.py) and [test harness](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_harness_selfcheck.py).
- The [BetterVoting registry](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/BV_registry.md) and [creation](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/create_bv_test_election.py) and [export](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/fetch_bv_export.py) scripts explain how example cases were compared. Keep the search local and use synthetic profiles.

## Execution sketch

Pick one participation example, publish its exact input and confirm both outcomes. Reproduce it with a second count. Reduce the voter count one at a time and publish a coverage table that distinguishes a witness, a proved exclusion, a timeout and an untested size.

## Related questions

- [2 · Representation](02_starpr_justified_representation.md) — Apply the same search discipline to representation failures, keeping the deserving group and the quota in the saved example.
- [4 · Coalition strategy](04_coalition_manipulability_gtc.md) — A verified example answers whether a change is possible. A simulation estimates how often similar opportunities arise.
- [6 · Worst-case distance](06_metric_distortion_of_star.md) — An example with a high cost ratio supplies a lower bound. A worst-case guarantee still needs a general proof.
- [9 · Bloc STAR’s shortlist](09_bloc_star_shortlist.md) — Study how a monotonicity argument changes when STAR repeats for several seats.
