#!/usr/bin/env python3
"""Last step of make-decisions: name the slice's decisions in its change note, and write each answer back.

    python3 scripts/name_decisions.py <slice-dir> --book <book-dir> [--decisions <dir>]

1. check-today (S1) writes chg.md with "decisions: []". This script puts the id of every decision page of
   the slice (those whose decision block says slice: <slice id>) on that one line, sorted, keeping any id
   already there.
2. It writes each decision back, so later steps never read a decided row as open:
   - cases.md: every row in the decision's cases: names the decision in its reason, and gets the
     decision's row_answer word, also over an older answer; every question in answers: gets
     status: answered and answer: <chosen> (<dec id>).
   - chg.md: every row in the decision's changes: gets "decided: <dec id>: <chosen>" in its what cell.
     An older "decided: <dec id>: ..." part (a pick changed in a fix round) is replaced.
     A book id it changes that chg.md does not list is added as a changed row.
3. It writes the new full text of each rule the decision changes into chg.md section 3, from the decision's
   rule_text: "#### <id> · <title>" with the sentence on the next line. It replaces the old sentence, or adds the
   block (title from rule_text, else from the book). check.py D20 and D21 show what is not written back yet.
Running it twice changes nothing the second time.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import md, parse, read, read_cases, read_decisions, slice_id_of, write_answers, write_rule_texts  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--decisions")
    a = ap.parse_args()
    chg_p = os.path.join(a.slice_dir, "chg.md")
    if not os.path.exists(chg_p):
        sys.exit(f"no chg.md in {a.slice_dir}. check-today (S1) writes it.")
    cases_p = os.path.join(a.slice_dir, "cases.md")
    fm = read_cases(cases_p)["fm"] if os.path.exists(cases_p) else {}
    sid = slice_id_of(a.slice_dir, fm)
    decs = read_decisions(a.decisions or os.path.join(a.book, "decisions"), sid)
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
    defs = parse(a.book)["defs"]
    done = write_answers(a.slice_dir, decs, defs)
    done += write_rule_texts(a.slice_dir, decs, a.book, defs)
    print(f"answers written back: {len(done)}")
    for x in done:
        print(f"  {x}")


if __name__ == "__main__":
    main()
