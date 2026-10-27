"""List the proofs the result checker must re-read.

Run:  python3 pick_sample.py <slice-dir>

Every fail and not-run of the last round, plus 1 in 5 passes (at least 2, or all if fewer), picked by hash
so the prover cannot guess which passes will be read again.
"""
import argparse
import hashlib
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import last_round, read_results  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("slice_dir")
    a = ap.parse_args()
    R = read_results(os.path.join(a.slice_dir, "proof-results.md"))
    last = last_round(R)
    rnd = R["fm"].get("round", "1")
    must = sorted(p for p, r in last.items() if r["result"].strip() in ("fail", "not-run"))
    passes = sorted((p for p, r in last.items() if r["result"].strip() == "pass"),
                    key=lambda p: hashlib.sha1(f"{os.path.basename(os.path.abspath(a.slice_dir))}:{rnd}:{p}".encode()).hexdigest())
    n = min(len(passes), max(2, math.ceil(len(passes) / 5)))
    for p in must:
        print(f"{p} {last[p]['result'].strip()}")
    for p in passes[:n]:
        print(f"{p} pass (sample)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
