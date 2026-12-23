# How far can a STAR winner be from the best compromise?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 25, 2026. A July 26 literature review identified related results under other models. The full STAR bound is open in this proposal.

**Possible venues** · Social Choice and Welfare, AAAI, IJCAI, AAMAS or ACM EC.

**Supporting library** · [Distortion explained](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/distortion.md) and [spatial voting models](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/spatial_voting_model.md).

## Abstract

Imagine voters and candidates on a map. A voter prefers nearby candidates. For each candidate, add up the distances from all voters. The smallest sum is the best achievable cost among the candidates. **Metric distortion** measures how large the elected candidate’s cost can be relative to this optimum. For [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), we must first specify how each distance becomes a score from 0 to 5 stars.

## Research question

With m candidates, maximum score k and a fixed distance-to-score rule, how large can the winner’s cost ratio become? How much of that ratio comes from selecting the two finalists, and how much from the runoff? What changes if the scale is finer or more voters score both finalists equally?

## Methodology

1. **Fix the information model.** Define cost(X) as the sum of voter distances to X. Require positive optimum cost for the ratio and handle zero-cost cases separately. Specify whether tied outcomes use a fixed priority or worst-case selection, and whether the voting rule can use information beyond the scores.
2. **Specify the score map.** Compare common fixed distance cutoffs with a voter-specific rule that gives the nearest candidate k stars and the farthest zero, then rounds intermediate values. Handle identical distances and rounding boundaries. A voter-specific rescaling can change earlier scores when a candidate enters.
3. **Start with two candidates.** Compare a strict preference count to the STAR count after rounding. Equal Support means neither finalist receives that ballot’s runoff vote. Keep the underlying distance comparison for that ballot available to the analysis.
4. **Add candidates.** Bound the loss from restricting the choice to the two leaders in total stars. A runoff comparison with the runner-up alone leaves open how either finalist compares to the optimum. Search small line examples first, then prove or disprove general bounds.
5. **Test granularity.** Separate k = 1, standard k = 5 and finer scales. Keep the underlying distances fixed and record which ballots become tied, which finalists change and which runoff winners change.

### A check on the runoff argument

Suppose a positive fraction p of **all** voters scores W above X, and higher scores imply weakly shorter distances. Let n be the number of voters and D the distance between W and X. For each of the p × n supporters, the triangle inequality gives D ≤ 2 times that voter’s distance to X. Summing gives p × n × D ≤ 2 × cost(X). Each other voter can add at most D to the cost of choosing W over X. Therefore

> cost(W) ≤ cost(X) + (1 − p) × n × D ≤ (2/p − 1) × cost(X).

For p ≥ ½ this gives a factor of 3. If W wins 4–2 with four equal scores among ten voters, p = 4/10 and the bound is 4. Using 4/6 would count only voters with a preference. With zero such supporters this argument gives no bound. This is a conditional upper bound against X. Whether it is tight or useful against the best candidate remains to be shown.

## Literature gap and closest prior work

- **Rankings and distances.** [Anshelevich, Bhardwaj and Postl](https://ojs.aaai.org/index.php/AAAI/article/download/9308/9167) and [Skowron and Elkind](https://ojs.aaai.org/index.php/AAAI/article/download/10591/10450) study rules using metric preferences. Compare the [distortion survey](https://arxiv.org/abs/2103.00911), [randomized rules](https://arxiv.org/abs/1512.07590), the [optimal deterministic ordinal bound](https://arxiv.org/abs/2004.07447) and [Plurality Veto](https://arxiv.org/abs/2206.07098). The information available to a rule determines which bounds apply.
- **Preference intensity.** [Distance ratios](https://arxiv.org/abs/1906.10562), [threshold approvals](https://arxiv.org/abs/2305.14024) and [intensity information](https://arxiv.org/abs/2601.02095) convey different information from six rounded score levels. Check whether an argument survives those differences.
- **Utilities and a runoff.** [Ebadian, Latifian and Shah](https://ebadian.org/publications/approval_runoff.pdf) analyze approval with a runoff and normalized utilities. Compare the assumptions to [cardinal queries](https://arxiv.org/abs/1907.08165) and [value queries](https://www.cs.toronto.edu/~nisarg/papers/value-queries.pdf). That setting compares total utility to attainable utility. The distance ratio above minimizes cost. See the [earlier research notes](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/06_metric_distortion_of_star.md#literature-gap-and-closest-prior-work) for further leads.

## Cautions and framing corrections

**Binary scores do not reconstruct a separate ranked runoff.** With only 0 and 1 stars, the runoff preference margin equals the difference in total stars. A ballot approving both finalists gives neither a runoff vote, even if its voter privately prefers one of them. Consequently a lower bound that needs voters to express that finer preference requires a separate construction here.

A candidate who loses every head-to-head contest **on the scores** cannot win a strict STAR runoff. A candidate who loses every comparison on underlying distances may cease to do so after rounding. Keep the two definitions separate. Neither observed rankings nor converted star ballots identify actual voter distances.

## Supporting assets in star-voting-library

**See the model.** Use [voters on one line](https://masiarek.github.io/election-search/spatial.html#the-voter-model) to distinguish beating each rival head to head from minimizing total distance. Compare with the Library’s [discussion of utility](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/cardinal_utility.md).

- Compare the [STAR count](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py), [runoff percentages](https://github.com/masiarek/star-voting-library/blob/master/01_STAR/01_Learn/the_count/runoff_percentages.md), [scale example](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/scores_and_ranks/scale_granularity_flips_the_winner.md), [nonstandard scales](https://github.com/masiarek/star-voting-library/blob/master/01_STAR/01_Learn/properties_and_limits/STAR_nonstandard_scale.md) and [sample profile](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/02_Examples/cases/rrv_sample_c15_b13_three-parties.yaml).
- For a utility-first simulation read [how to generate preferences](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/simulate_utilities_not_ballots.md) and [the model guide](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/election_simulation_models.md). Compare [`star_vs_approval_divergence.py`](https://github.com/masiarek/star-voting-library/blob/master/06_Other/simulations/star_vs_approval_divergence.py) and [`fbc_simulation.py`](https://github.com/masiarek/star-voting-library/blob/master/06_Other/simulations/fbc_simulation.py) with the paired study’s [voter models](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html#voters-and-candidates).
- Use the [valuable Condorcet loser example](https://github.com/masiarek/star-voting-library/tree/master/method_comparisons/valuable_condorcet_loser) and [nine-ballot fixture](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/valuable_condorcet_loser/cases/vcl_c4_b9_score_vs_runoff.yaml) to check the distinction between scores and utility. The [Burlington](https://github.com/masiarek/star-voting-library/tree/master/method_comparisons/burlington_2009) and [ranked case studies](https://github.com/masiarek/star-voting-library/blob/master/06_Other/RCV_IRV/concepts/case_studies/alaska_rcv_elections.md) require additional assumptions for any spatial interpretation.
- The [cross-check guide](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md), [winner tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_single_winner_positive.py) and [test harness](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_harness_selfcheck.py) check the election result. They cannot verify an unobserved distance model.

## Execution sketch

Publish one worked pair of finalists and the assumptions needed for its bound. Then try to make the optimum miss the runoff. Report the largest constructed ratio as a lower bound under the declared model. A simulation maximum does not establish an upper bound.

## Related questions

- [1 · Rankings to stars](01_would_star_have_changed_the_outcome.md) — See why rankings can support multiple score profiles and why the resulting winners only describe a conditional comparison.
- [3 · Minimal examples](03_minimal_paradox_instances.md) — Try reducing a high-cost profile while preserving the inequalities that make the example work.
- [4 · Coalition strategy](04_coalition_manipulability_gtc.md) — A worst case under sincere scores and a voter’s incentive to change a ballot need different assumptions.
- [8 · Winner agreement](08_star_irv_disagreement.md) — The paired study measures how often winners change. A distance model asks how costly those changes might be.
