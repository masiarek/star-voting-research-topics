"""Recheck the published synthetic summaries used by topic 8. Requires Python 3 and curl."""

import csv
import io
import json
import subprocess
from collections import defaultdict
from pathlib import Path

BENCH = "election-search/60582fc463e0666bdf95e16c98676fa2aec22aec/reference"
TIES = "election-search/ca5aa61542980b53f729a3d09c0cac9564232627/reference"
STUDY = "star-irv-study/1402c771bc6454dbf3186ea948fb3b775a87dce7/data"
LIBRARY = ("star-voting-library/6909ceb52f6f5106b1488b48fa17d9a18efbedcf/"
           "06_Other/simulations/winner_agreement/data")
ROBUST = ("star-voting-library/1fced4d47cbef7f463fa3b774a6ead6beb884b68/"
          "06_Other/simulations/winner_agreement/data/robustness.csv")
TOPIC = Path(__file__).resolve().parents[1] / "topics/08_star_irv_disagreement.md"


def fetch(path):
    url = "https://raw.githubusercontent.com/masiarek/" + path
    return subprocess.check_output(
        ["curl", "-fsSL", "--max-time", "45", "--retry", "2", url], text=True
    )


def check(actual, expected, label):
    if actual != expected:
        raise ValueError(f"{label}: expected {expected}, got {actual}")


def cells(path):
    data = json.loads(fetch(path))
    check((data["seed"], data["trials"]), (42, 10000), path)
    by_size = {(r["voters"], r["candidates"]): r for r in data["cells"]}
    check((len(data["cells"]), len(by_size)), (56, 56), path)
    return by_size


def check_election_search():
    base = cells(BENCH + "/benchmarks.json")
    settled = cells(TIES + "/tie_rules.json")
    check(sum(len(c["models"]) for c in base.values()), 196, "benchmark grid")
    report = TOPIC.read_text(encoding="utf-8").splitlines()
    series = defaultdict(dict)
    check(set(settled) == set(base), True, "matching voter counts and field sizes")
    for (voters, k), cell in settled.items():
        expected = set(base[voters, k]["models"]) - {"left-to-right"}
        check(set(cell["models"]), expected, (voters, k))
        for model, row in cell["models"].items():
            key = (voters, k, model)
            original = base[voters, k]["models"][model]
            check(row["both_decided"], original["both"], key)
            check(row["decided_different"], original["different"], key)
            check(row["ranked"], original["different"] + row["left_out_different"], key)
            series[voters, model][k] = row["ranked"]

    steps = [(counts[k], counts[k + 1]) for counts in series.values()
             for k in sorted(counts)[:-1]]
    check((len(series), len(steps), sum(a < b for a, b in steps)), (21, 119, 119), "steps")
    for k, both, different in [(3, 8881, 593), (4, 6428, 805), (5, 3790, 755), (6, 1698, 442)]:
        row = base[17, k]["models"]["strict-stars"]
        check((row["both"], row["different"]), (both, different), (17, k))
        line = (f"| {k} | {both:,} | {different:,} | {different/both:.2%} | "
                f"{different/10000:.2%} | {10000-both:,} |")
        check(line in report, True, line)
        print(f"{k} candidates: {different}/{both} = {different/both:.2%}, "
              f"{different}/10000 = {different/10000:.2%} observed")
    check(base[17, 3]["sensitivity"],
          dict(both=8191, changed=2775, left_only=961, seeded_only=695), "completion")
    row = settled[5, 6]["models"]["strict-stars"]
    check((row["both_decided"], row["decided_different"], row["ranked"]),
          (2108, 8, 2458), "selection")
    for k, expected in [(3, (2249, 892, 952)), (10, (4823, 3035, 3339))]:
        row = settled[101, k]["models"]["seeded-stars"]
        check((row["ranked"], row["each"], row["shared"]), expected, (101, k))
    print("Election Search: 140 shared cells, 119 increases in the ranked comparison.")


def check_paired_study():
    original = fetch(STUDY + "/results.csv")
    check(original == fetch(LIBRARY + "/results.csv"), True, "same results.csv")
    rows = list(csv.DictReader(io.StringIO(original)))
    grid = {(r["model"], int(r["voters"]), int(r["k"])): r for r in rows}
    check((len(rows), len(grid), sum(int(r["n"]) for r in rows)),
          (152, 152, 152000), "paired grid")
    check({int(r["n"]) for r in rows}, {1000}, "trials per setting")
    for model, expected in [("groups", 533), ("overlap", 490), ("independent", 568)]:
        check(int(grid[model, 101, 7]["agree"]), expected, model)
    r = grid["independent", 101, 7]
    check((r["shuffle_agree"], r["shuffle_draws"], r["shuffle_flips"]),
          ("18603", "32000", "15772"), "within-score shuffles")
    r = grid["groups", 101, 20]
    check((r["positive_lot"], r["irv_lot_flip"]), ("1000", "95"), "elimination ties")

    ties = list(csv.DictReader(io.StringIO(fetch(LIBRARY + "/tiebreaks.csv"))))
    fields = {(r["model"], r["voters"], r["trial"], r["k"]) for r in ties}
    check(len(fields), len(ties), "one tiebreak row per field")
    pairs = sum({r["f1"], r["f2"]} != {r["alt_f1"], r["alt_f2"]} for r in ties)
    changes = [r for r in ties if r["star"] != r["alt_star"]]
    gains = sum(r["native"] == r["alt_star"] for r in changes)
    losses = sum(r["native"] == r["star"] for r in changes)
    check((len(ties), pairs, len(changes), gains, losses), (8719, 1871, 674, 138, 119),
          "STAR tiebreak comparison")
    print(f"Paired study: {pairs} changed pairs, {len(changes)} changed winners, "
          f"{gains} agreements gained and {losses} lost.")


def check_robustness():
    rows = list(csv.DictReader(io.StringIO(fetch(ROBUST))))
    data = {(r["model"], int(r["voters"]), int(r["k"]), int(r["top_mark"]),
             int(r["stretched"])): r for r in rows}
    check((len(rows), len(data)), (412, 412), "robustness grid")
    check(int(data["overlap", 101, 20, 5, 0]["star_vs_irv"]), 7740, "follow-up")
    report = TOPIC.read_text(encoding="utf-8").splitlines()
    names = {"groups": "Tighter groups", "overlap": "Overlapping groups",
             "line": "Voters on one line", "independent": "Independent utilities"}
    for model, name in names.items():
        coarse, fine = (data[model, 101, 7, top, 0] for top in (5, 100))
        rates, flips = [], []
        for row in (coarse, fine):
            n = int(row["elections"])
            check(n, 10000, name)
            rates.append(int(row["star_vs_irv"]) / n)
            # Each election contributes 32 × 31 ordered pairs of distinct shuffles.
            flips.append(1 - int(row["shuffle_pairs_same"]) / (n * 32 * 31))
        preferred = int(coarse["star_winner_preferred"])
        different = int(coarse["star_vs_irv"])
        line = (f"| {name} | {rates[0]:.2%} → {rates[1]:.2%} | "
                f"{flips[0]:.1%} → {flips[1]:.1%} | "
                f"{preferred:,} / {different:,} ({preferred/different:.1%}) |")
        check(line in report, True, line)
    print("Robustness study: all four model rows in the seven-candidate table match.")


if __name__ == "__main__":
    check_election_search()
    check_paired_study()
    check_robustness()
