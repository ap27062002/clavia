"""Test review_rounds.py: the one rule for a review's rounds (cap, hand-off in the last round, start again).

Run:  python3 scripts/test_review_rounds.py
Exit code 1 if any test fails.
"""
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
import review_rounds as rr  # noqa: E402

fails = []
HOW = "hand it to the person under 'Open findings'"
ROW = {"finding": "f1", "what": "F-2026-11-12-123456: the wording", "why left open": "only the person can say"}


def ok(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}{(': ' + str(detail)[:160]) if detail and not cond else ''}")
    if not cond:
        fails.append(name)


def review(rnd, keep=True):
    d = tempfile.mkdtemp(prefix="review-rounds-test-")
    path = os.path.join(d, "x-review.md")
    for p in (rr.earlier_rounds(path, rnd) if keep else []) + [path]:
        open(p, "w").write("---\nround: 1\n---\n")
    return path


ok("a round that is not a number is a fault", rr.round_of("two") == (0, ["front matter round 'two' is not a number"]))
ok("round 3 is read", rr.round_of(" 3 ") == (3, []))
f, passed = rr.round_faults(review(1), 1, 3, ["f1"], {}, HOW)
ok("planted: a blocking finding in round 1 blocks, with no hand-off words yet",
   len(f) == 1 and "blocking finding f1 is still open" in f[0] and HOW not in f[0] and not passed, f)
f, passed = rr.round_faults(review(3), 3, 3, ["f1"], {}, HOW)
ok("planted: in the last round, an open blocking finding says how to hand it over", f and HOW in f[0], f)
f, passed = rr.round_faults(review(3), 3, 3, ["f1"], {"f1": ROW}, HOW)
ok("a blocking finding handed to the person in the last round passes, and is named", f == [] and passed == {"f1": ROW}, f)
f, _ = rr.round_faults(review(2), 2, 3, ["f1"], {"f1": ROW}, HOW)
ok("planted: a hand-off before the last round is refused", any("only round 3" in x for x in f), f)
f, _ = rr.round_faults(review(4), 4, 3, [], {}, HOW)
ok("planted: a round past the cap is refused", any("at most 3 rounds" in x for x in f), f)
f, _ = rr.round_faults(review(3, keep=False), 3, 3, [], {}, HOW)
ok("planted: a missing earlier round is refused", any("x-review-round-1.md is missing" in x for x in f)
   and any("x-review-round-2.md is missing" in x for x in f), f)
f, _ = rr.round_faults(review(3), 3, 3, ["f1"], {"f1": dict(ROW, **{"why left open": ""})}, HOW)
ok("planted: a hand-off with no why left open is refused", any("needs a what and a why left open" in x for x in f), f)
f, _ = rr.round_faults(review(3), 3, 3, [], {"f9": ROW}, HOW)
ok("planted: a hand-off of a finding that is not open and blocking is refused", any("names f9" in x for x in f), f)
f, _ = rr.round_faults(review(2), 2, 2, ["f1"], {"f1": ROW}, HOW)
ok("the cap is the caller's: a 2-round review hands off in round 2", f == [], f)

path = review(3)
dest = rr.close(path, 3)
ok("close moves the review and its earlier rounds into agreed/, so the next review starts at round 1",
   sorted(os.listdir(dest)) == ["x-review-round-1.md", "x-review-round-2.md", "x-review.md"]
   and not [n for n in os.listdir(os.path.dirname(path)) if n.endswith(".md")], os.listdir(dest))
again = review(1)
os.rename(again, path)
dest2 = rr.close(path, 1)
ok("a second close on the same day gets its own folder", dest2 != dest and os.listdir(dest2) == ["x-review.md"], dest2)

print("all review_rounds tests passed" if not fails else f"{len(fails)} failed: {fails}")
sys.exit(1 if fails else 0)
