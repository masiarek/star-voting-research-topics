# Would STAR Voting have changed the outcome?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 24, 2026. The corpus, conversion rules and analysis plan are still to be fixed.

**Possible venues** · Social Choice and Welfare, Electoral Studies or Public Choice.

**Supporting library** · [Comparing methods](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/burlington_2009/README.md) and [Condorcet efficiency](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/condorcet/condorcet_efficiency_measured.md).

## Abstract

A ranking of A above B above C fits both 5–4–0 stars and 5–1–0 stars. The order is the same, but the support for B differs. When comparing instant runoff voting ([RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html)) with [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), the rankings alone leave many scores unknown. For each election, find the set of winners compatible with a stated family of conversions. How often does that set contain only one candidate?

## Research question

1. **Identification.** Which elections have the same STAR winner under every allowed conversion and tiebreak?
2. **Divergence.** When can we rule out the reported winner? When does the set contain both that winner and a different one?
3. **Runoff pivotality.** How often does the candidate with the most total stars lose the automatic runoff? Record tied score leaders separately. Compare with a Condorcet winner, a candidate who beats every rival head to head, when one exists.

## Methodology

1. **Define the corpus.** Begin with the published 182-election study as a sampling frame. Record available contests, source revisions, repeat elections, missing data and inclusion rules. Reproduce each official ranked count first. Document differences in skipped ranks, write-ins, exhausted ballots or local rules. Keep the certified winner and the reconstructed winner in separate columns.
2. **Specify conversions.** Decide whether all voters use one common rank-to-score schedule or each may use a different one. Specify endpoints and what unranked candidates receive. Strictly decreasing integer scores permit at most six distinct levels. For longer rankings allow weakly decreasing scores, and label the new ties. Run alternative truncation assumptions separately.
3. **Recount.** Add the stars, advance two finalists and count each ballot for the finalist it scored higher. Equal scores give neither a runoff vote. Pin the rule for total-score ties and the treatment of all-equal ballots. For every additional winner, keep a conversion that produces it.
4. **Classify.** With a complete search, a singleton winner set identifies the winner *within that family*. If the reported winner is absent, divergence is forced. If both it and another candidate are present, divergence is possible. Sampling conversions can demonstrate a possibility. A sampled singleton cannot establish inevitability. Flag an empty conversion family as infeasible.
5. **Report bounds.** Across analyzable contests, the fraction with forced divergence is a lower bound and the fraction with any possible divergence is an upper bound under the chosen assumptions. Report unresolved searches and coverage. For Condorcet efficiency, state whether pairwise comparisons use the original ranks or converted stars and how missing rankings count.

## Literature gap and closest prior work

- [Graham-Squire and McCune, Table 7](https://arxiv.org/pdf/2301.12075#page=12) report **two Condorcet failures in 181 elections with a Condorcet winner** (1.1%). One of the 182 elections had no such winner. This is an RCV-IRV benchmark. A STAR comparison needs a separate recount.
- [Clelland’s Alaska analysis](https://arxiv.org/abs/2303.00108) considers Approval and STAR using the August 2022 special election. Use it to check how sensitive the outcome is to assumptions about unobserved scores.
- [The study of five Borda variations](https://arxiv.org/abs/2501.00618) examines 421 US elections and varies point assignments and partial-ballot treatment. Compare its design to the proposed conversion families and ask what an additional runoff changes. Check overlap before combining datasets.

The proposed contribution is an election-by-election account of what is identifiable across conversions. Recheck [earlier search leads](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/01_would_star_have_changed_the_outcome.md#literature-gap-and-closest-prior-work) for later studies before claiming priority.

## Cautions and framing corrections

A converted ranking cannot tell us how a voter would actually have voted under STAR, or who would have entered a different election. A share of conversions is meaningful as a probability only with a justified model for weighting them. Restricting the report to identified cases can favor easy contests. Show the full classification.

## Supporting assets in star-voting-library

**Try a reconstruction.** Read [why the same ranking fits different scores](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/scores_and_ranks/ranking_does_not_determine_scores.md). Then compare the ranked-choice library’s [Alaska count](https://masiarek.github.io/rcv-irv-library/alaska.html), [Clelland walkthrough](https://masiarek.github.io/rcv-irv-library/clelland.html) and [three-rank limit](https://masiarek.github.io/rcv-irv-library/truncation.html). Which missing comparisons would change the answer?

- Read the [`burlington_2009/README.md`](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/burlington_2009/README.md) and [`burlington_2009_irv.yaml`](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/burlington_2009/cases/burlington_2009_irv.yaml) together, then compare the [Alaska special](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/alaska_2022/README.md) and [general election](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/alaska_2022_general/README.md). Treat these as distinct contests.
- Check the assumptions in [`convert_ranks_to_scores.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/convert_ranks_to_scores.py) and [`convert_scores_to_ranks.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/convert_scores_to_ranks.py). The two transformations can lose information in different ways.
- Recount with [`starvote_larry_hastings.py`](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py). Compare the [second implementation](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/pref_voting_tabulation_engine/pref_voting_tabulation.py), [tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_pref_voting_crosscheck.py) and [cross-check notes](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/cross_checking_with_pref_voting.md), matching tiebreaks before comparing winners.
- Use the [runoff reversal simulation](https://github.com/masiarek/star-voting-library/blob/master/06_Other/simulations/runoff_reversal_simulation.py) to distinguish score-leader reversals from disagreement across methods. The [case tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_single_winner_positive.py), [test harness checks](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_harness_selfcheck.py) and [BetterVoting registry](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/BV_registry.md) provide further checks.

## Execution sketch

Start with a synthetic three-candidate example and enumerate all common strictly decreasing schedules with endpoints 5 and 0. There are four possible middle scores. Publish the conversions, winners, tie treatment and any discrepancies. Then preregister the corpus analysis, document source access and share scripts and synthetic fixtures that others can rerun.

## Related questions

- [8 · Winner agreement](08_star_irv_disagreement.md) — Start with scores and vary the ranking of equally scored candidates. This reverses the conversion problem here.
- [6 · Worst-case distance](06_metric_distortion_of_star.md) — A ranking can constrain an ordering of distances. To measure how far a winner is from voters, you also need a model of those distances.
- [5 · Paper audits](05_risk_limiting_audits_for_star.md) — A hypothetical change of voting rule and a check of the reported result under the original rule require different evidence.
