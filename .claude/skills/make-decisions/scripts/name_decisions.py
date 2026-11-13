#!/usr/bin/env python3
"""Last step of make-decisions: name the slice's decisions in its change note, and write each answer back.

    python3 scripts/name_decisions.py <slice-dir> --book <book-dir> [--decisions <dir>]

1. check-today (S1) writes chg.md with "decisions: []". This script puts the id of every decision page of
   the slice on that one line, sorted, keeping any id already there. The pages come from
   common.slice_decisions, the same list check.py reads: those whose decision block says slice: <slice id>,
   and a person's book decision (no slice key) that answers one of the slice's questions and quotes that
   person's PM answer row.
2. It writes each decision back, so later steps never read a decided row as open:
   - cases.md: every row in the decision's cases: (for a person's book decision, the rows of the questions
     it answers) names the decision in its reason, and gets the
     decision's row_answer word, also over an older answer; every question in answers: gets
     status: answered and answer: <chosen> (<dec id>).
   - chg.md: every row in the decision's changes: gets "decided: <dec id>: <chosen>" in its what cell.
     An older "decided: <dec id>: ..." part (a pick changed in a fix round) is replaced.
     A book id it changes that chg.md does not list is added as a changed row.
   - questions.md: a question a person's book decision answers gets status: answered and
     answer: <chosen> (<dec id>), so no slice asks it again.
3. It writes the new full text of each rule the decision changes into chg.md section 3, from the decision's
   rule_text: "#### <id> · <title>" with the sentence on the next line. It replaces the old sentence, or adds the
   block (title from rule_text, else from the book). check.py D20 and D21 show what is not written back yet.
4. It writes the book half of each decision (#233), so the book check passes between S3 and write-back (S9):
   each book rule the decision changes gets decision: <dec id> (when it said none) and status: decided (when it
   was unknown or conflict); each book question it answers gets status: answered and answer: <chosen> (<dec id>);
   an example that "waits on" that question says "follows <dec id>: <chosen>" instead. The rule's new sentence
   still reaches the book at S9.
Running it twice changes nothing the second time.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import md, parse, read, slice_decisions, write_answers, write_book, write_rule_texts  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--decisions")
    a = ap.parse_args()
    chg_p = os.path.join(a.slice_dir, "chg.md")
    if not os.path.exists(chg_p):
        sys.exit(f"no chg.md in {a.slice_dir}. check-today (S1) writes it.")
    if not os.path.exists(os.path.join(a.slice_dir, "cases.md")):
        sys.exit(f"no cases.md in {a.slice_dir}. decide-cases (S2) writes it.")
    B = parse(a.book)
    decs = slice_decisions(a.slice_dir, a.decisions or os.path.join(a.book, "decisions"), B["aliases"].get("pm"))
    t = read(chg_p)
    m = re.search(r"(```change\n.*?)^decisions:[^\n]*$", t, re.S | re.M)
    if not m:
        sys.exit("chg.md has no 'decisions:' line inside its change block")
    old = md.as_list(t[m.end(1):m.end()].split(":", 1)[1])
    ids = sorted(set(old) | {d["fm"].get("id") for d in decs if d["fm"].get("id")})
    t = t[:m.end(1)] + f"decisions: [{', '.join(ids)}]" + t[m.end():]
    with open(chg_p, "w") as fh:
        fh.write(t)
    print(f"chg.md decisions: {len(ids)} ({', '.join(ids) or 'none'})")
    defs = B["defs"]
    done = write_answers(a.slice_dir, decs, defs)
    done += write_rule_texts(a.slice_dir, decs, a.book, defs)
    done += write_book(a.book, decs)
    print(f"answers written back: {len(done)}")
    for x in done:
        print(f"  {x}")


if __name__ == "__main__":
    main()
