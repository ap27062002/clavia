"""Writes the questions file the PM team reads, and starts the file they answer in.

A new app has no reference docs. The agent writes the book and every question itself.
The PM team reads questions.md, then confirms or corrects each choice in answers.md.

Run: python3 book/scripts/pm_questions.py <book-dir> --out <pm-dir>
     (pm-dir is usually <work>/pm)

It writes:
- <pm-dir>/questions.md, always rewritten. Open questions, one-way doors first.
- <pm-dir>/answers.md, only when it does not exist yet. It is never overwritten.

Same input, same output.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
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


def options_lines(q):
    """The options as list lines, with the recommended one marked."""
    opts = split_options(q.get("options", ""))
    rec = (q.get("recommended") or "").strip()
    lines, marked = [], False
    for o in opts:
        is_rec = (rec and (o == rec or bare(o) == bare(rec))) or (not rec and o.endswith(REC))
        if is_rec and not o.endswith(REC):
            o = f"{o} {REC}"
        marked = marked or is_rec
        lines.append(f"   - {o}")
    if rec and not marked:
        lines.append(f"   - {rec} {REC}")
    return lines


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


def collect(book, pm_dir):
    """Open questions in their order, and the answer rows that wait for them."""
    B = parse(book)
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
                      "row": rows.get(qid)})
    items.sort(key=lambda i: (i["part_key"], i["thing"], i["id"]))
    return items, titles


def render(items, titles):
    waiting = [i for i in items if i["row"]]
    open_ = [i for i in items if not i["row"]]
    one = [i for i in open_ if i["door"] == "one-way"]
    two = [i for i in open_ if i["door"] == "two-way"]
    out = [
        "# Questions for the product team",
        "",
        "The agent wrote the book and every question in it. Please confirm or correct each choice.",
        "This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.",
        "",
        "## How to answer",
        "",
        "1. Copy the answer line of a question into answers.md.",
        "2. Put your name and the date (yyyy-mm-dd) in it.",
        "3. Write your answer in plain words. You may pick an option or write your own.",
        "",
        "## Counts",
        "",
        f"- Open questions: {len(open_)}",
        f"- One-way doors (cannot be undone): {len(one)}",
        f"- Two-way doors (can change later): {len(two)}",
        f"- Answered, not yet carried into the book: {len(waiting)}",
        "",
    ]
    n = 0
    for title, group in (("Choices that cannot be undone (one-way doors)", one),
                         ("Choices we can change later (two-way doors)", two)):
        out += [f"## {title}", ""]
        if not group:
            out += ["None.", ""]
            continue
        part = thing = None
        for i in group:
            if i["part"] != part:
                part, thing = i["part"], None
                out += [f"### {part}", ""]
            if i["thing"] != thing:
                thing = i["thing"]
                out += [f"#### {thing}", ""]
            n += 1
            q = i["q"]
            out += [f"{n}. {q.get('ask', '').strip()} ({i['id']})", "", "   Options:"]
            out += options_lines(q)
            out += ["",
                    f"   If you say nothing: {default_text(q)}",
                    f"   This decides: {decides_text(q, titles)}",
                    f"   Who should answer: {q.get('who', '').strip() or 'not given'}",
                    f"   Answer line: `| {i['id']} | <your name> | <yyyy-mm-dd> | <your answer> |`",
                    ""]
    out += ["## Answered, not yet carried into the book", ""]
    if not waiting:
        out += ["None.", ""]
    else:
        out += ["| question | ask | who | date | answer |", "|---|---|---|---|---|"]
        for i in waiting:
            r = i["row"]
            cells = [i["id"], i["q"].get("ask", "").strip(), r["who"], r["date"], r["answer"]]
            out.append("| " + " | ".join(c.replace("|", "\\|") for c in cells) + " |")
        out.append("")
    counts = {"open": len(open_), "one-way": len(one), "two-way": len(two), "waiting": len(waiting)}
    return "\n".join(out), counts


ANSWERS_START = """# Answers from the product team

Copy a question's answer line from questions.md into the table, then fill in who, date and answer.

| question | who | date | answer |
|---|---|---|---|
"""


def run(book, pm_dir):
    os.makedirs(pm_dir, exist_ok=True)
    items, titles = collect(book, pm_dir)
    text, counts = render(items, titles)
    qpath = os.path.join(pm_dir, "questions.md")
    with open(qpath, "w") as f:
        f.write(text)
    apath = os.path.join(pm_dir, "answers.md")
    if not os.path.exists(apath):
        with open(apath, "w") as f:
            f.write(ANSWERS_START)
    return counts, qpath, apath


def main():
    ap = argparse.ArgumentParser(description="Write the questions file for the product team.")
    ap.add_argument("book")
    ap.add_argument("--out", required=True, help="the pm folder, usually <work>/pm")
    a = ap.parse_args()
    counts, qpath, apath = run(a.book, a.out)
    print(f"open questions: {counts['open']}")
    print(f"one-way doors: {counts['one-way']}")
    print(f"two-way doors: {counts['two-way']}")
    print(f"answered, not yet carried into the book: {counts['waiting']}")
    print(f"questions: {qpath}")
    print(f"answers: {apath}")


if __name__ == "__main__":
    main()
