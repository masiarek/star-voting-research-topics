# What would a risk-limiting audit of STAR Voting need to check?

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Proposed July 24, 2026. This is a statistical research proposal. Audit procedures, risk limits and certification decisions remain open.

**Possible venues** · E-Vote-ID, the VOTING workshop or an election technology journal.

**Supporting library** · [Equal Support in a runoff](https://github.com/masiarek/star-voting-library/blob/master/01_STAR/02_Examples/cases/cases_pages/equal_support_runoff_demo.md) and [STAR Secure’s open audit question](https://masiarek.github.io/star-secure-spec/QUESTIONS.html#q-09).

## Abstract

A risk-limiting audit uses a trustworthy paper record and random sampling to limit the chance of allowing a wrong outcome to stand without correction. In [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), the two highest total scores advance to a runoff. A ballot counts for the finalist it scored higher. What evidence would confirm the two finalists and the runoff winner, and how much work would close margins require?

## Research question

Which claims suffice to establish the reported finalist pair and winner? Could a smaller set establish just the winner? How does the workload change as the second and third score totals converge, or as the number of preference votes in the runoff shrinks?

## Methodology

Begin with m ≥ 2 candidates, complete valid 0–5 star ballots, a strict cutoff between finalists and non-finalists, and a strict runoff winner. Let A and B be the reported finalists, with A reported elected. An **assorter** gives each paper ballot a number whose population mean must exceed one half for a particular assertion to hold.

| Claim | Value for a ballot with scores s | Why it works |
| --- | --- | --- |
| Finalist F outscores non-finalist C | ½ + (s(F) − s(C)) / 10 | The mean exceeds ½ exactly when the total score difference is positive. |
| A wins the runoff against B | 1 if s(A) > s(B), 0 if s(A) < s(B), ½ if equal | Equal Support contributes zero to the preference margin. |

For each finalist, compare against all m − 2 non-finalists. These **2(m − 2) + 1** strict assertions together establish the pair and the runoff winner under those assumptions. The finalists can tie one another on total stars while both strictly outrank everyone else. If the cutoff or runoff requires a tiebreak, the strict argument may fail. Document the governing rule and what further evidence it requires.

**Worked check.** With candidates A, B, C, use ballots (5, 2, 0), (4, 4, 1) and (1, 5, 0). Totals are 10, 11 and 1. The runoff has one preference each and one equal score. Its assorter mean is (1 + ½ + 0) / 3 = ½, so the strict runoff assertion fails. Raising A’s second score to 5 changes the runoff mean to ⅔. If every ballot gives the finalists equal scores, neither gets a preference vote and a share among preference votes is undefined.

## Literature gap and closest prior work

[Stark’s SHANGRLA, section 2.5](https://arxiv.org/pdf/1911.10035#page=6) already treats weighted additive comparisons and mentions STAR. Build on that construction and specify the outcome being checked. [ALPHA](https://arxiv.org/abs/2201.02707) and [mismatch-based audits](https://arxiv.org/abs/2503.16104) give statistical context. Compare [RAIRE](https://arxiv.org/abs/1903.08804) for instant runoff voting ([RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html)) when designing a workload comparison. See [earlier search notes](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/05_risk_limiting_audits_for_star.md#literature-gap-and-closest-prior-work) for additional leads.

## Cautions and framing corrections

Confirming one particular pair can be stronger than confirming the winner. For instance, a different runner-up could lose to the same winner. Specify how disputed marks, missing ballots, all-equal scores, write-ins, manifest errors and tied outcomes affect the audit population and escalation. The algebra above alone provides no sequential test, risk guarantee or operational approval.

## Supporting assets in star-voting-library

**Compare two kinds of ties.** [Fruit in the STAR Voting Lab](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=fruit&report=text) has two tied leaders who both advance. The [Snacks tie](https://masiarek.github.io/star-secure-spec/phase1/play.html?scenario=snacks&example=tie) also needs a runoff tiebreak. Check which strict assertion would fail.

- Read the [STAR tabulator](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py), [runoff percentage tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_runoff_percent.py), [winner tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_single_winner_positive.py) and [test harness checks](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_harness_selfcheck.py) for the count being audited.
- The [Burlington case](https://github.com/masiarek/star-voting-library/tree/master/method_comparisons/burlington_2009), [ranked fixture](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/burlington_2009/cases/burlington_2009_irv.yaml) and [Alaska special](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/alaska_2022/cases/bv2213_k3fmwv_alaska_2022.yaml) and [general election cases](https://github.com/masiarek/star-voting-library/blob/master/method_comparisons/alaska_2022_general/cases/bv2214_m3hb6y_alaska_2022_general.yaml) illustrate outcome comparisons. [Converting ranks to stars](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tools_adam/convert_ranks_to_scores.py) creates hypothetical scores. It cannot establish what a paper ballot marked in stars would show.
- The [catalog](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/CATALOG.md), [elections](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/elections.csv) and [races](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/YAML_test_case_index/races.csv) describe case material. They cannot establish the accuracy or custody of any paper trail.

## Execution sketch

Use synthetic profiles varying the two margins independently. Keep the audit population, error model, risk limit and stopping rule explicit. Compare sample sizes, full-count frequency and error handling on matched profiles. Separate a ballot-polling design from a comparison with individual electronic records. Before any operational recommendation, obtain an independent statistical review and a separate decision on jurisdiction-specific rules.

## Related questions

- [1 · Rankings to stars](01_would_star_have_changed_the_outcome.md) — See why converted rankings can test counting software but cannot stand in for a paper record of star scores.
- [7 · Encrypted tallies](07_homomorphic_tallying_of_star.md) — Compare the evidence needed to support the electronic calculation with what can be checked from individual paper ballots.
- [8 · Winner agreement](08_star_irv_disagreement.md) — Use the published finalist-tie comparison to identify examples where confirming score totals alone does not settle the result.
