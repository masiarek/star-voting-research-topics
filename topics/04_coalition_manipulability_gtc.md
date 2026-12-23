# How often could a coalition change a STAR result to its advantage?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 24, 2026. The first task is to reproduce a published comparison.

**Possible venues** · Social Choice and Welfare, Mathematical Social Sciences or Public Choice.

**Supporting library** · [Strategic voting](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/strategic_voting.md) and [worked examples of strategic behavior](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/strategic_pathologies.md).

## Abstract

Start with a synthetic election in which everyone votes sincerely. Could a group change only its own ballots and elect a candidate every member strictly prefers? Compare this possibility under [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) and other rules on matched preferences. Separately ask how often an attempted strategy helps or hurts when voters have limited information.

## Research question

1. Under a defined coalition model, how often does a beneficial change exist?
2. How often does a particular strategy find one with only a noisy poll?
3. How often does an attempt make every member worse off, or help some and hurt others? How does the total simulated utility of the winner change?

## Methodology

1. Begin with the **three-candidate** designs in [Green-Armytage, Tideman and Cosman](https://www.jamesgreenarmytage.com/strategy-utility.pdf). Their comparison includes 54 rules, including range and approval voting. Reproduce selected entries, checking utility generation, sincere ballot formation, coalition eligibility, ties and how efficiency is normalized.
2. Use the same underlying preferences across rules. Define how utilities become 0–5 stars, rankings and approvals. State exactly how the new STAR count selects finalists, handles equally scored finalists and settles count ties. Add Approval with a top-two runoff only after defining what information that runoff receives.
3. For small profiles, enumerate permitted reports or use a solver. Record **success**, **proved impossible in the specified search space** or **unknown**. With N profiles, S successes and U unknowns, the possible incidence lies between S/N and (S + U)/N for this sample. Label restrictions on coalition size and allowable ballots.
4. Test poll-based coordination and individual responses separately. Choose the rule for acting before looking at outcomes. Report the number of attempts and the number of profiles eligible to attempt. A fully informed search for a beneficial result cannot estimate the backfire rate of a fallible strategy.
5. Verify each successful change against the original preferences, then recount both profiles independently. Archive a synthetic example and the parameters. Report matched differences with uncertainty by voter model and field size.

## Literature gap and closest prior work

- [The benchmark, Table 1](https://www.jamesgreenarmytage.com/strategy-utility.pdf#page=9) supplies comparison rules. Match its original definition of a successful coalition before reporting a replication.
- [Wolk, Quinn and Ogren](https://link.springer.com/article/10.1007/s10602-022-09389-3) study STAR, satisfaction and strategic incentives. Compare which strategies are tried and whether the search is exhaustive.
- [Learning under limited information](https://arxiv.org/abs/2401.16412) addresses what voters can learn. Compare work on [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html), the instant runoff form of ranked choice voting, including [phase transitions](https://arxiv.org/abs/2510.14450) and [limiting behavior](https://arxiv.org/abs/2605.23742).
- [A comparison of ordinal voting rules](https://arxiv.org/abs/2607.00758) gives another model of coalition susceptibility. Check [the earlier search leads](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/04_coalition_manipulability_gtc.md#literature-gap-and-closest-prior-work) and newer studies for score-runoff extensions.

## Cautions and framing corrections

A ranking leaves the intensity of preferences unspecified. A star ballot can contain ties even when the model gives one candidate a slight edge. A change in the rule, the information voters have and the range of strategies searched can all affect the result. Keep those changes separate. A sampled strategy that fails to help leaves other possibilities open.

## Supporting assets in star-voting-library

**Separate the cause from the outcome.** The [center squeeze example](https://masiarek.github.io/rcv-irv-library/center-squeeze.html) and [vote splitting exercise](https://masiarek.github.io/rcv-irv-library/vote-splitting.html) show how support can be divided under sincere voting. Finding a strategic change requires a second set of ballots for the same voters.

- Check the [STAR count](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py), [second implementation](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/pref_voting_tabulation.py), [tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py) and [cross-check guidance](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md). Match tie conventions before comparing winners.
- [`find_star_irv_divergence.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/find_star_irv_divergence.py), [`random_star_divergence.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/random_star_divergence.py) and [`find_four_way_divergence.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/find_four_way_divergence.py) find examples of disagreement. To test coalition behavior, add a before-and-after comparison and check every member’s preference.
- The [index](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/PARADOX_index.md) and [case table](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/bv_cases.csv) provide regression examples. The [Ranked Robin tiebreak notes](https://github.com/masiarek/star-voting-library/blob/master/05_Ranked_Robin/01_Learn/rr_tiebreak_lh_vs_bv.md) apply only if that rule is included.

## Execution sketch

Reproduce a range-voting row and an approval-voting row from the benchmark. Add a three-candidate STAR count and compare exhaustive and restricted searches on identical small profiles. Report how often the restricted procedure misses a known opportunity before scaling it up.

## Related questions

- [3 · Minimal examples](03_minimal_paradox_instances.md) — Check a successful coalition change on a smaller profile and distinguish an example from an exhaustive minimum.
- [8 · Winner agreement](08_star_irv_disagreement.md) — Start with sincere ballots and record baseline disagreement before introducing any strategic behavior.
- [6 · Worst-case distance](06_metric_distortion_of_star.md) — Compare a coalition’s gain to the change in distance for all voters. The two quantities can move in opposite directions.
