# star-voting-research-topics — publishable research topics on STAR, Bloc STAR, and STAR-PR

Vetted research-paper topics for peer-reviewed scientific literature (social choice, computational social choice, election technology), each grounded in the reproducible [star-voting-library](https://github.com/masiarek/star-voting-library) as its supporting artifact.

**Topics 1–5** were produced together on 2026-07-24; each passed an adversarial novelty check against the published and preprint literature — no prior work answers any of the five as of that date. **Topic 6** was added on 2026-07-25 from a different route (it fell out of writing the library's distortion teaching page) and initially carried only a preliminary check; on **2026-07-26 it passed the same five-agent adversarial protocol** (five independent refuters + deep verification of the one wording-level challenge, which was rejected on a full read). The check's outputs — three new near-miss citations and a sharpened claim wording — are folded into its Literature gap and Cautions sections.

## The slate

| # | Topic | Lens | Target venues | Novelty |
|---|-------|------|---------------|---------|
| 1 | [Would STAR Voting Have Changed the Outcome? Identified-set re-tabulation of 180+ U.S. RCV elections](topics/01_would_star_have_changed_the_outcome.md) | Empirical (real ballots) | Social Choice and Welfare; Electoral Studies; Public Choice | Open — closest: Clelland (2023), one election only |
| 2 | [Does Allocated Score Deliver Justified Representation? An axiom map for STAR-PR, SSS, RRV, with Bloc STAR as the majoritarian boundary](topics/02_starpr_justified_representation.md) | Axiomatic (multi-winner) | Social Choice and Welfare; ACM EC / AAAI-IJCAI; Mathematical Social Sciences | Open — zero peer-reviewed treatment of any of these rules |
| 3 | [Minimal Instances of Voting Paradoxes for STAR Voting: computer-aided bounds for a cardinal runoff rule](topics/03_minimal_paradox_instances.md) | Axiomatic (SAT/ILP) | Mathematical Social Sciences; Social Choice and Welfare; IJCAI / AAMAS | Open — the Brandt minimal-instance program has never touched a cardinal rule |
| 4 | [Coalition Manipulability of STAR Voting: inserting score-then-runoff rules into the Green-Armytage–Tideman–Cosman ranking](topics/04_coalition_manipulability_gtc.md) | Simulation / strategy | Social Choice and Welfare; Mathematical Social Sciences; Public Choice | Open — verified against all 58 papers citing GTC 2016 |
| 5 | [From One Line in SHANGRLA to a Practical Audit: risk-limiting audits for STAR](topics/05_risk_limiting_audits_for_star.md) | Election verification | E-Vote-ID; FC Voting workshop; election-tech venues | Open — Stark (2020) names STAR auditable but derives nothing |
| 6 | [What Is the Metric Distortion of STAR Voting? Worst-case welfare bounds for a deployed score-then-runoff rule](topics/06_metric_distortion_of_star.md) | Theory (worst-case welfare) | AAAI / IJCAI / AAMAS; AIJ; Social Choice and Welfare | Open — **passed the five-agent adversarial protocol 2026-07-26**; closest: Abramowitz-Anshelevich-Zhu (2019) preference strengths, Ebadian et al. (2023) approval-with-runoff (read in full, reproduced as a runnable library companion; its Ω(m) unit-sum lower bound imports to STAR outright), threshold approvals 1+√2 (AAAI 2024), preference intensities (arXiv:2601.02095), and the Mandal et al. communication-distortion line (wording-level challenge, rejected on verification) |

Every topic page is a mini-prospectus: abstract, research question, methodology, related-work section with the closest prior work found, cautions and framing corrections, verified links to the supporting library assets, and an execution sketch.

## How this slate was produced

A 12-agent workflow (2026-07-24, ~933k tokens, 209 tool calls) over the star-voting-library checkout:

1. **Scout** — inventoried the library's research-grade assets (engines, cross-check harnesses, real-ballot conversions, frozen BetterVoting exports, paradox registries). Result: [artifacts/scout_assets.md](artifacts/scout_assets.md).
2. **Five ideation agents** — one per disciplinary lens (axiomatic theory, real-ballot empirics, simulation/strategy, multi-winner proportionality, implementation/verification), each proposing 2–4 topics with an honest statement of the literature gap.
3. **Judge** — deduplicated and merged 15+ candidates into the five strongest, balancing lenses and requiring at least one topic centrally about Bloc STAR / STAR-PR.
4. **Five adversarial novelty checkers** — one per selected topic, each searching arXiv / Google Scholar / Semantic Scholar for prior work with instructions to refute novelty, not confirm it. All five topics survived; their framing corrections are preserved on each topic page.

**Topic 6 did not come from that workflow.** It surfaced while writing the library's [distortion](https://github.com/masiarek/star-voting-library/blob/master/00_start_here/topics/distortion.md) teaching page on 2026-07-25: mapping every method in the library onto the metric-distortion scoreboard turned up bounds for Copeland, Ranked Pairs, STV, Plurality, Borda and approval — and nothing at all for STAR, because STAR is neither ordinal (so the >= 3 lower bound does not bind it) nor idealized-cardinal (so distortion 1 is not free). The library page says so in print; topic 6 is that gap written up as a prospectus. It began with only a targeted literature search; on 2026-07-26 it passed the **five-agent adversarial protocol** as well (its status line records the run and the residual caveats).

The raw structured output of the whole run (slate + verdicts + scout inventory) is in [artifacts/workflow_result.json](artifacts/workflow_result.json); the exact orchestration scripts are [artifacts/ideation_workflow.js](artifacts/ideation_workflow.js) and [artifacts/drafting_workflow.js](artifacts/drafting_workflow.js).

## Relationship to star-voting-library

[star-voting-library](https://github.com/masiarek/star-voting-library) (public site: [masiarek.github.io/star-voting-library](https://masiarek.github.io/star-voting-library/)) is the reproducibility engine behind all five topics: the Larry Hastings STAR engine fork, the pref_voting and abcvoting cross-check harnesses, the BetterVoting differential-test pipeline with frozen API exports, the PrefLib/Burlington/Alaska real-ballot conversions, and the paradox-tagged YAML case registry. Each paper would ship the relevant slice of the library as its machine-checkable artifact.

## Status

Private working repo — topic selection and prioritization happen here; nothing in this repo is published advice or a commitment. Verdicts reflect the literature as of 2026-07-24 for topics 1–5 (topic 1 in particular has active scooping risk — see its cautions section) and 2026-07-25 for topic 6, whose novelty check is preliminary.
