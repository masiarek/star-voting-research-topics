# Counting STAR ballots under encryption

[All topics](../README.md#the-slate) · [Related questions](#related-questions)

**Status** · Preliminary research proposal, August 20, 2026. The disclosure policy, proof system and trust assumptions remain open. This document makes no deployment or security claim.

**Possible venues** · E-Vote-ID, the VOTING workshop or an applied cryptography venue.

**Supporting library** · [Counting under encryption](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/homomorphic_tallying.md) and [STAR Secure’s worked runoff](https://masiarek.github.io/star-secure-spec/RUNOFF.html).

## Abstract

In [STAR Voting](https://masiarek.github.io/star-voting-library/01_STAR/01_Learn/STAR_start_here.html), total stars identify the finalists. The runoff asks how many ballots scored one finalist higher than the other. An encrypted tally design needs evidence about **both** stages while limiting what observers learn about individual ballots. Homomorphic tallying means computing an aggregate from encrypted inputs. What must be counted, checked and published to support the declared STAR rule?

## Research question

1. Which totals suffice for a particular version of the rule, including its treatment of ties?
2. If ballots provide scores and pairwise preferences separately, what evidence shows that both describe the same choices?
3. Can observers verify the reported outcome under a policy that releases only selected totals? How would that differ from publishing every pairwise comparison?
4. What assumptions govern who can learn intermediate results, which checks observers perform and what happens when evidence is missing?

## Methodology

**Begin with the count.** Pin the definition of a valid ballot, treatment of blanks and abstentions, definition of Equal Support and each tiebreak. For each candidate pair, classify each included ballot as preferring the first, preferring the second or scoring both equally. The three counts must add to the number of included ballots. The last category gives neither finalist a runoff vote. If there are no preferences, report a 0–0 tie and leave the between-finalist share undefined.

**Why score totals alone are insufficient.** Consider two candidates, A and B. The following synthetic profiles have the same totals and opposite runoff outcomes.

| Ballots in (A, B) order | Total stars | Prefer A | Prefer B | Equal Support |
| --- | --- | ---: | ---: | ---: |
| (3, 2), (3, 2), (0, 2) | 6, 6 | 2 | 1 | 0 |
| (2, 3), (2, 3), (2, 0) | 6, 6 | 1 | 2 | 0 |

**Compare two publication policies.** One design releases aggregate scores and pairwise counts. Another aims to reveal only the authorized result and evidence. List what each observer can learn, including in small groups. Document the evidence connecting reported preferences to valid scores, the agreed tally rule and the authorized input set. Distinguish correct aggregation from ballot privacy and from evidence that a voter’s selections were captured as intended.

| Decision | Useful companion material | Question to keep open |
| --- | --- | --- |
| Which values are needed? | [Five-ballot example](https://masiarek.github.io/star-secure-spec/SCENARIOS.html) and [summability](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/summability/README.md) | What additional values does the selected tiebreak need? |
| Which values may be published? | [STAR Secure disclosure review](https://masiarek.github.io/star-secure-spec/QUESTIONS.html#disclosure-review) | Which aggregates, if any, should observers see? |
| Which record supports a recount? | [STAR Secure paper-audit question](https://masiarek.github.io/star-secure-spec/QUESTIONS.html#q-09) | How would discrepancies between records be resolved? |

## Literature gap and closest prior work

- [Haines, Pattinson and Tiwari on Schulze](https://link.springer.com/chapter/10.1007/978-3-030-41600-3_4) provide a precedent for verifiable tallying with pairwise comparisons. Compare the ballot validity conditions and the information released for each rule.
- Compare [Ordinos](https://eprint.iacr.org/2020/405), [the verifiable tally-hiding toolbox](https://eprint.iacr.org/2021/491), [Kryvos](https://eprint.iacr.org/2022/1132), [seat allocation work](https://link.springer.com/chapter/10.1007/978-3-031-50594-2_11) and [order-based voting](https://arxiv.org/abs/2205.10580). Record whether intermediate results are private from observers, authorities or both. Check the treatment of graded ballots, including Majority Judgment.
- [Complex Elections via Threshold (Fully) Homomorphic Encryption](https://eprint.iacr.org/2025/1482) is a further comparison. Verify the supported rule and output policy before drawing conclusions. The similarly named [STAR-Vote](https://arxiv.org/abs/1211.1904) concerns a voting system architecture. Distinguish papers about that system from papers about Score Then Automatic Runoff.
- [ElectionGuard](https://github.com/microsoft/electionguard-rust), [Helios](https://vote.heliosvoting.org) and [Belenios](https://www.belenios.org) are background systems. Their existence alone tells us little about support for a specific STAR rule. The [earlier notes](https://github.com/masiarek/star-voting-research-topics/blob/9919160115b376b0d06485aa1ec362e081477f39/topics/07_homomorphic_tallying_of_star.md#literature-gap-and-closest-prior-work) list additional directions for review.

## Cautions and framing corrections

Summability means compatible subtotals can be combined. It leaves input validity, privacy, trust and verifiability to be established separately. A correct result on synthetic examples tests functional behavior. Any formal claim would need its own definitions, evidence and independent review. The linked STAR Secure documents are research drafts.

## Supporting assets in star-voting-library

**Check what can be added locally.** The [two-precinct example](https://masiarek.github.io/rcv-irv-library/audits.html) asks which subtotals combine across locations. Compare that question to [what observers should learn](https://masiarek.github.io/star-secure-spec/RUNOFF.html#what-should-observers-learn) from a published tally.

- Compare [STAR summability](https://github.com/masiarek/star-voting-library/blob/master/01_STAR/01_Learn/properties_and_limits/STAR_summability.md), [Ranked Robin](https://github.com/masiarek/star-voting-library/blob/master/05_Ranked_Robin/01_Learn/RCV_RR_summability.md), [RCV-IRV](https://masiarek.github.io/star-voting-library/06_Other/RCV_IRV/concepts/RCV-IRV-confusing-name.html) ([instant runoff example](https://github.com/masiarek/star-voting-library/blob/master/06_Other/RCV_IRV/concepts/RCV_IRV_lack_of_summability.md)) and the [summability examples](https://github.com/masiarek/star-voting-library/tree/master/method_comparisons/summability_demo).
- Follow the [tabulator](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/starvote_larry_hastings.py), [runoff percentages](https://github.com/masiarek/star-voting-library/blob/master/01_STAR/01_Learn/the_count/runoff_percentages.md), [tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_runoff_percent.py) and [pairwise counting notes](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/pairwise_counting.md) before comparing outputs.
- Inspect the [result format](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/result_json.py), [JSON schema](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/star_result.schema.json), [schema guide](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/result_schema.md) and [tests](https://github.com/masiarek/star-voting-library/blob/master/STARVote_LH_tabulation_engine/tests/test_result_json.py). Compare the [central tabulation notes](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/central_tabulation.md), [kernel requirements](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/rust_kernel_requirements.md) and [reference package](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/tabulation_engines/star_reference_package.md) to separate a count specification from its implementation.

## Execution sketch

Create a synthetic test table with ordinary runoffs, all-equal scores, tied finalist selection, no preference votes and a tied runoff. For each case, state the input, expected result and permitted observer output. Reconcile results with a plain count first. Record unresolved disclosure and review decisions before proposing implementation or benchmarks.

## Related questions

- [5 · Paper audits](05_risk_limiting_audits_for_star.md) — Follow the two stages of the tally into the paper audit. The finalist claims and runoff claim can require different sample sizes.
- [8 · Winner agreement](08_star_irv_disagreement.md) — The two STAR implementations can consume different information for a multiway tie. Specify the version before fixing the outputs.
