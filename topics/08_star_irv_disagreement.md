# When Do STAR and Instant Runoff Disagree? The Effects of Candidate Count and Equal Scores

**Status** · Exploratory prospectus, December 20, 2026, updated December 23. **Not ready to submit.** See [what is still missing](#is-it-ready-for-social-choice-and-welfare). The [current study](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html) is in the STAR Voting Library, with [robustness checks](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) and [three short proofs](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html).

**Possible venues** · Social Choice and Welfare or Constitutional Political Economy, depending on the contribution after the literature review.

**Supporting projects** · [Election Search](https://github.com/masiarek/election-search/tree/60582fc463e0666bdf95e16c98676fa2aec22aec) and the [STAR Voting Library](https://masiarek.github.io/star-voting-library/).

## Abstract

How often would the same voters elect different candidates under STAR and [instant runoff voting (RCV-IRV)](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html)? We propose separating three effects. More candidates change the field. A six-level ballot compresses preferences. A rule for completing tied scores can introduce an ordering the voter never expressed. We would compare the two methods on matched simulated electorates, measure the share of trials with two decided winners and repeat the comparison under different treatments of ties. A pilot illustrates the importance of reporting the denominator. With 17 voters and distinct scores, disagreement rose between three and six candidates among jointly decided trials, while the fraction of all simulated elections with an observed disagreement fell.

## Research questions

1. At fixed voter count and under a stated voter model, how does the probability of different winners change as candidates enter the field?
2. How much of the change comes from turning equal scores into strict ranks? Does a fixed candidate order favor earlier columns?
3. How sensitive are both results to unresolved elimination ties, score-round ties and final ties?

## What the exploratory data already show

[Archived counts](https://github.com/masiarek/election-search/blob/60582fc463e0666bdf95e16c98676fa2aec22aec/reference/benchmarks.json) · seed 42 · 17 voters · 10,000 trials per row. Each voter draws distinct integer scores uniformly without replacement from zero through five. RCV-IRV uses the resulting strict order.

| Candidates | Both decided | Different winners | Different / both decided | Different / all trials | At least one unresolved |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 3 | 8,881 | 593 | 6.68% | 5.93% | 1,119 |
| 4 | 6,428 | 805 | 12.52% | 8.05% | 3,572 |
| 5 | 3,790 | 755 | 19.92% | 7.55% | 6,210 |
| 6 | 1,698 | 442 | 26.03% | 4.42% | 8,302 |

**The most important figure should show both denominators.** In the six-candidate row we know 442 disagreements and 1,256 agreements. Without additional assumptions, settling the remaining 8,302 trials could place overall disagreement anywhere within the conservative bounds 4.42% to 87.44%. These bounds allow outcomes that some tie rules might rule out. Enumerating possible winners can narrow them. A narrow sampling interval around 26.03% cannot correct selection into the decided subset.

**A separate equal-score experiment** holds the same raw scores fixed. With three candidates and 17 voters, RCV-IRV changed winners in 2,775 out of 8,191 elections decided under both completion rules (33.88%). Only the left-to-right version resolved 961, only the seeded version resolved 695, and neither resolved 153. STAR kept the same result throughout. This comparison is between two constructions of the ranked ballot. The denominator does not require a STAR winner. A single sampled ordering per ballot is a limited sensitivity check.

### Second pilot, December 22, 2026: every tie settled

Same trials, with ties settled by one drawn order of the candidates per trial, shared by both methods. [Code](https://github.com/masiarek/election-search/blob/main/examples/tie_rules.rs) · [counts](https://github.com/masiarek/election-search/blob/main/reference/tie_rules.json) · [page](https://masiarek.github.io/election-search/candidate-count.html#what-if-every-tie-is-settled).

1. **The fall at small voter counts comes from dropping trials.** Five voters, six candidates, distinct stars: 0.4% among 2,108 jointly decided trials, 24.6% of all 10,000. With ties settled the rate rises at all 119 steps between field sizes, over seven voter counts and three ballot models.
2. **The completion rule drives much of the equal-score result.** 101 voters, independent scores, three candidates: 22.5% with a drawn ranking, 8.9% with Approval-IRV, 9.5% with Split-IRV. At ten candidates: 48.2%, 30.4% and 33.4%.
3. **Six candidates with distinct stars is a special case.** Every ballot uses 0 to 5 once, so star totals are Borda scores and STAR is a Borda count with a top-two runoff. The distinct-score control therefore changes its score information as the field grows from three to six. A clean test of field size needs a model that does not.

4. **A second code base agrees.** With [pref_voting](https://pref-voting.readthedocs.io/en/stable/) 1.18.1, fresh random ballots, 101 voters and three candidates, about 3,900 elections gave 9.0% for Approval-IRV and 9.6% for Split-IRV, against 8.9% and 9.5% above. Its `star` function returns **both** finalists when the runoff ties, which happened in 5.6% of those elections. Apply STAR's own tiebreak (higher total, then more fives) before comparing. Breaking those ties by lot instead gives 11.4% and 12.0%.
5. **The way voters use the scale matters in small fields.** The separate [STAR-IRV-Study pilot](https://github.com/masiarek/star-irv-study) rounds utilities on a fixed scale, so in its two group models no six-candidate ballot uses both 0 and 5. A recount of its design with 1,500 elections per model and 101 voters compared that with voters who stretch their scores from 0 to 5. Three candidates: tighter groups 16.3% to 11.3%, overlapping groups 14.3% to 10.2%, independent 23.3% to 15.7%, line 21.8% to 22.3%. From six candidates up the change was at most 3.4 points. Report both treatments.

### Third pilot, December 23, 2026: robustness checks

A second program with its own seed, 10,000 elections per setting at 101 voters. [Tables and limits](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html). With seven candidates:

1. **Removing equal scores does not remove the disagreement.** In the three models where voters share a map, going from 0–5 to 0–100 points cuts the chance that two random completions elect different people from 35–47% to 6–10%. STAR and RCV-IRV still disagree at the same rate, within two points.
2. **Equal scores matter when the count can use them.** On 0–5 ballots Approval-IRV disagrees with STAR in 14–17% of elections in the two group models, against about 50% for RCV-IRV. On 0–100 ballots Approval-IRV is back near 48%.
3. **More voters do not remove it.** From 17 to 10,001 voters the disagreement rate moves by at most 7 points and falls in none of the four models by more than one. In the shared-map models two random completions elect different people less and less often, down to 7–18%.
4. **The direction depends on the model.** When the winners differ, the majority prefers STAR’s winner in 81–88% of the shared-map disagreements and in 40.5% with independent preferences.

**Candidate thesis for the paper.** A measured disagreement rate can mix a real difference on the same preferences, an order the analyst added to equal scores, and selection from discarded ties. In models with shared positions the first dominates as the field grows, and a finer ballot does not remove it. Equal scores bring instant runoff close to STAR only under a rule that can count them. RCV-IRV as used in elections cannot, and Approval-IRV exists in research rather than in public elections, so present it as a diagnostic.

## Methodology for a new study

### Keep preferences fixed

Generate a voter-by-candidate utility matrix, with higher numbers meaning greater satisfaction. Randomly order ten candidates independently of their utilities. Compare nested fields of three through ten candidates by retaining the first k columns. Keep the same voters, the same remaining utility entries and fixed score cutoffs. Generate a new independent matrix for each replicate. Record voter count, model parameters, random seed and candidate entry order.

Run uniform independent utilities and one- and two-dimensional spatial models, including clustered voters. Document how candidate locations are generated and how distances become scores. Include 17 voters for continuity and larger odd and even electorates to test how ties affect results. Predefine the grid and compute the replication count from a target Monte Carlo error before inspecting new outcomes.

### Separate what voters know from what the analyst assumes

- **Primary comparison** · STAR receives discretized 0–5 scores. RCV-IRV receives the strict order of the same underlying utilities. Resolve exact latent ties by a documented, independent rule. This represents access to finer distinctions on the ranked ballot.
- **Same recorded information** · Keep the star ballot unchanged. For RCV-IRV order tied candidates either by the original column order or by an independent seeded permutation within each voter’s tied group. Include ties at zero. Reuse the random priority of a surviving candidate when the field changes.
- **Order sensitivity** · Repeat the tie completion with multiple seeds and independently relabel columns while preserving voter preferences. Undo the relabeling before comparing winners. Report how often the winner changes and how often the first column wins. Treat the electorate as the unit of replication.
- **Distinct-score control** · Use the pilot design only through six candidates. With six distinct scores, each voter must use every level. From seven onward a repeated integer score is unavoidable. A repeated score can reflect indifference or compression. Keep those assumptions distinct.

These are explicit models of ballot formation. A simulation that sorts a star ballot cannot recover how a voter would have filled out a separate ranked ballot.

### Publish what happens in ties

Specify the STAR finalist and runoff rules and the RCV-IRV stopping and elimination rules in advance. First stop at any unresolved tabulation tie. Publish counts of both decided and equal, both decided and different, STAR alone decided, RCV-IRV alone decided, and neither decided. Never count an unresolved outcome as an agreement.

For a separate sensitivity analysis, complete ties by a precommitted random priority independent of the ranking-completion order. Compare common and independent priorities for the two methods. On small fields branch over valid elimination choices and potential finalists. Report guaranteed disagreement when winner sets are disjoint, and possible disagreement if any permitted pair differs. State whether any shared priority restricts the reachable pairs.

### Estimate uncertainty and check the implementation

Report different / both decided, both decided / all and different / all with counts beside them. Use Wilson intervals within independent cells. Estimate differences across matched conditions with a paired bootstrap over whole electorates, keeping all nested fields and completion draws together. Preselect the primary contrast. Label other comparisons exploratory. Quantify model sensitivity separately.

Recount a stratified sample of agreements, disagreements and ties independently. Include equal top scores, all-equal ballots, nondecisive tied ranks and tied eliminations. Test candidate relabeling on tie-free examples and verify that rank completion never changes STAR. Archive source revisions, exact commands, synthetic ballots, exclusions and expected outputs.

## Closest prior work and literature gap to check

- [Wolk, Quinn & Ogren (2023)](https://link.springer.com/article/10.1007/s10602-022-09389-3) analyze simulated satisfaction and strategic incentives. Two methods can choose different winners while producing the same mean satisfaction. Our primary outcome is identity of the paired winners. [The publisher’s correction](https://link.springer.com/article/10.1007/s10602-023-09426-9) explains the change to open access.
- [Delemazure & Peters (2024), Generalizing Instant Runoff Voting to Allow Indifferences](https://arxiv.org/abs/2404.11407) is the closest work on equal ranks. They define and compare Approval-IRV and Split-IRV. **Any claim about equal scores has to start here.** STAR is not part of their comparison as far as our keyword search of the paper shows.
- **Possible and necessary winners** (Konczak & Lang 2005; [Xia & Conitzer, JAIR](https://jair.org/index.php/jair/article/download/10705/25579/19926)) is the standard language for “who could win under some completion.” A disagreement is robust when the STAR winner is not a possible instant-runoff winner. The possible-winner problem for STV is NP-complete in general, so say how large an exact check can go.
- [Calia, Conigliari, McGuire & Sivek (2023)](https://sites.temple.edu/sivek/files/2023/10/DocRanPrefElections.pdf) measure disagreement between ranked methods on real ballots. In their single-seat political elections instant runoff agreed with the Condorcet winner 98.4% of the time. Simulated rates here are far higher, and the paper must explain why.
- [Calia & Sivek (2023), Disagreement of Counting Methods in Simulated Ranked Preference Elections](https://sites.temple.edu/sivek/files/2023/10/Election_Simulation_Survey.pdf) is **the closest simulation study found so far.** It compares six methods over several voter models and notes how agreement moves with the number of candidates and voters. STAR is not included and Range voting with 0–99 points is. A paper on field size alone would look like an extension of theirs, so the equal-score results have to carry the novelty.
- [Clelland (2023)](https://arxiv.org/abs/2303.00108) recounts the 2022 Alaska special election under Approval and STAR with stated assumptions about scores.
- [Tideman, Choosing among the Variety of proposed Voting Reforms](https://link.springer.com/article/10.1007/s10602-022-09377-7) supplies a broader comparison of reform goals. [Richie, Seitz-Brown & Kaufman, The case for Instant Runoff Voting](https://link.springer.com/article/10.1007/s10602-022-09379-5) gives the case for instant runoff from its advocates’ perspective.

Before claiming novelty, search for rule agreement, election consistency, winner divergence, indifference classes, ballot coarsening, tie completion and score-runoff simulations. Include papers using the name “score then automatic runoff.” Record candidate ranges, ballot conversions, joint denominators and tie policy. If an existing study answers the question, frame this as a replication with a matched sensitivity analysis.

## Cautions and framing corrections

Disagreement alone gives no direction of merit. For a secondary analysis report how often each method elects the candidate preferred to every rival head-to-head, when such a candidate exists, and how much utility the winner loses relative to the highest total. Show cycles and missing benchmarks. Schulze agreement is a comparison with another voting rule. It cannot independently validate which winner is best.

**Expect the referee to ask** why anyone would trust uniform random voters. Lead with a spatial or data-calibrated model and keep uniform scores as a stress test.

**Interests and tools to declare.** Volunteer work for STAR Voting projects is a non-financial interest. The journal also asks authors to document use of a large language model in the Methods section, beyond copy editing.

## Is it ready for Social Choice and Welfare?

**Anyone may submit, and this version would probably be declined.** The journal emphasizes theory, and “more candidates, more disagreement” is what a referee expects.

| A referee would look for | Where it stands |
| --- | --- |
| Rates that survive other assumptions | Done for scale, stretching, electorate size and equal ranks. Strategic voting and incomplete rankings are not covered. |
| A second implementation | Done. Two Rust programs, a Python recount and the STAR tabulator agree. |
| A theorem as the main result | **Missing.** The three propositions are short and may be known. The large-electorate disagreement rate for three candidates on a line is a good target. |
| Ballots from real people | **Missing.** [Voter Autrement 2017](https://zenodo.org/records/1199545) tested scoring rules and instant runoff online with 37,739 participants. Check first that the same person’s scores and ranking can be linked. |
| Proof that the question is new | **Missing.** Finish the literature search below. |
| A preregistered confirmatory run | **Missing.** All results so far are exploratory. |
| A human author who can defend each line | **Missing.** AI tools wrote much of the code and text. The author has to understand, rewrite and check it, and the journal asks for the use to be documented. |

Next in order: the literature search, the real ballots, then the theorem. If the theorem does not come, consider a simulation or applied journal instead.

## Submission notes · Social Choice and Welfare, read December 22, 2026

- Unaffiliated authors are provided for in the [guidelines](https://link.springer.com/journal/355/submission-guidelines): city and country are used in place of an institution. No sponsor or mentor is mentioned.
- Abstract 150 to 250 words, LaTeX preferred and Word accepted, data availability statement and competing-interest statement required. No length limit is stated in the part we read.
- Median time to first decision is 16 days, which suggests many papers are declined without review.
- Open collections: [Social Choice Engineering](https://link.springer.com/collections/gddhheaiji) (editor Jérôme Lang) and [Participatory Budgeting and Multi-Winner Elections](https://link.springer.com/collections/agiaahecgf) (editor Piotr Skowron).

## Supporting assets and execution sketch

- [How to approach the journal](../HOW_TO_APPROACH.md) · [interactive report of the STAR-IRV-Study pilot](https://masiarek.github.io/star-irv-study/Explore.html) · [its review](../reviews/star_irv_study_review.md).
- [Change candidate count](https://masiarek.github.io/election-search/candidate-count.html#chart) · [seven through ten](https://masiarek.github.io/election-search/above-six.html#chart) · [winner benchmarks](https://masiarek.github.io/election-search/best.html).
- [Read the pilot implementation](https://github.com/masiarek/election-search/blob/60582fc463e0666bdf95e16c98676fa2aec22aec/examples/benchmarks.rs) · [distinguish the model families](https://masiarek.github.io/star-voting-library/07_Concepts/topics/election_simulation_models.html#two-families-of-model).
- [Try a small disagreement](https://masiarek.github.io/election-search/star-irv.html?candidates=3&voters=5&trial=181#tabulation). A selected example illustrates a mechanism. Use the complete experiment for frequency claims.

Reproduce the pilot at the pinned revision, compare parsed JSON, then preregister a separate confirmatory run with fresh seeds.

```sh
git clone https://github.com/masiarek/election-search.git election-search-pilot
cd election-search-pilot
git checkout --detach 60582fc463e0666bdf95e16c98676fa2aec22aec
cargo run --locked --release --example benchmarks > replay.json
python3 -c 'import json, pathlib as pl, sys
read = lambda name: json.loads(pl.Path(name).read_text())
sys.exit(read("replay.json") != read("reference/benchmarks.json"))'
```
