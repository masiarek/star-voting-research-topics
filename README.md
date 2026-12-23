# star-voting-research-topics — publishable research topics on STAR, Bloc STAR, and STAR-PR

Research-paper topics at different stages of review for peer-reviewed scientific literature (social choice, computational social choice, election technology), each with code and worked examples in the [star-voting-library](https://github.com/masiarek/star-voting-library).

## Take any of these

**Everything here is free to use.** Pick a topic, run the study and publish it under your own name. You do not need to ask, credit anyone or mention the library. If you do publish something, great.

The repository is under the [MIT licence](LICENSE). Its one condition is keeping the copyright notice in copies, and for the material in this repository that condition is waived. The linked projects keep their own licences.

**New here?** Read [How to publish on STAR Voting without an institution](HOW_TO_APPROACH.md) for the order of work, the questions a referee will ask and the journal’s requirements. The [pilot review](reviews/star_irv_study_review.md) covers [a simulation behind topic 8](https://github.com/masiarek/star-irv-study).

## How the topics were checked

**Topics 1–5** were produced together on 2026-07-24; each passed an adversarial novelty check against the published and preprint literature — no prior work answers any of the five as of that date. **Topic 6** was added on 2026-07-25 from a different route (it fell out of writing the library's distortion teaching page) and initially carried only a preliminary check; on **2026-07-26 it passed the same five-agent adversarial protocol** (five independent refuters + deep verification of the one wording-level challenge, which was rejected on a full read). The check's outputs — three new near-miss citations and a sharpened claim wording — are folded into its Literature gap and Cautions sections. **Topic 7** was added on 2026-08-20 by the same route as topic 6 — it fell out of writing the library's [Counting under encryption](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/homomorphic_tallying.md) page — and **carries only a preliminary check**: a single manual literature pass, not the five-agent protocol. That pass already cost it a claim (Haines, Pattinson & Tiwari homomorphically tally a pairwise matrix for Schulze, Coq-verified, VSTTE 2019), which is the best available evidence that its gap statement will narrow again under the full protocol. Do not read the slate's badge onto it.

## The slate

| # | Topic | Lens | Target venues | Novelty |
|---|-------|------|---------------|---------|
| 1 | [Would STAR Voting Have Changed the Outcome? Identified-set re-tabulation of 180+ U.S. RCV elections](topics/01_would_star_have_changed_the_outcome.md) | Empirical (real ballots) | Social Choice and Welfare; Electoral Studies; Public Choice | Open — closest: Clelland (2023), one election only |
| 2 | [Does Allocated Score Deliver Justified Representation? An axiom map for STAR-PR, SSS, RRV, with Bloc STAR as the majoritarian boundary](topics/02_starpr_justified_representation.md) | Axiomatic (multi-winner) | Social Choice and Welfare; ACM EC / AAAI-IJCAI; Mathematical Social Sciences | Open — zero peer-reviewed treatment of any of these rules |
| 3 | [Minimal Instances of Voting Paradoxes for STAR Voting: computer-aided bounds for a cardinal runoff rule](topics/03_minimal_paradox_instances.md) | Axiomatic (SAT/ILP) | Mathematical Social Sciences; Social Choice and Welfare; IJCAI / AAMAS | Open — the Brandt minimal-instance program has never touched a cardinal rule |
| 4 | [Coalition Manipulability of STAR Voting: inserting score-then-runoff rules into the Green-Armytage–Tideman–Cosman ranking](topics/04_coalition_manipulability_gtc.md) | Simulation / strategy | Social Choice and Welfare; Mathematical Social Sciences; Public Choice | Open — verified against all 58 papers citing GTC 2016 |
| 5 | [From One Line in SHANGRLA to a Practical Audit: risk-limiting audits for STAR](topics/05_risk_limiting_audits_for_star.md) | Election verification | E-Vote-ID; FC Voting workshop; election-tech venues | Open — Stark (2020) names STAR auditable but derives nothing |
| 6 | [What Is the Metric Distortion of STAR Voting? Worst-case welfare bounds for a deployed score-then-runoff rule](topics/06_metric_distortion_of_star.md) | Theory (worst-case welfare) | AAAI / IJCAI / AAMAS; AIJ; Social Choice and Welfare | Open — **passed the five-agent adversarial protocol 2026-07-26**; closest: Abramowitz-Anshelevich-Zhu (2019) preference strengths, Ebadian et al. (2023) approval-with-runoff (read in full, reproduced as a runnable library companion; its Ω(m) unit-sum lower bound imports to STAR outright), threshold approvals 1+√2 (AAAI 2024), preference intensities (arXiv:2601.02095), and the Mandal et al. communication-distortion line (wording-level challenge, rejected on verification) |
| 7 | [Counting STAR Under Encryption: verifiable homomorphic tallying for a score-then-runoff rule](topics/07_homomorphic_tallying_of_star.md) | Applied cryptography / election verification | E-Vote-ID; FC VOTING workshop; ESORICS / EuroS&P / CCS; JETS | **Preliminary only — has NOT run the five-agent protocol.** One manual pass (2026-08-20); closest: Haines-Pattinson-Tiwari (VSTTE 2019) homomorphic Schulze via an encrypted pairwise matrix, Coq-verified — conceded, and it narrows the claim to the score-ballot consistency proof; Ordinos / Cortier-Gaudry-Yang / Kryvos cover tally-hiding for ranked and graded ballots but no score-then-runoff rule |
| 8 | [When Do STAR and Instant Runoff Disagree? The Effects of Candidate Count and Equal Scores](topics/08_star_irv_disagreement.md) | Paired simulation, ballot conversion and unresolved outcomes | Social Choice and Welfare / Constitutional Political Economy | Exploratory, novelty review pending |
| 9 | [Bloc STAR Picks from N + 1 Names: a structure theorem and monotonicity](topics/09_bloc_star_shortlist.md) | Axiomatic (multi-winner), short note | Social Choice and Welfare, multi-winner collection | Proved, novelty unconfirmed (one short search) |

Every topic page is a mini-prospectus: abstract, research question, methodology, related-work section with the closest prior work found, cautions and framing corrections, verified links to the supporting library assets, and an execution sketch.

**Topic 8** is a preliminary proposal. A local rerun matched the pilot JSON across all 196 settings. Independent replication and the novelty review remain open.
A second pilot on December 22, 2026 settled every tie and added Approval-IRV and Split-IRV.

**Topic 9** came out of the library’s open question about Bloc STAR monotonicity.

## How this slate was produced

A 12-agent workflow (2026-07-24, ~933k tokens, 209 tool calls) over the star-voting-library checkout:

1. **Scout** — inventoried the library's research-grade assets (engines, cross-check harnesses, real-ballot conversions, frozen BetterVoting exports, paradox registries). Result: [artifacts/scout_assets.md](artifacts/scout_assets.md).
2. **Five ideation agents** — one per disciplinary lens (axiomatic theory, real-ballot empirics, simulation/strategy, multi-winner proportionality, implementation/verification), each proposing 2–4 topics with an honest statement of the literature gap.
3. **Judge** — deduplicated and merged 15+ candidates into the five strongest, balancing lenses and requiring at least one topic centrally about Bloc STAR / STAR-PR.
4. **Five adversarial novelty checkers** — one per selected topic, each searching arXiv / Google Scholar / Semantic Scholar for prior work with instructions to refute novelty, not confirm it. All five topics survived; their framing corrections are preserved on each topic page.

**Topic 6 did not come from that workflow.** It surfaced while writing the library's [distortion](https://github.com/masiarek/star-voting-library/blob/master/07_Concepts/topics/distortion.md) teaching page on 2026-07-25: mapping every method in the library onto the metric-distortion scoreboard turned up bounds for Copeland, Ranked Pairs, STV, Plurality, Borda and approval — and nothing at all for STAR, because STAR is neither ordinal (so the >= 3 lower bound does not bind it) nor idealized-cardinal (so distortion 1 is not free). The library page says so in print; topic 6 is that gap written up as a prospectus. It began with only a targeted literature search; on 2026-07-26 it passed the **five-agent adversarial protocol** as well (its status line records the run and the residual caveats).

The raw structured output of the whole run (slate + verdicts + scout inventory) is in [artifacts/workflow_result.json](artifacts/workflow_result.json); the exact orchestration scripts are [artifacts/ideation_workflow.js](artifacts/ideation_workflow.js) and [artifacts/drafting_workflow.js](artifacts/drafting_workflow.js).

## Relationship to star-voting-library

[star-voting-library](https://github.com/masiarek/star-voting-library) (public site: [masiarek.github.io/star-voting-library](https://masiarek.github.io/star-voting-library/)) is the reproducibility engine behind every topic on the slate: the Larry Hastings STAR engine fork, the pref_voting and abcvoting cross-check harnesses, the BetterVoting differential-test pipeline with frozen API exports, the PrefLib/Burlington/Alaska real-ballot conversions, and the paradox-tagged YAML case registry. A paper can ship the relevant slice of the library as its machine-checkable artifact, or use other tools.

## Status

Public working notes. Topics are proposals, and nothing here has been peer reviewed. Several pages were drafted with AI assistants, so check every claim and citation before relying on it. Verdicts reflect the literature as of 2026-07-24 for topics 1–5 (others are actively working near topic 1, see its cautions section), 2026-07-26 for topic 6 (five-agent protocol passed), and 2026-08-20 for topic 7 (**preliminary check only** — one manual pass, protocol not run).
