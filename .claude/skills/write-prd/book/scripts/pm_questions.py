"""Reads the book's open questions and the PM's saved answers, and counts them.

A new app has no reference docs. The agent writes the book and every question itself.
The PM answers them as cards in pm-loop's session; `save_answer.py` writes each answer as one
row of <pm-dir>/answers.md. Nobody types rows into that file by hand.

Run: python3 book/scripts/pm_questions.py <book-dir> --pm <pm-dir>
     (pm-dir is usually <work>/pm)

It prints the counts and writes nothing. pm-loop's `next_questions.py` and `question_card.py`
use `collect`, `answer_rows` and the text helpers below.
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

ANSWERS_HEADER = ["question", "who", "date", "answer"]
RULE_HEADING = re.compile(r"^#### (\S+) · (.+?)\s*$", re.M)
REC = "(recommended)"


def split_options(v):
    """The options of a question, split on the list's own separator: ' | ' when the list uses it,
    else ';'. A separator inside brackets, like '(recommended; ours)', does not split.
    Same logic as split_options in check.py."""
    v = (v or "").strip()
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]
    sep = "|" if " | " in v else ";"
    out, depth, buf = [], 0, ""
    for ch in v:
        if ch == "(":
            depth += 1
        elif ch == ")" and depth > 0:
            depth -= 1
        if ch == sep and depth == 0:
            out.append(buf.strip())
            buf = ""
        else:
            buf += ch
    out.append(buf.strip())
    return [o for o in out if o]


def bare(o):
    """An option without its last note in brackets, like '(today)' or '(recommended)'."""
    return re.sub(r"\s*\([^()]*\)\s*$", "", o.strip()).strip()


def answer_rows(path):
    """The rows of the answers table in answers.md.
    Returns a list of dicts {question, who, date, answer, line}. line is the 1-based line in the file.
    A row with a blank question id is left out. A missing file gives an empty list."""
    if not os.path.exists(path):
        return []
    with open(path) as f:
        text = f.read()
    out = []
    for tb in md.tables(text):
        if tb["header"] != ANSWERS_HEADER:
            continue
        for r in tb["rows"]:
            q = r.get("question", "").strip().strip("`").strip()
            if not q:
                continue
            out.append({"question": q, "who": r.get("who", "").strip(), "date": r.get("date", "").strip(),
                        "answer": r.get("answer", "").strip(), "line": r["_line"]})
    return out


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
    """The level keys of one item: its level, its home feature (or None), and whether that level is open."""
    feature = levels.question_feature(B, q, pages)
    level = levels.question_level(q)
    return {"level": level, "feature": feature, "open": level in levels.open_levels(B, feature, pages)}


def collect(book, pm_dir, B=None):
    """Open questions in their order, and the answer rows that wait for them.
    B is the parsed book, when the caller already has it (parsing a big book takes seconds)."""
    B = B if B is not None else parse(book)
    pages = levels.feature_pages(B)
    titles = rule_titles(B)
    rows = {}
    for r in answer_rows(os.path.join(pm_dir, "answers.md")):
        rows[r["question"]] = r       # the last row for a question wins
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


ANSWERS_START = """# Answers from the product team

pm-loop's session writes one row per answer (`save_answer.py`). Do not edit this file by hand.

| question | who | date | answer |
|---|---|---|---|
"""


def main():
    ap = argparse.ArgumentParser(description="Count the open questions and the saved answers.")
    ap.add_argument("book")
    ap.add_argument("--pm", required=True, help="the pm folder, usually <work>/pm")
    a = ap.parse_args()
    items, _titles = collect(a.book, a.pm)
    c = counts(items)
    print(f"open questions: {c['open']}")
    print(f"one-way doors: {c['one-way']}")
    print(f"two-way doors: {c['two-way']}")
    print(f"answered, not yet carried into the book: {c['waiting']}")


if __name__ == "__main__":
    main()
