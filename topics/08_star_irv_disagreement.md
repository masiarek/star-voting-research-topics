# When Do STAR and Instant Runoff Disagree? The Effects of Candidate Count and Equal Scores

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Exploratory proposal, December 20, 2026, updated December 23. [What is still missing for submission?](#is-it-ready-for-social-choice-and-welfare) See the [current study](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html), [robustness checks](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) and [three propositions](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html).

**Possible venues** · Social Choice and Welfare or Constitutional Political Economy, depending on the contribution after the literature review.

**Supporting projects** · [Election Search](https://github.com/masiarek/election-search/tree/60582fc463e0666bdf95e16c98676fa2aec22aec) and the [STAR Voting Library](https://masiarek.github.io/star-voting-library/).

## Abstract

How often would the same voters elect different candidates under [STAR](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) and [instant runoff voting (RCV-IRV)](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html)? STAR adds 0–5 star scores and compares the top two on each ballot. RCV-IRV eliminates a last-place choice and transfers ballots until a winner emerges. Adding a candidate can change the runoff or the elimination order. Six score levels can also hide distinctions between candidates. If an analyst breaks these ties, the ranking may contain an order a voter never expressed. We would compare the two methods on matched simulated electorates, measure the share of trials with two decided winners and repeat the comparison under different treatments of ties. A pilot illustrates the importance of reporting the denominator. With 17 voters and distinct scores, the disagreement rate among jointly decided trials rose at every step from three to six candidates. The observed fraction among all trials peaked at four.

## Research questions

1. At fixed voter count and under a stated voter model, how does the probability of different winners change as candidates enter the field?
2. How much of the change comes from turning equal scores into strict ranks? Does a fixed candidate order favor earlier columns?
3. How sensitive are both results to unresolved elimination ties, score-round ties and final ties?

## When the two rules agree

With two candidates, complete rankings, an odd number of voters and no equal scores, both rules elect the same person if every ranking follows that voter’s scores. Both counts compare the very same preferences. With more candidates, this reasoning also applies when both methods reach the same two finalists, every voter still participates and the comparisons stay strict and consistent.

Try the [paired study’s three-ballot test](https://github.com/masiarek/star-irv-study/blob/1402c771bc6454dbf3186ea948fb3b775a87dce7/src/main.rs#L559-L575). For A and B, the scores are (5, 4), (5, 5) and (3, 3). In that implementation STAR elects A by 1–0 with two Equal Support ballots. Putting B first on both tied ballots gives B a 2–1 ranked win. Putting A first gives A a 3–0 win. The scores alone cannot tell us which ranking those voters intended. [Compare small and large fields](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html#few-candidates-and-many-candidates).

## What the exploratory data already show

[Archived counts](https://github.com/masiarek/election-search/blob/60582fc463e0666bdf95e16c98676fa2aec22aec/reference/benchmarks.json) · seed 42 · 17 voters · 10,000 trials per row. Each voter draws distinct integer scores uniformly without replacement from zero through five. RCV-IRV uses the resulting strict order.

| Candidates | Both decided | Different winners | Different / both decided | Different / all trials | At least one unresolved |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 3 | 8,881 | 593 | 6.68% | 5.93% | 1,119 |
| 4 | 6,428 | 805 | 12.52% | 8.05% | 3,572 |
| 5 | 3,790 | 755 | 19.92% | 7.55% | 6,210 |
| 6 | 1,698 | 442 | 26.03% | 4.42% | 8,302 |

**Read both denominators.** In the six-candidate row we know 442 disagreements and 1,256 agreements. Without additional assumptions, settling the remaining 8,302 trials could place overall disagreement anywhere within the conservative bounds 4.42% to 87.44%. These bounds allow outcomes that some tie rules might rule out. Enumerating possible winners can narrow them. A narrow sampling interval around 26.03% cannot correct selection into the decided subset.

**A separate equal-score experiment** holds the same raw scores fixed. With three candidates and 17 voters, RCV-IRV changed winners in 2,775 out of 8,191 elections decided under both completion rules (33.88%). Only the left-to-right version resolved 961, only the seeded version resolved 695, and neither resolved 153. STAR kept the same result throughout. This comparison is between two constructions of the ranked ballot. The denominator does not require a STAR winner. A single sampled ordering per ballot is a limited sensitivity check.

<a id="second-pilot-december-22-2026-every-tie-settled"></a>

### Second pilot

On December 22, 2026, a second run settled count ties using one drawn candidate priority per trial shared by the methods. It covers 140 of the first pilot’s 196 settings. [Code](https://github.com/masiarek/election-search/blob/ca5aa61542980b53f729a3d09c0cac9564232627/examples/tie_rules.rs) · [counts](https://github.com/masiarek/election-search/blob/ca5aa61542980b53f729a3d09c0cac9564232627/reference/tie_rules.json) · [page](https://masiarek.github.io/election-search/candidate-count.html#what-if-every-tie-is-settled).

**Which trials are included?** With five voters, six candidates and distinct scores, 8 of 2,108 jointly decided trials disagreed (0.38%). Settling ties adds 2,450 disagreements among the other 7,892 trials. That makes 2,458 of 10,000 (24.58%). Under this priority rule the strict-ranking disagreement rate increased at all 119 adjacent field-size comparisons across seven voter counts and three models. That pattern is specific to this grid.

**How does an equal top rank count?** With 101 voters drawing independent integer scores, the table shows how often each elimination rule elected a different winner from STAR. A drawn ranking gives one vote to the first remaining choice after ties on each ballot are ordered. Approval-IRV gives one vote to **each** tied top remaining choice. Split-IRV divides one vote among them. These alternatives also change the counting rule.

| Candidates | Drawn ranking | Approval-IRV | Split-IRV |
| ---: | ---: | ---: | ---: |
| 3 | 2,249 / 10,000 | 892 / 10,000 | 952 / 10,000 |
| 10 | 4,823 / 10,000 | 3,035 / 10,000 | 3,339 / 10,000 |

**Six candidates with distinct stars form a special case.** Every ballot uses 0 to 5 once, so star totals are Borda scores and STAR is a Borda count with a top-two runoff. The distinct-score control therefore changes its score information as the field grows from three to six. A clean test of field size needs a model that does not.

### Paired elections with up to 20 candidates

The [paired study](../reviews/star_irv_study_review.md) draws preferences first. It can compare the original ranking with one inferred from rounded stars. For example, with seven candidates and 101 voters in the independent model, shuffling equal scores changed the ranked winner in 15,772 of 32,000 draws. Net agreement with STAR moved only 1.33 percentage points. [Change the voter model](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html) or [read how the four models work](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html#voters-and-candidates).

**Keep the experiments separate.** Drawing equal-probability integer stars differs from rounding continuous preferences. Candidate count, ballot formation, the treatment of ties and selection of decided trials can interact. These are sensitivity comparisons. Subtracting the rates cannot identify how much disagreement each factor caused.

The [earlier draft](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/08_star_irv_disagreement.md) also mentioned fresh `pref_voting` draws and a scale experiment. They need archived code and outputs before use as evidence.

<a id="third-pilot-december-23-2026-robustness-checks"></a>

### Third pilot, December 23, 2026 · Robustness checks

A [second simulator](https://github.com/masiarek/star-voting-library/blob/1fced4d47cbef7f463fa3b774a6ead6beb884b68/06_Other/simulations/winner_agreement/src/bin/robustness.rs) uses a different seed. Its [results](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) let us vary the number of score levels while holding the underlying preferences fixed. For seven candidates and 101 voters, each setting has 10,000 elections. The finer scale is an experimental variant of STAR. Standard STAR uses 0–5 stars.

| Voter model | Different STAR and RCV-IRV winners, 0–5 → 0–100 | Two shuffled rankings elect different winners, 0–5 → 0–100 | Majority prefers the STAR winner when the methods disagree, 0–5 |
| --- | ---: | ---: | ---: |
| Tighter groups | 49.48% → 49.60% | 35.2% → 6.2% | 3,993 / 4,948 (80.7%) |
| Overlapping groups | 50.91% → 49.07% | 46.8% → 9.5% | 4,308 / 5,091 (84.6%) |
| Voters on one line | 59.65% → 58.28% | 46.2% → 7.9% | 5,240 / 5,965 (87.8%) |
| Independent utilities | 42.50% → 35.07% | 48.1% → 13.6% | 1,723 / 4,250 (40.5%) |

- **Finer scores.** In the three spatial models, sensitivity to shuffling drops substantially while method disagreement changes by less than two percentage points. Independent utilities show a larger change. The last column compares the two winners using the simulated voters’ original preferences, conditional on disagreement.
- **Equal ranks.** In the tighter and overlapping group models, Approval-IRV disagrees with STAR 17.05% and 14.06% of the time on 0–5 scores. At 0–100 the corresponding rates are 48.14% and 47.62%. Treat this as a test of a different elimination rule.
- **More voters.** With seven candidates and 0–5 scores, moving from 17 to 10,001 voters changes method disagreement by less than seven percentage points in each model. The spatial models’ shuffle disagreement falls to 7.5–18.3%. The largest electorate uses 1,000 trials per model, so estimates are less precise.

**Candidate thesis.** In the spatial simulations, finer scores make rankings easier to reconstruct while substantial winner disagreement persists. Test this on fresh profiles before generalizing. See the [reproduction notes](../VERIFICATION.md#robustness-study) for the data and checks.

## Methodology for a new study

### Keep preferences fixed

For a new experiment, specify a primary range of three to ten candidates in advance. Retain the paired study’s two-candidate control and extend to twenty as a separate check if testing larger fields.

Generate a voter-by-candidate utility matrix, with higher numbers meaning greater satisfaction. Randomly order ten candidates independently of their utilities. Compare nested fields of three through ten candidates by retaining the first k columns. Keep the same voters, the same remaining utility entries and fixed score cutoffs. Generate a new independent matrix for each replicate. Record voter count, model parameters, random seed and candidate entry order.

Run uniform independent utilities and one- and two-dimensional spatial models, including clustered voters. Document how candidate locations are generated and how distances become scores. Include 17 voters for continuity and larger odd and even electorates to test how ties affect results. Predefine the grid and compute the replication count from a target Monte Carlo error before inspecting new outcomes.

### Separate what voters know from what the analyst assumes

- **Primary comparison** · STAR receives discretized 0–5 scores. RCV-IRV receives the strict order of the same underlying utilities. Resolve exact latent ties by a documented, independent rule. This represents access to finer distinctions on the ranked ballot.
- **Same recorded information** · Keep the star ballot unchanged. For RCV-IRV order tied candidates either by the original column order or by an independent seeded permutation within each voter’s tied group. Include ties at zero. Reuse the random priority of a surviving candidate when the field changes.
- **Order sensitivity** · Repeat the tie completion with multiple seeds and independently relabel columns while preserving voter preferences. Undo the relabeling before comparing winners. Report how often the winner changes and how often the first column wins. Treat the electorate as the unit of replication.
- **Distinct-score control** · Use the pilot design only through six candidates. With six distinct scores, each voter must use every level. From seven onward a repeated integer score is unavoidable. A repeated score can reflect indifference or compression. Keep those assumptions distinct.

These are explicit models of ballot formation. A simulation that sorts a star ballot cannot recover how a voter would have filled out a separate ranked ballot.

### Publish what happens in ties

A ballot giving both finalists equal stars records **Equal Support** and gives neither a runoff vote. If nobody prefers either finalist, the runoff is 0–0 and a share among preference votes is undefined. Record any exclusion of all-equal ballots separately. A tie in total stars at the finalist cutoff is another matter. The [Library and BetterVoting comparison](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html#when-the-star-tiebreak-changes-the-winner) shows why the multiway tiebreak needs a version and a definition.

Specify the STAR finalist and runoff rules and the RCV-IRV stopping and elimination rules in advance. First stop at any unresolved tabulation tie. Publish counts of both decided and equal, both decided and different, STAR alone decided, RCV-IRV alone decided, and neither decided. Never count an unresolved outcome as an agreement.

For a separate sensitivity analysis, complete ties by a precommitted random priority independent of the ranking-completion order. Compare common and independent priorities for the two methods. On small fields branch over valid elimination choices and potential finalists. Report guaranteed disagreement when winner sets are disjoint, and possible disagreement if any permitted pair differs. State whether any shared priority restricts the reachable pairs.

### Estimate uncertainty and check the implementation

Report different / both decided, both decided / all and different / all with counts beside them. Use Wilson intervals within independent cells. Estimate differences across matched conditions with a paired bootstrap over whole electorates, keeping all nested fields and completion draws together. Preselect the primary contrast. Label other comparisons exploratory. Quantify model sensitivity separately.

Recount a stratified sample of agreements, disagreements and ties independently. Include equal top scores, all-equal ballots, nondecisive tied ranks and tied eliminations. Test candidate relabeling on tie-free examples and verify that rank completion never changes STAR. Archive source revisions, exact commands, synthetic ballots, exclusions and expected outputs.

## Closest prior work and literature gap to check

- [Calia and Sivek, *Disagreement of Counting Methods in Simulated Ranked Preference Elections*](https://sites.temple.edu/sivek/files/2023/10/Election_Simulation_Survey.pdf) is a close precedent. It compares six methods across voter models, candidate counts and electorates, including Range on a 0–99 scale. Its Range results do not include STAR’s automatic runoff. A field-size study should address their findings and explain what comparing equal scores adds.
- [Wolk, Quinn & Ogren (2023)](https://link.springer.com/article/10.1007/s10602-022-09389-3) analyze simulated satisfaction and strategic incentives. Two methods can choose different winners while producing the same mean satisfaction. Our primary outcome is identity of the paired winners. [The publisher’s correction](https://link.springer.com/article/10.1007/s10602-023-09426-9) explains the change to open access.
- [Delemazure & Peters (2024), Generalizing Instant Runoff Voting to Allow Indifferences](https://arxiv.org/abs/2404.11407) is the closest work on equal ranks. They define and compare Approval-IRV and Split-IRV. **Any claim about equal scores has to start here.** STAR is not part of their comparison as far as our keyword search of the paper shows.
- **Possible and necessary winners** (Konczak & Lang 2005, [Xia & Conitzer, JAIR](https://jair.org/index.php/jair/article/download/10705/25579/19926)) is the standard language for “who could win under some completion.” With a fixed STAR winner, disagreement is guaranteed if no permitted ranked completion elects that candidate. Record the branching rules and size limits of any exhaustive search.
- [Calia, Conigliari, McGuire & Sivek (2023)](https://sites.temple.edu/sivek/files/2023/10/DocRanPrefElections.pdf#page=4) report 98.4% agreement between RCV-IRV and the Condorcet winner in single-seat political elections **where such a winner existed** (section 2.3). A Condorcet winner beats each rival head to head. STAR was outside that comparison, so the figure cannot serve as a STAR versus RCV-IRV benchmark.
- [Clelland (2023)](https://arxiv.org/abs/2303.00108) recounts the 2022 Alaska special election under Approval and STAR with stated assumptions about scores.
- [Tideman, Choosing among the Variety of proposed Voting Reforms](https://link.springer.com/article/10.1007/s10602-022-09377-7) supplies a broader comparison of reform goals. [Richie, Seitz-Brown & Kaufman, The case for Instant Runoff Voting](https://link.springer.com/article/10.1007/s10602-022-09379-5) gives the case for instant runoff from its advocates’ perspective.

Before claiming novelty, search for rule agreement, election consistency, winner divergence, indifference classes, ballot coarsening, tie completion and score-runoff simulations. Include papers using the name “score then automatic runoff.” Record candidate ranges, ballot conversions, joint denominators and tie policy. If an existing study answers the question, frame this as a replication with a matched sensitivity analysis.

## Is it ready for Social Choice and Welfare?

**Further work is needed.** Start with the closest literature, check the feasibility of an empirical comparison, then decide whether a theoretical or applied paper best fits the contribution.

| Question | Current evidence and next step |
| --- | --- |
| Do the results survive other assumptions? | The follow-up varies scale, stretching, electorate size and equal ranks. Test incomplete rankings and keep strategic behavior separate. |
| Do implementations agree? | The study uses a second Rust simulator, a Python recount and a pinned STAR tabulator. Check the [scope of those tests](../VERIFICATION.md#robustness-study). An independent research team could still find shared assumptions. |
| What can be proved? | [Three propositions](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html) explain some patterns. Investigate the large-electorate limit with three candidates on a line. Establish the result’s originality before relying on it as the main contribution. |
| Is there evidence from actual participants? | [Voter Autrement 2017](https://zenodo.org/records/1199545) reports 37,739 online participants and includes scoring and instant runoff methods. First check whether the study design permits a within-person comparison on the same candidates. The participant count alone cannot answer that. |
| What is new? | Extend the literature search above and document the differences from Calia and Sivek. |
| Is there a confirmatory run? | The existing results are exploratory. Publish a protocol and retain fresh seeds for confirmation. |
| Who takes responsibility? | AI assistants helped produce text and code. Human authors must be able to explain, verify and take responsibility for the analysis and disclose assistance under the chosen journal’s policy. |

## Cautions and framing corrections

Disagreement alone gives no direction of merit. For a secondary analysis report how often each method elects the candidate preferred to every rival head-to-head, when such a candidate exists, and how much utility the winner loses relative to the highest total. Show cycles and missing benchmarks. Schulze agreement is a comparison with another voting rule. It cannot independently validate which winner is best.

Lead with a spatial or data-calibrated model and keep uniform scores as a stress test. Compare the [two-candidate control](#when-the-two-rules-agree) with larger fields.

Disclose relevant volunteer work and document substantive AI assistance under the target journal’s policy.

<a id="submission-notes--social-choice-and-welfare-read-december-22-2026"></a>

## Submission notes

See the [publication guide](../HOW_TO_APPROACH.md) for journal policies, related studies and a small independent recount.

## Supporting assets and execution sketch

**Before reusing a seed**, check whether related simulation settings share underlying draws. See [the paired study’s design](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html#what-stays-fixed) and [a separate BetterVoting QA example about sampling seeds](https://masiarek.github.io/bettervoting-qa/analysis/prefsampling-seeding/index.html). The two examples use different software.

- [Compare strict and equal rankings](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/scores_and_ranks/strict_vs_weak_ranks.md) · [Compare STAR and RCV-IRV tiebreaks](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/ties/tiebreaking_star_vs_irv.md) · [Explore possible winners under different tie resolutions](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/ties/parallel_universe_tiebreaking.md).
- [How to approach the journal](../HOW_TO_APPROACH.md) · [interactive report of the STAR-IRV-Study pilot](https://masiarek.github.io/star-irv-study/Explore.html) · [its review](../reviews/star_irv_study_review.md).
- [Change candidate count](https://masiarek.github.io/election-search/candidate-count.html#chart) · [seven through ten](https://masiarek.github.io/election-search/above-six.html#chart) · [winner benchmarks](https://masiarek.github.io/election-search/best.html).
- [Read the pilot implementation](https://github.com/masiarek/election-search/blob/60582fc463e0666bdf95e16c98676fa2aec22aec/examples/benchmarks.rs) · [distinguish the model families](https://masiarek.github.io/star-voting-library/07_Concepts/topics/election_simulation_models.html#two-families-of-model).
- [Try a small disagreement](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=181#tabulation). A selected example illustrates a mechanism. Use the complete experiment for frequency claims.

[Reproduce both Election Search runs and the paired study](../VERIFICATION.md). Then preregister the primary contrast and use fresh seeds for the confirmatory run.

## Related questions

- [1 · Rankings to stars](01_would_star_have_changed_the_outcome.md) — Start with actual rankings and ask which STAR winners remain possible when the gaps between ranks are unknown.
- [4 · Coalition strategy](04_coalition_manipulability_gtc.md) — To study strategic voting, define who can change a ballot and how to tell whether that change helped them.
- [5 · Paper audits](05_risk_limiting_audits_for_star.md) — Follow Equal Support through a worked paper-audit example and see why a tied runoff needs another check.
- [6 · Worst-case distance](06_metric_distortion_of_star.md) — An alternative to counting different winners is to measure their distance from voters. Specify a spatial model before computing that cost.
- [7 · Encrypted tallies](07_homomorphic_tallying_of_star.md) — A tally that supports alternative tiebreaks may need extra information. See which totals and comparisons an observer would learn.
