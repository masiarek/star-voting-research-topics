# Review of the STAR-IRV-Study pilot

[Topic 8](../topics/08_star_irv_disagreement.md) · [Explore the charts](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html) · [How the four voter models work](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html#voters-and-candidates) · [Reproduce the counts](../VERIFICATION.md#paired-study)

## Verdict

**Individual winners can change even when average agreement barely moves.** This is a useful demonstration of how to measure sensitivity. The frequency depends on the model of voter preferences, the scoring scale and how the count resolves ties. This AI-assisted review covers synthetic data and remains open to independent replication.

## What was checked

The [original pilot](https://github.com/masiarek/star-irv-study/tree/1402c771bc6454dbf3186ea948fb3b775a87dce7) and its [original viewer](https://masiarek.github.io/star-irv-study/Explore.html) compare [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) with [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html), the instant runoff form of ranked choice voting. STAR uses preferences rounded to 0–5 stars. The main ranked count uses the order **before rounding**. Alternative rankings shuffle candidates only within each voter’s equal-score groups.

The local rerun passed all 33 checksums and regenerated the results and viewer. The [Library version](https://github.com/masiarek/star-voting-library/tree/6909ceb52f6f5106b1488b48fa17d9a18efbedcf/06_Other/simulations/winner_agreement) shares the ten original tables. Its additional STAR tiebreak table isolates a separate question.

Four voter models × two electorate sizes × 1,000 trials × 19 field sizes give **152,000 field counts**. A field contains the first 2 through 20 candidates of one ordered draw. The tighter and overlapping groups reuse the same underlying draws. There are 6,000 distinct family identifiers. Keep each family together when estimating uncertainty across settings.

## Three checks to try

| Change one thing | What to look for | What it measures |
| --- | --- | --- |
| Spread out the voter groups, with 101 voters and seven candidates | STAR and RCV-IRV agree in 533 of 1,000 tighter-group trials and 490 of 1,000 overlapping-group trials. | Sensitivity to how similar voters are within each group |
| Shuffle equally scored candidates in the independent model, with 101 voters and seven candidates | Agreement goes from 568/1,000 (56.8%) to 18,603/32,000 (58.13%). Yet 15,772/32,000 shuffled rankings of whole electorates change the RCV-IRV winner (49.29%). | Net agreement and individual winner changes answer different questions. The 32 shuffles per trial are repeated measurements. |
| Change the priority used to settle count ties, with 101 voters and 20 candidates in tighter groups | All 1,000 counts encounter a last-place tie at a positive total. The alternative draw changes 95 RCV-IRV winners. | A tie can occur without changing who wins. |

[Results table](https://github.com/masiarek/star-irv-study/blob/1402c771bc6454dbf3186ea948fb3b775a87dce7/data/results.csv) · [Definitions and controls](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html)

## When the STAR implementation matters

If a ballot scores the two finalists equally, it gives neither a runoff vote. This is **Equal Support**. A tie in **total stars** across the finalist cutoff is a separate decision. For three or more tied candidates, the Library first compares head-to-head wins among them. The linked BetterVoting version goes directly to five-star counts. With a two-way tie for the last spot both compare the tied candidates head to head.

The [Library’s comparison](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html#when-the-star-tiebreak-changes-the-winner) holds the final draw fixed and changes that multiway step. Of 8,719 affected fields, 1,871 get a different pair of finalists and 674 get a different STAR winner. Against the original ranked winner, 138 fields gain agreement and 119 lose it. The net change over all 152,000 fields is only **19 more agreements**, or **0.0125 percentage points**. This isolates a rule change. Reproducing BetterVoting’s entire ballot processing and random draw is a separate task.

## Follow-up, December 23, 2026

The [current Library study](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html) adds [robustness checks](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) and [three propositions](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html). Its second simulator varies score use, scale, equal ranks and electorate size. With 20 candidates, 101 voters and overlapping groups, the original pilot found 813 disagreements in 1,000 elections. The second found 7,740 in 10,000 (77.4%). Different draws permit sampling variation. Reproducing the programs does not establish that sampling alone explains the difference.

Compare [the seven-candidate table](../topics/08_star_irv_disagreement.md#third-pilot-december-23-2026--robustness-checks) and [the replication checks](../VERIFICATION.md#robustness-study). A shuffle versus the original ranking asks what happens when the analyst loses access to the underlying preference order. A shuffle versus another shuffle asks how much the analyst’s random choices matter. Both programs can report these separately.

## What to change, most important first

1. **Scoring scale, now tested.** Compare fixed score cutoffs with a voter stretching their least and most preferred options to 0 and 5. Specify how to handle a zero range. Stretching again after each candidate enters can rescore existing candidates, so report this separately.
2. **Equal ranks, now tested separately.** [Approval-IRV and Split-IRV](https://arxiv.org/abs/2404.11407) change how a ballot counts. The [Election Search pilot](../topics/08_star_irv_disagreement.md#second-pilot) tries these on different synthetic data. The newer simulator compares them on its own matched profiles. Keep the experiments separate.
3. **Control, now formalized.** Under independent, identically distributed continuous preferences, conditional on the rounded scores, all orders within each tied group are equally likely. Independent uniform shuffles reproduce this distribution if the count priority is independent. Expected agreement therefore stays the same. Finite samples can differ, and the argument need not hold for spatial voters.
4. **Plan a new run.** Choose a primary contrast and precision target first. At 1,000 independent trials in a single setting, a proportion near one half has an approximate 95% margin of 3.1 percentage points. For differences, resample whole matched families. Archive the code, seeds and results of a separate recount.

The [December 22 review](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/reviews/star_irv_study_review.md) also described fresh draws and a stretched-scale experiment. The pinned tables do not contain those runs. Those earlier estimates remain unverified. The [new scale experiment](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html#let-voters-use-the-whole-scale) has its own data and code.

## What to keep

Keep the paired fields, separate ballot ties from count ties, and let readers inspect both [individual examples and aggregate charts](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html). For real rankings with unknown score gaps see [topic 1](../topics/01_would_star_have_changed_the_outcome.md). For the consequences of choosing different winners see [topic 6](../topics/06_metric_distortion_of_star.md).
