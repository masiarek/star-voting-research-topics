export const meta = {
  name: 'star-research-topics',
  description: 'Propose 5 publishable research topics on STAR / Bloc STAR / STAR-PR',
  phases: [
    { title: 'Scout', detail: 'inventory research-grade repo assets' },
    { title: 'Ideate', detail: '5 lens agents propose topics' },
    { title: 'Synthesize', detail: 'judge merges to top 5' },
    { title: 'Verify', detail: 'novelty check per topic' },
  ],
}

const REPO = '/Volumes/T7/Voting/Larry Hastings/YAML'

const ASSETS_SCHEMA = {
  type: 'object', required: ['assets'],
  properties: {
    assets: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string' },
  },
}

const TOPICS_SCHEMA = {
  type: 'object', required: ['topics'],
  properties: {
    topics: {
      type: 'array', minItems: 2, maxItems: 4,
      items: {
        type: 'object',
        required: ['title', 'question', 'method', 'gap', 'repo_leverage'],
        properties: {
          title: { type: 'string', description: 'Working paper title' },
          question: { type: 'string', description: 'The precise research question' },
          method: { type: 'string', description: 'Methodology sketch: proofs / simulations / real-ballot re-tabulation / user study etc.' },
          gap: { type: 'string', description: 'Why this is an open gap in the literature; name the closest existing papers' },
          repo_leverage: { type: 'string', description: 'Which concrete repo assets (engines, datasets, case registries) support it' },
          venues: { type: 'string', description: 'Plausible target venues/journals' },
        },
      },
    },
  },
}

const FINAL_SCHEMA = {
  type: 'object', required: ['topics'],
  properties: {
    topics: {
      type: 'array', minItems: 5, maxItems: 5,
      items: {
        type: 'object',
        required: ['title', 'question', 'method', 'gap', 'repo_leverage', 'venues', 'why_chosen'],
        properties: {
          title: { type: 'string' },
          question: { type: 'string' },
          method: { type: 'string' },
          gap: { type: 'string' },
          repo_leverage: { type: 'string' },
          venues: { type: 'string' },
          why_chosen: { type: 'string' },
        },
      },
    },
  },
}

const VERDICT_SCHEMA = {
  type: 'object', required: ['already_published', 'closest_prior_work', 'differentiation'],
  properties: {
    already_published: { type: 'boolean', description: 'true only if a published paper already answers essentially this exact question' },
    closest_prior_work: { type: 'string', description: 'The nearest existing paper(s) found, with authors/year/venue or arXiv id; or "none found"' },
    differentiation: { type: 'string', description: 'How the proposed paper differs from / extends the closest prior work' },
  },
}

const CONTEXT = `Background you must treat as given:
- STAR Voting = Score Then Automatic Runoff: voters score candidates 0-5; the two highest-scoring candidates enter an automatic runoff decided by pairwise preference counts (voters scoring both equally are "Equal Support" / no-preference).
- Bloc STAR = STAR with num_winners > 1, electing the top-N via repeated bloc logic (majoritarian multi-winner, like at-large seats).
- STAR-PR (a.k.a. Allocated Score) = the proportional multi-winner variant of STAR using quota-based ballot reweighting/allocation.
- Known adjacent recent literature the repo already engages with: Brandt-Saile-Stricker (tie-breaking rules cannot be strategyproof), Brandt-Matthäus-Saile 2022 (minimal instances of voting paradoxes), Brandt-Dong-Peters arXiv:2411.19857 (3-candidate maximin), Clelland arXiv:2303.00108 (Alaska 2022 special election re-analyzed under STAR/Approval; STAR robustly elects Begich, Approval indeterminate), the FairVote white paper claim-checks, and VSE (Voter Satisfaction Efficiency) simulation work by Jameson Quinn.
- The academic literature on STAR specifically is THIN — mostly advocacy-adjacent or blog/wiki-level; that thinness is the opportunity. Bloc STAR and STAR-PR/Allocated Score have essentially zero peer-reviewed treatment.`

phase('Scout')
const scout = await agent(
  `You are in a research/education git repo at "${REPO}" (STAR Voting library: a fork of Larry Hastings' starvote engine + vendored RCV-IRV engine + pref_voting and abcvoting cross-checks + ~hundreds of YAML test elections, many backed by live BetterVoting.com elections with frozen JSON exports).

Your job: inventory the RESEARCH-GRADE assets in this repo — things that could underpin an academic paper (reproducible engines, cross-engine differential-test registries, real-ballot datasets/conversions, divergence indexes, tie-break analyses, simulation tools, criterion-failure case collections).

Skim (do not exhaustively read): the root readme.md, 00_start_here/ (especially topics/, YAML_test_case_index/, RCV_Ranked_Robin/rr_tiebreak_lh_vs_bv.md, tabulation_engines/), method_comparisons/ (subfolder names + READMEs), 06_Other/simulations/, STARVote_LH_tabulation_engine/tools_adam/ (scripts + pref_voting_tabulation_engine). Note anything involving PrefLib / Burlington 2009 / Alaska 2022 real ballots.

Return 12-20 one-line asset descriptions, each concrete enough that a paper-idea generator can cite it (name the path). Your final output is consumed by other agents, not a human — be dense and factual.`,
  { schema: ASSETS_SCHEMA, label: 'scout:repo-assets', phase: 'Scout' }
)
const assetLines = ((scout && scout.assets) || []).map(a => '- ' + a).join('\n')
log(`Scout found ${((scout && scout.assets) || []).length} research-grade assets`)

const LENSES = [
  {
    key: 'axiomatic',
    brief: `LENS: Axiomatic social choice theory. Think: which criteria does STAR satisfy/fail and with what frequency or minimal instances (monotonicity, participation, Condorcet efficiency, IIA/cycle behavior, favorite betrayal, later-no-harm trade-off); strategyproofness of STAR's tie-breaking protocol in light of Brandt-Saile-Stricker; characterization results ("STAR is the unique rule satisfying ..." or an impossibility delimiting it); minimal-paradox-instance analysis à la Brandt-Matthäus-Saile applied to STAR. Formal proofs plus computer-aided search (SAT/ILP) are in scope.`,
  },
  {
    key: 'empirical',
    brief: `LENS: Empirical analysis of real ballot data. Think: re-tabulating real ranked elections (Alaska 2022 special, Burlington 2009, PrefLib datasets, Scottish STV locals) under STAR via principled rank-to-score conversion; sensitivity of results to the conversion rule (the Clelland robust-vs-indeterminate methodology extended); frequency of scoring-round vs runoff-round reversals in realistic data; Equal Support / no-preference prevalence and its effect on runoff legitimacy framing.`,
  },
  {
    key: 'simulation',
    brief: `LENS: Simulation and strategic behavior. Think: VSE-style utility simulations isolating WHICH component earns STAR its performance (the score round or the runoff) via ablation; strategic manipulation rates under coordinated vs uncoordinated strategy for STAR vs Approval vs IRV vs Condorcet rules; equilibrium analysis of min-max exaggeration in STAR (does the runoff actually deter bullet voting, and by how much); spatial-model center-squeeze frequency with empirically calibrated voter distributions.`,
  },
  {
    key: 'multiwinner',
    brief: `LENS: Multi-winner theory — Bloc STAR and STAR-PR/Allocated Score. This is the least-published area, so be ambitious. Think: which proportionality axioms (JR/PJR/EJR and their score-ballot generalizations from the committee-selection literature, e.g. Peters-Skowron, Lackner-Skowron "Multi-Winner Voting with Approval Preferences") STAR-PR/Allocated Score satisfies or fails; committee monotonicity and candidate-dropout consistency of Bloc STAR; head-to-head with abcvoting rules (PAV, seq-Phragmén, Method of Equal Shares) on score ballots collapsed to approvals; price-of-proportionality between Bloc STAR and STAR-PR on the same ballots.`,
  },
  {
    key: 'verification',
    brief: `LENS: Implementation correctness, specification, and election verification. Think: differential testing of independent voting-rule implementations (this repo cross-checks Larry Hastings' starvote vs BetterVoting's TypeScript tabulators vs pref_voting vs abcvoting and has a real divergence registry — e.g. LH breaks Copeland ties margin-then-lot while BetterVoting uses head-to-head-then-random); formal specification gaps in the published STAR/STAR-PR procedures (tie-break underdetermination); risk-limiting audit (RLA) design for STAR and STAR-PR elections (RLAs exist for plurality and IRV — Stark, Blom et al. — but score-then-runoff and allocated-score audits are open); summability/precinct-subtotal properties as an auditability lens.`,
  },
]

phase('Ideate')
const ideate = (lens) => `You generate candidate RESEARCH PAPER topics about STAR Voting, Bloc STAR, and/or STAR-PR (Allocated Score) suitable for peer-reviewed scientific literature (social choice / economics / political science / CS-EC / election-integrity venues).

${CONTEXT}

${lens.brief}

Research-grade assets available in the supporting repo (a reproducible STAR voting library at "${REPO}"):
${assetLines}

Propose 2-4 paper topics THROUGH YOUR LENS ONLY. Requirements per topic:
- A sharp, falsifiable/provable research question — not a survey, not advocacy.
- A concrete methodology a competent author could execute.
- An honest statement of the gap: name the closest existing published or arXiv work and why it does not already answer this. If you can, briefly verify with a web search (load WebSearch via ToolSearch: query "select:WebSearch"; if web tools are unavailable, rely on your knowledge and say so in the gap field).
- Say which repo assets would concretely support the paper (reproducibility artifact, dataset, counterexample generator, cross-check engine).
- Suggest 1-3 target venues (e.g. Social Choice and Welfare, Public Choice, Electoral Studies, EC/AAAI/IJCAI, E-Vote-ID, USENIX JETS-style election tech venues, Mathematical Social Sciences).

Favor topics where the thin STAR literature leaves a genuinely open, publishable question. Avoid topics that are really about IRV or Approval with STAR as a footnote. Your final output is structured data consumed by a judge agent, not a human.`

const proposalSets = await parallel(LENSES.map(l => () =>
  agent(ideate(l), { schema: TOPICS_SCHEMA, label: 'ideate:' + l.key, phase: 'Ideate' })
))
const proposals = proposalSets.filter(Boolean).flatMap(s => s.topics || [])
log(`${proposals.length} candidate topics proposed across ${proposalSets.filter(Boolean).length} lenses`)

phase('Synthesize')
const final = await agent(
  `You are the judge/synthesizer. Below are ${proposals.length} candidate research-paper topics about STAR Voting, Bloc STAR, and STAR-PR, proposed by five agents with different disciplinary lenses (axiomatic theory, real-ballot empirics, simulation/strategy, multi-winner proportionality, implementation/verification).

${CONTEXT}

CANDIDATES (JSON):
${JSON.stringify(proposals, null, 2)}

Select and refine the FIVE strongest into a final slate. Rules:
- Dedupe/merge overlapping candidates (keep the sharpest framing; you may combine two into one stronger topic).
- Balance the slate: it should span at least three different lenses, and AT LEAST ONE topic must be centrally about Bloc STAR or STAR-PR (the user named them explicitly).
- Rank by publishability: sharpness of the question, realism of the methodology, size of the genuine literature gap, and how much the reproducible repo assets de-risk execution.
- Prefer topics a small team (or a strong solo author with this repo) could actually execute over grand programs.
- Rewrite each selected topic's fields crisply in your own words; add a one-sentence why_chosen. Titles should read like real paper titles.
Your output is structured data for a final report, not prose for a human.`,
  { schema: FINAL_SCHEMA, label: 'synthesize:top5', phase: 'Synthesize', effort: 'high' }
)

phase('Verify')
const verifyPrompt = (t) => `Adversarial novelty check for a proposed research paper topic. Search the literature (load web tools via ToolSearch: query "select:WebSearch,WebFetch"; search arXiv, Google Scholar, Semantic Scholar) for prior published or preprint work that already covers it. Be skeptical in BOTH directions: do not rubber-stamp novelty, but also do not count blog posts, electowiki pages, or advocacy sites as prior scientific literature.

PROPOSED TOPIC:
Title: ${t.title}
Question: ${t.question}
Method: ${t.method}
Claimed gap: ${t.gap}

Report: whether essentially this exact question is already answered in a published paper/preprint (already_published), the closest prior work you actually found (authors/year/venue or arXiv id — or "none found"), and how the proposal differs from or extends that closest work. If web search is unavailable, answer from your knowledge and say so in closest_prior_work.`

const verdicts = await parallel((final.topics || []).map((t, i) => () =>
  agent(verifyPrompt(t), { schema: VERDICT_SCHEMA, label: 'verify:' + (i + 1) + '-' + (t.title || '').slice(0, 30), phase: 'Verify' })
))

const slate = (final.topics || []).map((t, i) => ({ ...t, novelty: verdicts[i] || null }))
const flagged = slate.filter(t => t.novelty && t.novelty.already_published).length
log(`Novelty check: ${flagged} of ${slate.length} topics flagged as possibly already published`)
return { slate, scout_assets: (scout && scout.assets) || [] }