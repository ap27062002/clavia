#!/usr/bin/env python3
"""Proves line_check.py works on the real LINE.md and catches 3 planted faults.

    python3 scripts/test_line.py
"""
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
LINE = os.path.join(os.path.dirname(os.path.dirname(HERE)), "LINE.md")

# name -> (old, new, check id): each one is a mistake a real run made
FAULTS = {
    "two steps make the same file (make-decisions and review-pack both wrote review.md)": (
        "| `review.md` | S10 | none |", "| `review.md` | S10 | none |\n| `review.md` | S3 | none |", "L1"),
    "a step writes a file another step makes": (
        "| S3 | `make-decisions` | `cases.md`, `hard-parts.md`, the reference docs | ",
        "| S3 | `make-decisions` | `cases.md`, `hard-parts.md`, the reference docs | `review.md`, ", "L2"),
    "a step reads a file a later step makes (test results before the release)": (
        "| S6 | `hand-to-nebula` | `tasks.md`, ", "| S6 | `hand-to-nebula` | `proof-results.md`, `tasks.md`, ", "L3"),
}


def fired(path):
    r = subprocess.run([sys.executable, os.path.join(HERE, "line_check.py"), path], capture_output=True, text=True)
    got = {ln.split()[0] for ln in r.stdout.splitlines()
           if len(ln.split()) > 2 and ln.split()[1] == "block" and ln.split()[2] != "0"}
    return r.returncode, got, r.stdout + r.stderr


def main():
    bad = []
    code, got, out = fired(LINE)
    print(f"LINE.md: exit {code}")
    if code != 0:
        bad.append(f"the real LINE.md fails\n{out}")
    text = open(LINE, encoding="utf-8").read()
    with tempfile.TemporaryDirectory() as tmp:
        for i, (name, (old, new, cid)) in enumerate(FAULTS.items()):
            assert old in text, f"LINE.md changed: '{old}' not found"
            p = os.path.join(tmp, f"LINE-{i}.md")
            with open(p, "w", encoding="utf-8") as fh:
                fh.write(text.replace(old, new, 1))
            code, got, out = fired(p)
            ok = code == 1 and cid in got
            print(f"{'caught' if ok else 'MISSED'}  {cid}  {name}  (fired: {', '.join(sorted(got))})")
            if not ok:
                bad.append(f"{name}: {cid} did not fire\n{out}")
    if bad:
        print("\nFAIL")
        for b in bad:
            print(" -", b)
        sys.exit(1)
    print(f"\nok: LINE.md passes, {len(FAULTS)} planted faults caught")


if __name__ == "__main__":
    main()
