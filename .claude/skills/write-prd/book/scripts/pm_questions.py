"""Reads the book's open questions and the PM's saved answers, and counts them.

A new app has no reference docs. The agent writes the book and every question itself.
The PM answers them as cards in pm-loop's session; `save_answer.py` writes each answer as one
row of <book>/data/answers.json, through data.py. Nobody types rows into that file by hand.

Run: python3 book/scripts/pm_questions.py <book-dir>

It prints the counts and writes nothing. pm-loop's `next_questions.py` and `question_card.py`
use `collect`, `last_answers` and the text helpers below.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import levels  # noqa: E402
import md  # noqa: E402
from ids import thing_of  # noqa: E402
from parse import parse  # noqa: E402

RULE_HEADING = re.compile(r"^#### (\S+) · (.+?)\s*$", re.M)
REC = "(recommended)"


split_options = md.split_options   # the one options reader lives in md.py


def bare(o):
    """An option without its last note in brackets, like '(today)' or '(recommended)'."""
    return re.sub(r"\s*\([^()]*\)\s*$", "", o.strip()).strip()


def last_answers(B):
    """{question id: its newest answer row}, from B["answers"] (data/answers.json). The newest answer has the id
    ans.<question>; older ones are ans.<question>.<n>. Each row is a copy with one more key, n_answers: how many
    answers the question has had, so a caller can tell a new answer from one it saw before."""
    out, count = {}, {}
    for r in B["answers"].values():
        count[r["question"]] = count.get(r["question"], 0) + 1
        if r["id"] == f"ans.{r['question']}":
            out[r["question"]] = r
    return {q: dict(r, n_answers=count[q]) for q, r in out.items()}


def rule_titles(B):
    """Rule id -> its title, from the '#### <rule id> · <title>' heading above each rule."""
    out = {}
    for rel in sorted(B["files"]):
        for m in RULE_HEADING.finditer(B["files"][rel]):
            out.setdefault(m.group(1), m.group(2))
    return out


def part_of(rel):
    """The book's top folder of a page, and its order key."""
    top = rel.split(os.sep)[0] if os.sep in rel else ""
    m = re.match(r"part-(\d+)-(.*)$", top)
    if m:
        return (0, int(m.group(1)), top), f"Part {m.group(1)}: {m.group(2).replace('-', ' ')}"
    if not top:
        return (2, 0, ""), "Book front pages"
    return (1, 0, top), top.replace("-", " ")


def thing_name(q):
    blocks = md.as_list(q.get("blocks"))
    if blocks:
        return thing_of(blocks[0])
    return os.path.basename(os.path.dirname(q["_file"])) or "book"


def default_text(q):
    d = (q.get("default_if_no_answer") or "").strip()
    if q.get("door", "").strip() == "one-way" and d.lower() == "wait":
        return "we wait for your answer"
    return d or "not given"


def decides_text(q, titles):
    blocks = md.as_list(q.get("blocks"))
    if not blocks:
        return "nothing named"
    if not any(b in titles for b in blocks):
        return ", ".join(blocks)       # no rule title to show, so the ids alone
    names = [titles.get(b, b) for b in blocks]
    return "; ".join(names) + " (" + ", ".join(blocks) + ")"


def level_keys(B, q, pages):
    """The level keys of one item: its level, its home feature (or None), and whether that level is open.
    open is levels.is_open, the same answer check.py's D1 reads, so pm-loop asks every question D1 waits on."""
    return {"level": levels.question_level(q), "feature": levels.question_feature(B, q, pages),
            "open": levels.is_open(B, q, pages)}


def collect(book, B=None):
    """Open questions in their order, and the newest answer row that waits for each.
    B is the parsed book, when the caller already has it (parsing a big book takes seconds)."""
    B = B if B is not None else parse(book)
    pages = levels.feature_pages(B)
    titles = rule_titles(B)
    rows = last_answers(B)
    items = []
    for qid, q in B["questions"].items():
        if not qid or q.get("status", "").strip() != "open":
            continue
        pkey, pname = part_of(q["_file"])
        items.append({"id": qid, "q": q, "part_key": pkey, "part": pname, "thing": thing_name(q),
                      "door": "one-way" if q.get("door", "").strip() == "one-way" else "two-way",
                      "row": rows.get(qid), **level_keys(B, q, pages)})
    items.sort(key=lambda i: (i["part_key"], i["thing"], i["id"]))
    return items, titles


def counts(items):
    """Open questions, one-way and two-way doors among them, and answers saved but not yet
    carried into the book."""
    open_ = [i for i in items if not i["row"]]
    return {"open": len(open_), "one-way": sum(1 for i in open_ if i["door"] == "one-way"),
            "two-way": sum(1 for i in open_ if i["door"] == "two-way"),
            "waiting": sum(1 for i in items if i["row"])}


def main():
    ap = argparse.ArgumentParser(description="Count the open questions and the saved answers.")
    ap.add_argument("book")
    a = ap.parse_args()
    items, _titles = collect(a.book)
    c = counts(items)
    print(f"open questions: {c['open']}")
    print(f"one-way doors: {c['one-way']}")
    print(f"two-way doors: {c['two-way']}")
    print(f"answered, not yet carried into the book: {c['waiting']}")


if __name__ == "__main__":
    main()
