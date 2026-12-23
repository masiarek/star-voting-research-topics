# How to publish on STAR Voting without an institution

[Browse nine research questions](README.md#the-slate) · [Read the pilot review](reviews/star_irv_study_review.md) · [Repeat the experiments](VERIFICATION.md)

A useful first paper answers one question a skeptical reader can check. For [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), voters give each candidate 0 to 5 stars and the two highest totals face an automatic runoff. [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html) uses rankings and transfers ballots as candidates leave the count. The difference matters even when the same people vote. A ranking records who comes first. A score can also distinguish a narrow gap from a wide one, but two candidates may receive the same score.

## Do you need a mentor?

The [Social Choice and Welfare submission guidelines](https://link.springer.com/journal/355/submission-guidelines) accommodate unaffiliated authors using city and country. A critical reader can still make a substantial difference.

1. Prepare one page with your question, one worked example, the closest paper, a link to runnable code and the point you are least sure about.
2. Look for relevant authors in the linked papers or the [COMSOC seminar](https://www.comsocseminar.org/). Choose someone whose methods can expose a weakness in yours.
3. Ask a specific question. For example, “Do these two ways of counting tied ranks isolate the effect I claim, or does the counting rule also change?”
4. If someone wants to collaborate, agree on contributions, authorship and responsibility for checking the work. A brief comment can be acknowledged with permission.

## Which paper first?

| If you enjoy… | Start with | First deliverable |
| --- | --- | --- |
| Proofs | [9 · Bloc STAR’s shortlist](topics/09_bloc_star_shortlist.md) | A short proof, a counterexample to an overbroad extension if one exists, and a search for earlier versions of the result |
| Simulation | [8 · Winner agreement](topics/08_star_irv_disagreement.md) | A paired comparison with one field-size contrast and a preselected treatment of ties |
| Empirical data | [1 · Rank-to-score reconstruction](topics/01_would_star_have_changed_the_outcome.md) | A table showing which conclusions survive alternative conversions of one ranked election |

## An angle for topic 8

**How often does changing the order within equal star scores change the ranked winner while leaving STAR unchanged?** Compare the same voters and candidates before and after shuffling. Report the fraction of individual winners that switch alongside the net change in agreement. The [seven-candidate example](reviews/star_irv_study_review.md#three-checks-to-try) shows why the answers can be very different.

The [follow-up](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) gives an important limit to this explanation. With seven candidates on a shared map, moving from 0–5 to 0–100 points makes the order of tied candidates less consequential. The two methods still disagree at nearly the same rate. [Approval-IRV behaves differently](topics/08_star_irv_disagreement.md#third-pilot-december-23-2026--robustness-checks) because it can count equal rankings directly.

### From pilot to paper

1. **Reproduce an existing table.** Start with the [published counts](VERIFICATION.md#check-the-published-numbers). Save a small synthetic election and recount it by hand. The [example below](#tools) takes nine ballots.
2. **Find the closest work.** Keep a dated table of sources, voting rules, candidate counts, types of ties and outcomes. [Delemazure and Peters](https://arxiv.org/abs/2404.11407) study how to count equal rankings. A replication or sensitivity study can be useful even when a related result exists.
3. **Specify the new test in advance.** Choose the primary comparison, voter model, score cutoffs, tie policy, uncertainty calculation and stopping rule. Publish a dated protocol before generating new results. Keep the exploratory pilots separate.
4. **Run matched elections.** Retain voters and existing candidates as the field grows. Give each trial a reproducible identifier. When measuring uncertainty, keep its field sizes and ranking shuffles together. Ask a collaborator to implement the written rules independently and compare individual winners.
5. **Write around one figure.** Introduce the question and prior work, define the ballots and rules, show an example of agreement and one of disagreement, then report the main comparison, robustness checks and limits. End with exact code and data revisions and instructions for regenerating the figure.

## Questions a referee will ask

| Question | Evidence to provide |
| --- | --- |
| Why these voters? | Explain the [four models](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html#voters-and-candidates). Use clustered voters for a substantive example and independent draws as a control. |
| What does 98.4% in the literature measure? | [Calia and colleagues, section 2.3](https://sites.temple.edu/sivek/files/2023/10/DocRanPrefElections.pdf#page=4) compare RCV-IRV with the candidate who beats every rival head to head, conditioning on such a candidate existing. Their table has no STAR column. |
| How do voters use the scale? | [Stretching scores](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html#let-voters-use-the-whole-scale) lowered disagreement by about four to six percentage points for three candidates in three of four models. With seven candidates the changes were smaller. |
| What can you prove? | Examine the [three propositions](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html). State their assumptions, check prior work and identify which questions still need a proof. |
| Who breaks a tie? | Distinguish equal scores on one ballot, a tie in total stars for a finalist spot, and a tie for elimination. Document the [two STAR implementations](reviews/star_irv_study_review.md#when-the-star-implementation-matters). |
| Which elections enter the denominator? | Show jointly decided trials, observed disagreements and all simulated trials. Show the effect of settling the remaining ties [separately](topics/08_star_irv_disagreement.md#second-pilot). |
| Can you infer private preferences from a score? | Define which preferences the simulator knows and what each ballot records. A tied score does not reveal the voter’s strict order. |
| Does disagreement show which winner voters prefer? | Winner identity alone cannot answer this. State any additional measure and its assumptions. [Topic 6](topics/06_metric_distortion_of_star.md) addresses a worst-case question. |

## Staying focused on STAR

For the first paper, keep one main comparison. A change to the way equal rankings count also changes the rule. A comparison of mean satisfaction needs a model of utility. A study of [strategic voting](topics/04_coalition_manipulability_gtc.md) needs a model of what voters know and what they might do. Treat each as a separate question unless the main result depends on it.

## Before submitting

- Recheck the [journal’s current instructions](https://link.springer.com/journal/355/submission-guidelines) for scope, review format and length. For *Social Choice and Welfare*, prepare a 150–250 word abstract, a data availability statement for original research and a competing-interest statement. Describe relevant volunteer work. The journal prefers LaTeX and accepts Word.
- List people who meet the journal’s authorship requirements. AI assistants cannot be authors. Document substantive use in Methods or an appropriate equivalent section and have human authors verify all claims, citations and code.
- Check whether [Social Choice Engineering](https://link.springer.com/collections/gddhheaiji) or [Participatory Budgeting and Multi-Winner Elections](https://link.springer.com/collections/agiaahecgf) is accepting relevant submissions. A journal’s median time to first decision cannot tell you its rejection rate.
- Check [Springer’s preprint policy](https://link.springer.com/brands/springer/journal-policies) and disclose any preprint when submitting. Check [arXiv’s endorsement policy](https://blog.arxiv.org/2026/01/21/attention-authors-updated-endorsement-policy/) before planning a first upload.

## Tools

This example was checked with [pref_voting](https://pref-voting.readthedocs.io/en/stable/profiles.html) 1.18.1. Run it in a Python environment with that version installed. The ballots have distinct scores, so Approval-IRV counts one top remaining choice per voter here.

```python
from pref_voting.grade_profiles import GradeProfile
from pref_voting.grade_methods import star
from pref_voting.iterative_methods import approval_irv

ballots = (
    [{0: 5, 1: 3, 2: 0}] * 4
    + [{0: 0, 1: 3, 2: 5}] * 3
    + [{0: 3, 1: 5, 2: 0}, {0: 0, 1: 5, 2: 3}]
)
p = GradeProfile(ballots, list(range(6)), cmap={0: "Avi", 1: "Brook", 2: "Cole"})
assert star(p) == [1]
assert approval_irv(p.to_ranking_profile()) == [0]
```

Brook scores 31 stars, Avi 23 and Cole 18. Brook wins the STAR runoff 5–4 against Avi. The ranked count starts with Avi 4, Cole 3 and Brook 2. Brook leaves first and one ballot transfers to each rival, giving Avi a 5–4 win.

**Check tied cases separately.** Version 1.18.1 returns both finalists on a tied STAR runoff even if their total stars differ. For example, scores (5, 0) and (2, 3) give a 1–1 runoff with star totals 7–3. Decide how to compare multiple returned winners with a rule that resolves ties before reporting agreement.
