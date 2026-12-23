# Reproducing the research examples

[Topic index](README.md) · [Winner disagreement](topics/08_star_irv_disagreement.md) · [Pilot review](reviews/star_irv_study_review.md) · [Bloc STAR shortlist](topics/09_bloc_star_shortlist.md)

## Check the published numbers

From this repository, run the following with Python 3.9 or later, `curl` and an internet connection. The [checker](tools/check_pilots.py) reads six public synthetic summary files from fixed GitHub revisions. It neither installs packages nor runs the simulations.

```sh
python3 tools/check_pilots.py
```

It checks the four denominator rows in topic 8, compares all 140 settings shared by the two Election Search runs, counts adjacent increases and checks selected paired results. It also counts changed finalists, winners and agreements from the Library’s tiebreak table. It checks the two main tables in topic 8 against their source counts. A mismatch stops the script. To regenerate the simulations, use the steps below in a fresh directory.

## Election Search

On December 23, 2026, local runs of the two Rust examples matched their respective saved JSON files after parsing. The [benchmark](https://github.com/masiarek/election-search/blob/60582fc463e0666bdf95e16c98676fa2aec22aec/examples/benchmarks.rs) has 196 model settings. The [settled-tie experiment](https://github.com/masiarek/election-search/blob/ca5aa61542980b53f729a3d09c0cac9564232627/examples/tie_rules.rs) has 140. Each uses 10,000 trials per setting. The second uses the same input profiles for the shared settings, so adding both sample sizes would double-count them.

```sh
git clone https://github.com/masiarek/election-search.git
cd election-search
git checkout --detach 60582fc463e0666bdf95e16c98676fa2aec22aec
cargo run --locked --release --example benchmarks > ../benchmarks.json
git checkout --detach ca5aa61542980b53f729a3d09c0cac9564232627
cargo run --locked --release --example tie_rules > ../tie_rules.json
python3 - <<'PY'
import json, pathlib, subprocess
for name, revision in [('benchmarks', '60582fc463e0666bdf95e16c98676fa2aec22aec'),
                       ('tie_rules', 'ca5aa61542980b53f729a3d09c0cac9564232627')]:
    saved = subprocess.check_output(['git', 'show', f'{revision}:reference/{name}.json'])
    if json.loads(saved) != json.loads(pathlib.Path(f'../{name}.json').read_text()):
        raise SystemExit(f'{name} differs')
    print(name, 'matches')
PY
cd ..
```

## Paired study

The [original study](https://github.com/masiarek/star-irv-study/tree/1402c771bc6454dbf3186ea948fb3b775a87dce7) uses simulated preferences across 2–20 candidates. Its 33 listed checksums passed. Its full check reproduced the saved comparisons, secondary results, candidate-entry counts and viewer. Use a Rust toolchain with the 2024 edition and Python 3.9+ with assertions enabled. On Linux, `sha256sum -c SHA256SUMS` also works.

```sh
git clone https://github.com/masiarek/star-irv-study.git
cd star-irv-study
git checkout --detach 1402c771bc6454dbf3186ea948fb3b775a87dce7
shasum -a 256 -c SHA256SUMS
python3 check_all.py
cd ..
```

The [Library version](https://github.com/masiarek/star-voting-library/tree/6909ceb52f6f5106b1488b48fa17d9a18efbedcf/06_Other/simulations/winner_agreement) contains the same ten study tables, checked locally after decompressing the map, plus a [tiebreak comparison](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html#when-the-star-tiebreak-changes-the-winner). The quick script recounts this extra table. The original study’s commands do not generate it. Follow the [Library reproduction instructions](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/methods.html) to regenerate that comparison.

## Robustness study

The [follow-up program and data](https://github.com/masiarek/star-voting-library/tree/1fced4d47cbef7f463fa3b774a6ead6beb884b68/06_Other/simulations/winner_agreement) use new random draws. The [published tables](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/robustness.html) examine different scoring scales, ranking rules and electorate sizes. The [theory notes](https://masiarek.github.io/star-voting-library/06_Other/simulations/winner_agreement/theory.html) state the assumptions for each proposition.

Three Rust tests passed, including the comparison with the STAR tabulator on 40,000 small elections. The Python recount matched four rules on 2,400 elections. The quick run reproduced all 88 rows for 17 voters. The full run regenerated all 412 rows and every row matched the saved table. From a fresh directory, use the commands below. The full run may take several minutes.

```sh
git clone https://github.com/masiarek/star-voting-library.git robustness-library
cd robustness-library
git checkout --detach 1fced4d47cbef7f463fa3b774a6ead6beb884b68
cd 06_Other/simulations/winner_agreement
cargo test --locked --release --bin robustness
python3 robustness.py --quick
python3 robustness.py
```

When comparing two shuffles, each election supplies 32 × 31 ordered pairs of distinct draws. For the majority comparison, divide only by the number of elections with different winners. The [seven-candidate table](topics/08_star_irv_disagreement.md#third-pilot-december-23-2026--robustness-checks) shows both quantities.

## Bloc STAR

The [search](https://github.com/masiarek/star-voting-library/blob/6909ceb52f6f5106b1488b48fa17d9a18efbedcf/STARVote_LH_tabulation_engine/tools_adam/find_bloc_criteria_profiles.py) reported no shortlist counterexample in 20,000 generated profiles at the settings below. The [five regression tests](https://github.com/masiarek/star-voting-library/blob/6909ceb52f6f5106b1488b48fa17d9a18efbedcf/STARVote_LH_tabulation_engine/tests/test_bloc_monotonicity.py) passed locally. The search skips ambiguous counts. The number attempted is an upper bound on how many yielded conclusive checks. See the [argument and its assumptions](topics/09_bloc_star_shortlist.md).

```sh
git clone https://github.com/masiarek/star-voting-library.git
cd star-voting-library
git checkout --detach 6909ceb52f6f5106b1488b48fa17d9a18efbedcf
cd STARVote_LH_tabulation_engine
python3 tools_adam/find_bloc_criteria_profiles.py shortlist -c 6 -v 9 -s 3 -n 20000 --seed 42
# In a Python environment with pytest installed
python3 -m pytest -q tests/test_bloc_monotonicity.py
```

## Limits

These local reruns used the authors’ programs. An independent check would implement the written rules separately and compare individual results, including ties. The [guide’s nine-voter example](HOW_TO_APPROACH.md#tools) was checked with `pref_voting` 1.18.1. It covers one profile. No rerun establishes a real-world frequency, a new theorem, a certified audit, a secure system or priority over earlier research.
