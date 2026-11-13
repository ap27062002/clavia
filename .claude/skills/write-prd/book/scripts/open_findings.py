#!/usr/bin/env python3
"""After the last review round, each blocking finding still open is a question on the page (#276).

write-prd's review runs at most 3 rounds (step 8). After round 3, a blocking finding still open goes to the
person as a question: its `blocks:` names the finding's rules, and each of those rules goes back to `unknown`
with that question in its `questions:`. Then dev-loop's pick.py holds back a ticket on those rules while the
question is a one-way door nobody answered. Before this script, nothing read the review file, so a finding
could be "handed to the person" in no form a script reads, and its rule stayed `today` or `decided`.

The rounds rule itself (at most 3, earlier rounds kept, a hand-off only in the last round, each with a what
and a why) is review_rounds.py's, the one place for it. This script adds what write-prd's hand-off needs:
the Open findings row names a `q.` id, and the book holds that question, open and `door: one-way`, blocking
rules that are `unknown` and name it back. One-way is the owner's choice (#276): a finding left open always
waits for a person, and never builds a default.

    open_findings.py <book> --review <work>/review

It reads the highest review/round-<n>.md. The finding table is `| id | page | kind | evidence | blocking |`
(reviewer card, section 5). The hand-off rows are under `## Open findings`:
`| finding | what | why left open |`, with the question id first in `what` (`q.label-archive-kept: ...`).
Exit 1 with one line per fault. Standard library only.
"""
import argparse
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import md  # noqa: E402
from parse import parse, sections  # noqa: E402


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


SKILLS = os.path.join(HERE, "..", "..", "..")
review_rounds = _load("review_rounds", os.path.join(SKILLS, "..", "scripts", "review_rounds.py"))
_review_pack = _load("review_pack_common", os.path.join(SKILLS, "review-pack", "scripts", "common.py"))
OPEN_FINDINGS, OPEN_FINDINGS_HEADER = _review_pack.OPEN_FINDINGS, _review_pack.OPEN_FINDINGS_HEADER

LAST_ROUND = 3   # write-prd step 8: at most 3 review rounds
ROUND_FILE = re.compile(r"^round-(\d+)\.md$")
QUESTION_ID = re.compile(r"\bq\.[a-z0-9][a-z0-9.-]*[a-z0-9]")
HAND_HOW = ("write it as a question on its page whose blocks: names the finding's rules, set each of those rules "
            "to unknown with the question in its questions:, and add a row under '## Open findings': "
            "| <finding> | <q. id>: <what> | <why left open> |")


def last_round(folder):
    """(path of the highest review/round-<n>.md, n), or (None, 0)."""
    got = [(int(m.group(1)), f) for f in os.listdir(folder) if (m := ROUND_FILE.match(f))] \
        if os.path.isdir(folder) else []
    if not got:
        return None, 0
    n, f = max(got)
    return os.path.join(folder, f), n


def blocking_ids(t):
    """The ids of the findings whose blocking cell says yes (`yes` or `blocking: yes`)."""
    return [r["id"].strip() for tb in md.tables(t) if "id" in tb["header"] and "blocking" in tb["header"]
            for r in tb["rows"] if re.sub(r"^blocking:\s*", "", r["blocking"].strip().lower()) == "yes"
            and r["id"].strip()]


def handed_findings(t):
    """{finding id: row} of the review's "## Open findings" table."""
    body = "".join(b for h, b in sections(t) if re.sub(r"^\d+\.\s*", "", h.strip()).lower() == OPEN_FINDINGS.lower())
    return {r["finding"].strip(): r for tb in md.tables(body) if tb["header"] == OPEN_FINDINGS_HEADER
            for r in tb["rows"] if r["finding"].strip()}


def question_faults(B, fid, row):
    """Why one handed finding is not yet a question the line reads: the question in its what cell is in the book,
    one-way, open, and blocks at least one rule; each rule it blocks is unknown and names the question back."""
    m = QUESTION_ID.search(row.get("what", ""))
    if not m:
        return [f"Open findings {fid} names no q. id first in its what cell; {HAND_HOW}"]
    qid = m.group(0)
    q = B["questions"].get(qid)
    if q is None:
        return [f"Open findings {fid} names {qid}, which is not a question in the book"]
    out = []
    if (q.get("door") or "").strip() != "one-way":
        out.append(f"{fid}: {qid} has door '{(q.get('door') or '').strip()}'; a finding left after the last round is "
                   "always door: one-way, so each ticket on its rules waits for the person (the owner's choice, #276)")
    if (q.get("status") or "").strip() == "answered":
        out.append(f"{fid}: {qid} is answered, so it holds nothing back; carry the answer into the rule, or write "
                   "a new question")
    blocks = md.as_list(q.get("blocks"))
    rules = [b for b in blocks if b in B["rules"]]
    if not rules:
        out.append(f"{fid}: {qid} blocks no rule, so no ticket waits on it; its blocks: names the finding's rules")
    for rid in rules:
        d = B["rules"][rid]
        if (d.get("status") or "").strip() != "unknown":
            out.append(f"{fid}: {qid} blocks {rid}, whose status is '{(d.get('status') or '').strip()}'; set it to "
                       "unknown until the question is answered")
        if qid not in md.as_list(d.get("questions")):
            out.append(f"{fid}: {rid} does not name {qid} in its questions:")
    return out


def check(book, folder, B=None):
    """(faults, the findings handed to the person, each as '<finding> (<q. id>): <why left open>')."""
    path, rnd = last_round(folder)
    if path is None:
        return [f"no review/round-<n>.md in {folder}"], []
    t = open(path).read()
    earlier = [os.path.join(folder, f"round-{n}.md") for n in range(1, min(rnd, LAST_ROUND))]
    faults, passed = review_rounds.round_faults(path, rnd, LAST_ROUND, blocking_ids(t), handed_findings(t),
                                               HAND_HOW, earlier=earlier)
    B = B if B is not None else parse(book)
    handed = []
    for fid, row in sorted(passed.items()):
        bad = question_faults(B, fid, row)
        faults += [f"{os.path.basename(path)}: {x}" for x in bad]
        if not bad:
            handed.append(f"{fid} ({QUESTION_ID.search(row['what']).group(0)}): {row['why left open'].strip()}")
    return faults, handed


def main(argv=None):
    ap = argparse.ArgumentParser(description="Check that each blocking finding left after the last review round "
                                             "is a question on the page that blocks its rules.")
    ap.add_argument("book", help="the book folder")
    ap.add_argument("--review", required=True, help="the review folder, <work>/review")
    a = ap.parse_args(argv)
    if not os.path.isdir(a.book):
        print(f"no such folder: {a.book}", file=sys.stderr)
        return 2
    faults, handed = check(a.book, a.review)
    for h in handed:
        print(f"handed to the person: {h}")
    for f in faults:
        print(f"fault: {f}")
    print(f"open findings: {len(handed)} handed to the person, {len(faults)} faults")
    return 1 if faults else 0


if __name__ == "__main__":
    sys.exit(main())
