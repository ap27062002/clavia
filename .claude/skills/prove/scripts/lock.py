"""Print the lock hash of each proof in a proofs.md.

Run:  python3 lock.py <proofs.md> [--check]

Without --check it prints the rows of the "2. Lock" table, so write-proofs can paste them when it locks:
    | proof | hash | locked at | locked by |
With --check it compares each proof with the lock table and exits 1 if any proof changed with no reason.
The hash covers the columns id, rule, kind, oracle, setup, action and expected. Spaces are squeezed first.
"""
import argparse
import datetime
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import lock_check, proof_hash, read_proofs  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("proofs")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--by", default="<locked by>")
    a = ap.parse_args()
    P = read_proofs(a.proofs)
    if not P["proofs"]:
        sys.exit(f"{a.proofs}: no proof rows under '## 1. Proofs'")
    if not a.check:
        day = datetime.date.today().isoformat()
        for pid, row in P["proofs"].items():
            print(f"| {pid} | {proof_hash(row)} | {day} | {a.by} |")
        return 0
    bad = 0
    for pid, locked, now, res in lock_check(P):
        print(f"{pid} {locked} {now} {res}")
        bad += res in ("changed-no-reason", "not-locked")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
