# How to publish on STAR Voting without an institution

Suggestions for a first paper by an unaffiliated author, written December 22, 2026. The example is [topic 8, STAR against instant runoff](topics/08_star_irv_disagreement.md), with *Social Choice and Welfare* as the target journal. Most of it carries over to the other topics.

## Do you need a mentor?

**No rule we found asks for one.** The [submission guidelines](https://link.springer.com/journal/355/submission-guidelines) provide for unaffiliated authors, using city and country in place of an institution. The editorial board lists an independent researcher.

The real hurdle is a quick rejection. The [journal](https://link.springer.com/journal/355) reports a median of 16 days to a first decision, which suggests that many papers are declined without review. A paper has to show in its first page what question it answers and why the answer was not already known.

**What helps most is one critical expert reader before you submit.** A co-author is a bonus, not a requirement.

1. Write one page: the question, one table, one surprise, and what you are unsure about.
2. Send it to one person at a time. Start with authors of the closest papers, listed on each topic page.
3. Ask one narrow question, such as “Is this comparison already in the literature?” That is easier to answer than “Will you mentor me?”
4. Pick someone who might disagree with you. Fix what they find, then ask the next person.
5. Listen in at the [COMSOC seminar](https://www.comsocseminar.org/) to learn what this community asks about.

## Which paper first?

| Paper | Why choose it | Main risk |
| --- | --- | --- |
| [Topic 9, Bloc STAR picks from N + 1 names](topics/09_bloc_star_shortlist.md) | The smallest and most certain result. It is proved, it is only about STAR, and an open collection on multi-winner elections fits it. | A referee may call the proof immediate. The general family of rules has to carry the paper. |
| [Topic 8, STAR against instant runoff](topics/08_star_irv_disagreement.md) | The broader question, with pilot data and working code. | Simulations alone may not be enough for a journal that emphasizes theory. |
| [Topic 1, would STAR have changed real outcomes?](topics/01_would_star_have_changed_the_outcome.md) | Real ballots, so nobody can ask why the voters are random. | Ranked ballots do not contain stars. The answer is a range, not a number. |

**Suggestion.** Write topic 9 first as a short note. It teaches the whole process on something small. Then use real ballots from topic 1 to answer the hardest objection to topic 8.

## An angle for topic 8

“More candidates, more disagreement” is what a referee will expect. The stronger claim is that a measured disagreement rate mixes three things:

1. **A real difference** on the same preferences. It grows with the number of candidates.
2. **An order the analyst invented** for candidates with equal stars. With 101 voters, random scores and three candidates, the rate is 22.5% with an invented order and 8.9% when instant runoff accepts equal ranks as approvals. More than half came from the invented order.
3. **Selection** from throwing out tied elections. With 5 voters and six candidates, the rate is 0.4% among the elections that survive and 24.6% among all of them.

**What the later checks changed.** With voters who share a map and seven candidates, a 0–100 scale leaves few equal scores, and the methods still disagree about as often. There the first part dominates. Approval-IRV comes close to STAR only on a coarse ballot, because it can count equal scores. It is a rule from research, not one used in public elections as far as we know. See [the robustness checks](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html).

Parts 2 and 3 can hide or inflate part 1. The paper then says how to measure disagreement properly, which is useful to people who do not care about STAR. The numbers are in [What if every tie is settled?](https://masiarek.github.io/election-search/candidate-count.html#what-if-every-tie-is-settled)

## Questions a referee will ask

| Question | How to be ready |
| --- | --- |
| Why random voters? | Lead with voters on a map or models fitted to real data. Keep uniform random scores as a stress test. |
| Why are your rates so much higher than in real elections? | [Calia and co-authors](https://sites.temple.edu/sivek/files/2023/10/DocRanPrefElections.pdf) found instant runoff matched the Condorcet winner in 98.4% of real single-seat political elections. Explain the gap before the referee finds it. |
| How do you settle ties? | Report both denominators and at least two tie rules. Settling by lot is an assumption too. |
| How do voters turn feelings into stars? | [Tested](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html#let-voters-use-the-whole-scale). With three candidates stretching ballots from 0 to 5 lowers disagreement by 4 to 6 points in three of four models. With seven it changes little. |
| What is new after Delemazure and Peters? | They [generalize instant runoff to equal ranks](https://arxiv.org/abs/2404.11407). The new part would be the comparison with a score rule and the split into three parts. |
| What can you prove? | State the propositions first and let the simulations show their size. [Three short proofs](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html) exist. None is strong enough to be the main result yet. |
| So which method is better? | Disagreement does not answer that. Say so early. |

## Staying focused on STAR

- One paper, one question, with STAR as the subject. If a section would still make sense with STAR deleted, move it out.
- Leave Approval, Ranked Robin, Schulze and strategy for other papers.
- Put every new idea in this repository as a topic, then go back to the paper.
- Topic 9 is the tightest choice, because it is only about Bloc STAR.

## Before submitting

- Abstract of 150 to 250 words. LaTeX is preferred and Word is accepted.
- A data availability statement and a competing-interest statement. Declare volunteer or advocacy work for STAR.
- Document any use of a language model beyond copy editing. A language model cannot be an author.
- Two open collections may fit: [Social Choice Engineering](https://link.springer.com/collections/gddhheaiji) and [Participatory Budgeting and Multi-Winner Elections](https://link.springer.com/collections/agiaahecgf).
- Posting early is fine with the publisher. [Springer’s policies](https://link.springer.com/brands/springer/journal-policies) say a preprint is not prior publication. Mention it when you submit.
- arXiv may ask a first-time author for an [endorsement](https://blog.arxiv.org/2026/01/21/attention-authors-updated-endorsement-policy/) from an established author in the field. Ask someone who has read the paper.
- Not confirmed: whether review is single or double blind, and whether there is a length limit. Check both.

## Tools

[pref_voting](https://pref-voting.readthedocs.io/en/stable/profiles.html) is a good second implementation. Use `GradeProfile` with grades 0 to 5 for STAR. Its `to_ranking_profile()` keeps equal scores equal, which `approval_irv` and `split_irv` accept. `Profile` holds strict rankings only.

```python
from pref_voting.grade_profiles import GradeProfile
from pref_voting.grade_methods import star
from pref_voting.iterative_methods import approval_irv

ballots = [{0:5,1:3,2:0}]*4 + [{0:0,1:3,2:5}]*3 + [{0:3,1:5,2:0}, {0:0,1:5,2:3}]
p = GradeProfile(ballots, [0,1,2,3,4,5], cmap={0:"Avi",1:"Brook",2:"Cole"})
star(p)                              # [1]  Brook
approval_irv(p.to_ranking_profile()) # [0]  Avi
```

**Watch for tied runoffs.** In version 1.18.1 `star` returns both finalists when the runoff ties. Apply STAR’s own tiebreak before comparing winners.
