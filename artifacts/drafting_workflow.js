export const meta = {
  name: 'draft-topic-pages',
  description: 'Draft 5 research-topic prospectus pages for the private repo',
  phases: [
    { title: 'Draft', detail: 'one prospectus page per topic' },
  ],
}

const LIB = '/Volumes/T7/Voting/Larry Hastings/YAML'
const GH = 'https://github.com/masiarek/star-voting-library/blob/master'

const PAGE_SCHEMA = {
  type: 'object', required: ['markdown'],
  properties: {
    markdown: { type: 'string', description: 'The complete final markdown content of the page, starting with the H1' },
  },
}

const RESULT_JSON = '/private/tmp/claude-501/-Volumes-T7-Voting-Larry-Hastings-YAML/af119d6b-f612-4416-8f37-0b31aab58a46/scratchpad/workflow_result.json'
const topics = [0, 1, 2, 3, 4]

phase('Draft')
const draftPrompt = (t, i) => `You are drafting one page of a small private GitHub repo that presents five vetted research-paper topics on STAR Voting, Bloc STAR, and STAR-PR. Your page is topic ${i + 1} of 5. The audience is Adam Masiarek (repo owner, STAR Voting NC) and potential academic collaborators deciding whether to pursue the paper.

FULL TOPIC DATA: first, Read the JSON file "${RESULT_JSON}" — your topic is the object at .slate[${i}] (fields: title, question, method, gap, repo_leverage, venues, why_chosen, and novelty = the adversarial novelty-check verdict with already_published / closest_prior_work / differentiation). It came from a 12-agent ideation + adversarial novelty-check workflow run 2026-07-24. Use ONLY .slate[${i}] — the other four topics are your siblings' pages, not yours.

Write the COMPLETE markdown for this topic's prospectus page. Structure:
1. H1: the paper title.
2. A one-line metadata block right under the H1 (bold labels, one line each): Status (e.g. "Proposed 2026-07-24 — novelty-checked, no prior published or preprint work found"), Target venues, Supporting library.
3. "## Abstract" — a 4-7 sentence prospectus-style abstract you write fresh from the data (question + method + why it matters + what artifact ships).
4. "## Research question" — the precise question(s), broken into numbered sub-questions where the data has them.
5. "## Methodology" — expand the method sketch into a short ordered plan (4-8 steps).
6. "## Literature gap and closest prior work" — synthesize the gap + the novelty verdict's closest_prior_work into a proper related-work mini-section; cite works as Author (Year), venue/arXiv id. Include the verdict's differentiation points.
7. "## Cautions and framing corrections" — ONLY what the adversarial verdict actually flagged (scooping risks, wording fixes, cells that are corollaries, etc.). If the verdict flagged nothing, say so in one line.
8. "## Supporting assets in star-voting-library" — a bullet list linking each supporting asset to its real file on GitHub. CRITICAL: the repo_leverage text names tools/datasets loosely; you MUST verify each one exists by searching the local library checkout at "${LIB}" (Glob/Grep/ls), find its true repo-relative path, and link it as [\`<basename>\`](${GH}/<repo-relative-path with spaces URL-escaped if any>). If you cannot find a named asset, list it WITHOUT a link and mark it "(path not located — verify)". Never fabricate a link. Also verify any claimed numbers you can cheaply check (e.g. count of frozen _bv_export.json files) and silently correct the bullet text if off.
9. "## Execution sketch" — 3-5 bullets: rough effort/skill profile (solo-feasible? SAT tooling? CVR wrangling?), first milestone, and what the library de-risks.

Style rules (house style, strict):
- GitHub-flavored markdown. Do NOT hard-wrap paragraphs — each paragraph is ONE line.
- No YAML frontmatter, no horizontal rules, no emoji.
- Cite precisely; keep the tone neutral-academic, not advocacy.
- Do not invent facts beyond the topic data; you may reorganize and tighten wording.

Return the finished page via the structured output field "markdown" only.`

const pages = await parallel(topics.map((t, i) => () =>
  agent(draftPrompt(t, i), { label: 'draft:' + (i + 1), phase: 'Draft', schema: PAGE_SCHEMA })
))
return { pages: pages.map(p => (p && p.markdown) || null) }