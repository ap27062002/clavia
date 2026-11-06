#!/usr/bin/env python3
"""Planted test: the M0 listing in SKILL.md asks for every PR field collect.py reads.

    python3 test_pr_fields.py

A field that collect.py reads from a PR record but the `gh pr list --json` list leaves out
comes back empty, with no error. Example: with no branch name, the skip rule for the skills
copy's own PR never matches, and that PR is read as a person's PR.

Exit 0 only when every check holds.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.join(os.path.dirname(HERE), "SKILL.md")
COLLECT = os.path.join(HERE, "collect.py")
MUST_HAVE = {"headRefName", "body", "author", "files", "number"}
FAILS = []


def check(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}")
    if not cond:
        FAILS.append(f"{name}\n{detail}")


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def json_fields(line):
    m = re.search(r"--json\s+([A-Za-z0-9_,]+)", line)
    return set(m.group(1).split(",")) if m else set()


def pr_list_lines(skill_text):
    """Every SKILL.md line that lists merged PRs, keyed by where it is."""
    out = {}
    for line in skill_text.splitlines():
        if "gh pr list" not in line or "--state merged" not in line:
            continue
        key = "M0 row" if line.lstrip().startswith("| M0") else "Reads table row"
        out[key] = line
    return out


def fields_collect_reads(collect_text):
    """The fields from_prs() reads from a PR record: pr.get("x") and pr["x"]."""
    start = collect_text.index("def from_prs(")
    nxt = collect_text.find("\ndef ", start + 1)
    body = collect_text[start: nxt if nxt != -1 else len(collect_text)]
    return set(re.findall(r"""\bpr(?:\.get\(|\[)\s*["']([A-Za-z0-9_]+)["']""", body))


def main():
    lines = pr_list_lines(read(SKILL))
    reads = fields_collect_reads(read(COLLECT))
    check("SKILL.md has the M0 row and the Reads table row that list merged PRs",
          set(lines) == {"M0 row", "Reads table row"}, repr(sorted(lines)))
    check("collect.py reads at least the fields the skip rule and the answer need",
          MUST_HAVE <= reads, f"reads: {sorted(reads)}")
    need = reads | MUST_HAVE
    for key, line in sorted(lines.items()):
        missing = need - json_fields(line)
        check(f"the {key} --json list has every PR field collect.py reads",
              not missing, f"missing: {sorted(missing)}\nline: {line}")
    if FAILS:
        print(f"\n{len(FAILS)} FAILED:\n" + "\n".join(FAILS))
        sys.exit(1)
    print("\nall PR field tests passed")


if __name__ == "__main__":
    main()
