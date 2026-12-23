# Bloc STAR Picks from N + 1 Names: a Structure Theorem and Monotonicity

**Status** · Short-note proposal, December 22, 2026. Both statements are proved. The literature check is one short search, so novelty is unconfirmed.

**Possible venues** · Social Choice and Welfare, in the open collection [Participatory Budgeting and Multi-Winner Elections](https://link.springer.com/collections/agiaahecgf). Alternatives: Mathematical Social Sciences, or a teaching journal such as Mathematics Magazine.

**Readable proof** · [Monotonicity, in the STAR Voting Library](https://github.com/masiarek/star-voting-library/blob/master/02_STAR_Bloc/03_Criteria/monotonicity/README.md)

## Results in hand

Assume no count needs a tiebreak and there are more candidates than seats.

1. **Shortlist.** With N seats, the winners are the N + 1 highest star totals minus one. The loser of each runoff has more stars than everyone who missed it, so they go straight into the next runoff. Each seat brings in one new name.
2. **One swap.** The council differs from “the N highest totals” by at most one member.
3. **Condorcet losers.** A candidate who loses to every rival never wins a seat.
4. **Monotonicity.** Giving a seated candidate more stars never costs them the seat, for any N.

**Computer check.** No counterexample to the shortlist in 17,107 random elections, or to monotonicity in 150,000 random raises with one to seven seats.

## Questions that would turn a page into a paper

1. Does the shortlist hold for **any** scoring rule followed by a majority runoff, repeated seat by seat? The proof never uses the 0 to 5 scale, so state it for that whole family and treat Bloc STAR as the example people use.
2. **Characterize the family.** Which axioms, together with “at most one swap from top-N,” pick out this rule?
3. How often does the one swap happen? A first run gave 5% to 13% for voters on a line and 22% to 35% for uniform scores, with 1,001 voters and tied elections left out.
4. What does it mean for **strategy**? Only the N + 1 shortlist matters, so a faction’s best slate may be easy to compute.
5. Which properties fail? The library already has worked failures of participation and committee-level independence.
6. With ties, does a fixed lot order preserve all four results?

## Cautions

- The proof is short. A referee may call it immediate, so the general family and the consequences have to carry the paper.
- Check work on sequential committee rules and on multi-stage multi-winner voting before claiming novelty, starting with [arXiv 2402.02673](https://arxiv.org/abs/2402.02673).
- Bloc STAR is majoritarian. State early that none of this makes it proportional. [Topic 2](02_starpr_justified_representation.md) treats it as the boundary case, and these results could go there instead.
