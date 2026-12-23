# Review of the STAR-IRV-Study pilot

Written December 22, 2026. [The pilot](https://github.com/masiarek/star-irv-study) is a separate Rust simulation with an [interactive report](https://masiarek.github.io/star-irv-study/Explore.html), covering 2 to 20 candidates, 17 or 101 voters and four voter models. This review was written with an AI assistant and is not peer review.

## Verdict

**Accurate for the model it describes and good for exploring. Not yet evidence for a paper.**

## What was checked

- All 31 original file checksums match, and the page matches its data files. The two-candidate control calculation passes. A full regeneration on the same computer reproduced every table and the page. A second machine has not repeated it.
- 32 settings were recounted with separately written code and fresh random draws, 1,500 elections each. Most were within about 2 points.
- The largest gap was 4.3 points: overlapping groups, 101 voters, 20 candidates, 81.3% in the pilot. A second recount with 6,000 elections gave 78.5% ± 1.0. The pilot’s own margin is about ± 2.4, so this is at the edge of chance.

## What to change, most important first

1. **Let voters use the whole star scale.** The pilot rounds preferences on one fixed scale. With six candidates, no ballot in the two group models uses both 0 and 5. The share is 3% for voters on a line and 20% for independent preferences. Stretching each ballot from 0 to 5 changes the three-candidate disagreement rates (101 voters):

   | Voter model | Fixed scale | Stretched to 0–5 |
   | --- | ---: | ---: |
   | Tighter groups | 16.3% | 11.3% |
   | Overlapping groups | 14.3% | 10.2% |
   | Independent | 23.3% | 15.7% |
   | On a line | 21.8% | 22.3% |

   From six candidates up the change is at most 3.4 points, so the overall trend holds. Run both versions from the start.
2. **Add a count that accepts equal ranks,** such as Approval-IRV. Otherwise every instant-runoff result depends on an order the voter never gave.
3. **Present the opening result as a proposition.** In the independent model, average agreement has to stay the same after shuffling. That is mathematics, not a discovery. The interesting part is how many individual winners change.
4. **Report how often instant runoff needs a tiebreak.** With 20 candidates and 101 voters in tighter groups, all 1,000 counts met a tie for last place at a positive total.
5. **Run more elections.** 1,000 per setting gives a margin of up to about 3 points.
6. **Fix a small mismatch.** For 3 to 6 candidates the page says 23.4% and the plan says 23.5%.

## What to keep

- The same voters are used for every field size, so changes are measured within an election.
- Ties on a ballot and ties in the count are kept apart.
- Clear charts, winner maps and honest “exploratory” labels.

## Follow-up, December 23, 2026

The study now lives in the STAR Voting Library as [When do STAR and RCV-IRV agree?](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/index.html). Points 1, 2 and 5 are covered by the [robustness checks](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html), point 3 by [What can be proved](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html), point 4 by the study guide, and point 6 is fixed. The new runs use 10,000 elections per setting at 101 voters. At the setting with the largest gap they give 77.4%, against 81.3% in the pilot, which is consistent with a chance high in the pilot.
