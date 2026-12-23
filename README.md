# STAR Voting research topics

Nine questions for a first paper, a replication or a collaboration. Start with the [publication guide](HOW_TO_APPROACH.md), [explore the paired elections](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/explore.html) or [check the numbers](VERIFICATION.md). These are **working proposals**. Literature searches can miss prior work, and none of these notes has been peer reviewed.

In [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html) (Score Then Automatic Runoff), voters give candidates 0 to 5 stars. The two highest totals advance. Each ballot counts for the finalist it scored higher. **Equal Support** means the ballot gave both finalists the same score and adds a runoff vote to neither. [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html) is the instant runoff form of ranked choice voting. It eliminates a last-place candidate and transfers ballots to their next remaining choice until there is a winner.

## The slate

| Topic | What you could do first | Evidence so far |
| --- | --- | --- |
| 1 · [Would STAR have changed an election?](topics/01_would_star_have_changed_the_outcome.md) | Find which winners remain possible when rankings leave star scores unknown. | Case studies and a proposed comparison |
| 2 · [Representation under STAR-PR](topics/02_starpr_justified_representation.md) | Test whether a large group with a common favorite gets a representative. | Proposed axiom tests |
| 3 · [Smallest paradox examples](topics/03_minimal_paradox_instances.md) | Recount a counterexample and check every smaller case in a stated range. | Worked examples, minimum sizes open |
| 4 · [Coalition strategy](topics/04_coalition_manipulability_gtc.md) | Reproduce published three-candidate comparisons before adding STAR. | Proposed simulation |
| 5 · [Risk-limiting audits](topics/05_risk_limiting_audits_for_star.md) | Write the claims needed to confirm both finalists and the winner. | Audit design to evaluate |
| 6 · [Worst-case distance to a winner](topics/06_metric_distortion_of_star.md) | Specify how distance becomes stars, then test a bound under that rule. | Proposed theory |
| 7 · [Counting encrypted STAR ballots](topics/07_homomorphic_tallying_of_star.md) | List which totals are needed and which the public would see. | Preliminary design question |
| 8 · [When do STAR and RCV-IRV disagree?](topics/08_star_irv_disagreement.md) | Change the field size or treatment of equal scores on the same simulated voters. | [Reproduced pilot results](reviews/star_irv_study_review.md) |
| 9 · [Bloc STAR’s shortlist](topics/09_bloc_star_shortlist.md) | Follow the losing finalist into the next seat’s runoff. | Proof sketch and [executable checks](VERIFICATION.md#bloc-star) |

## Follow a question across topics

- **How much does a ballot tell us?** [Topic 1](topics/01_would_star_have_changed_the_outcome.md) starts with ranks and tries multiple scores. [Topic 8](topics/08_star_irv_disagreement.md) works in the opposite direction. For a seven-candidate ballot, at least two candidates must share one of the six star scores. What happens when a ranked count needs their order?
- **Could it happen, and how often?** [Topic 3](topics/03_minimal_paradox_instances.md) asks for one small example. [Topic 4](topics/04_coalition_manipulability_gtc.md) estimates frequencies under explicit models. [Topic 6](topics/06_metric_distortion_of_star.md) asks how bad the worst case can be.
- **Who gets a seat?** [Topic 9](topics/09_bloc_star_shortlist.md) studies repeated STAR with unchanged scores. [Topic 2](topics/02_starpr_justified_representation.md) asks what changes when voters’ remaining influence depends on earlier seats.
- **What would convince an observer?** [Topic 7](topics/07_homomorphic_tallying_of_star.md) concerns evidence about an electronic tally. [Topic 5](topics/05_risk_limiting_audits_for_star.md) asks whether a paper audit supports the reported outcome.

## Try a worked example

| If you want to… | Try this | Continue with |
| --- | --- | --- |
| See why a tie for first may need no tiebreak | [Fruit in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit&report=text) | [Which two finalists must an audit confirm?](topics/05_risk_limiting_audits_for_star.md#methodology) |
| Recover what a ranking leaves unknown | [Alaska’s rankings and star scores](https://masiarek.github.io/rcv-irv-library/clelland.html) | [Which conclusions survive several conversions?](topics/01_would_star_have_changed_the_outcome.md#methodology) |
| Change the number of candidates | [Election Search](https://masiarek.github.io/election-search/candidate-count.html#chart) | [Why the denominator matters](topics/08_star_irv_disagreement.md#what-the-exploratory-data-already-show) |
| Test how multiple seats change a result | [Bloc STAR’s two-seat example](topics/09_bloc_star_shortlist.md#results-in-hand) | [What changes when a group spends voting weight?](https://github.com/masiarek/star-voting-library/blob/master/03_STAR_PR/01_Learn/STAR_PR/allocated_score.md) |

## Take any of these

You are welcome to pick a question, run your own study and publish it under your own name without asking or crediting this repository. Cite the studies, data and software you use.

The repository is under the [MIT licence](LICENSE). For this repository’s own material the owner waives the notice requirement. Linked projects keep their own licences.

## Relationship to star-voting-library

The [STAR Voting Library](https://masiarek.github.io/star-voting-library/) has beginner explanations, worked cases, tabulators and simulations. Each proposal links to the relevant [source files](https://github.com/masiarek/star-voting-library). Use the [verification notes](VERIFICATION.md) for fixed versions of the pilots. Live examples can change.

## How the topics were checked

The July 24, 2026 search covered topics 1–5. Topic 6 had a separate follow-up search on July 26. Topic 7 had a preliminary pass in August. Topics 8 and 9 are December proposals with exploratory work. **Originality is open for all nine.** Record new searches and check the closest paper’s actual definitions before claiming a gap.

## How this slate was produced

AI assistants helped draft and challenge the proposals. The original workflow inventoried Library assets, generated questions, selected five and assigned a separate critic to each of those five. The [inventory](artifacts/scout_assets.md), [recorded output](artifacts/workflow_result.json), [ideation script](artifacts/ideation_workflow.js) and [drafting script](artifacts/drafting_workflow.js) preserve that historical process. Their counts, paths and novelty judgments describe the original search. See [the earlier notes](https://github.com/masiarek/star-voting-research-topics/tree/9919160115b376b0d06485aa1ec362e081477f39) for the original wording.

## Status

[What was rerun and what remains open](VERIFICATION.md) distinguishes arithmetic checks, local reruns, mathematical arguments and independent replication.
