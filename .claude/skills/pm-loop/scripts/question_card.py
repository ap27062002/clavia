#!/usr/bin/env python3
"""One question as a plain card the PM can answer with a letter.

    python3 question_card.py --book <book> --pm <work>/pm --id q.<id>

Built only from the question block and the rule titles, by write-prd's own `pm_questions.py`
helpers. A slice question (make-decisions' questions.md) also names its slice. A cheap model may rewrite the `Question` line in plainer words; it never changes the
options, the default or what the question decides.
"""
import argparse
import os
import string
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import next_questions  # noqa: E402 -- also puts write-prd's readers on sys.path
import pm_questions  # noqa: E402
from parse import parse  # noqa: E402

DOOR_WORDS = {
    "one-way": "This cannot be undone later. Please read the options with care.",
    "two-way": "You can change this later.",
}


def options(q):
    """(letter, option text with its notes, option text alone) per option."""
    rec = (q.get("recommended") or "").strip()
    out = []
    for letter, o in zip(string.ascii_uppercase, pm_questions.split_options(q.get("options", ""))):
        is_rec = (rec and pm_questions.bare(o) == pm_questions.bare(rec)) or o.endswith(pm_questions.REC)
        shown = o if not is_rec or o.endswith(pm_questions.REC) else f"{o} {pm_questions.REC}"
        out.append((letter, shown, pm_questions.bare(o)))
    return out


def find(book, pm, qid, B):
    """(question block, [slice id]): the book's question first, else a slice question with every
    slice that holds it (two slices may hold the same id)."""
    if qid in B["questions"]:
        return B["questions"][qid], []
    item = next((i for i in next_questions.slice_items(book, pm, B) if i["id"] == qid), None) if pm else None
    return (item["q"], item["slices"]) if item else (None, [])


def card(book, qid, B=None, pm=None):
    B = B or parse(book)
    q, sids = find(book, pm, qid, B)
    if not q:
        raise SystemExit(f"no question {qid} in the book or a slice's questions.md")
    titles = pm_questions.rule_titles(B)
    door = "one-way" if q.get("door", "").strip() == "one-way" else "two-way"
    where = f" (slice {sids[0]})" if len(sids) == 1 else f" (slices {', '.join(sorted(sids))})" if sids else ""
    lines = [f"**{qid}**" + where, "", f"Question: {q.get('ask', '').strip()}", ""]
    lines += [f"{letter}. {shown}" for letter, shown, _ in options(q)]
    lines += ["",
              f"If you say nothing: {pm_questions.default_text(q)}",
              f"This decides: {pm_questions.decides_text(q, titles)}",
              DOOR_WORDS[door],
              "",
              "Reply with a letter, your own words, or 'not now'."]
    return "\n".join(lines)


def main(argv=None):
    ap = argparse.ArgumentParser(description="Print one question as a plain card.")
    ap.add_argument("--book", required=True)
    ap.add_argument("--pm", help="the pm folder, <work>/pm; needed for a slice question")
    ap.add_argument("--id", required=True)
    a = ap.parse_args(argv)
    print(card(a.book, a.id, pm=a.pm))


if __name__ == "__main__":
    main()
