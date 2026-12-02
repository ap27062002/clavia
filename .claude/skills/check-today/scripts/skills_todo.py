#!/usr/bin/env python3
"""What went wrong in a run, so the line skills learn from each slice.

Every line skill ends with one step: say what went wrong in this run.
- A problem becomes one lesson row in <book>/data/lessons.json (write-prd's data.py), with
  id, skill, step, what, smallest_fix, evidence (the slice ids), date and status, and one row in
  the slice's went-wrong.md (in <work>) that points at it.
- Nothing wrong becomes one row in went-wrong.md with todo "none".
- The same skill, step and what again adds the slice to the evidence of the open row that has them; no second row.
- A saved prompt (for example a scheduled task) can be the source: --skill prompt:<its name>.
Before the next slice uses a skill, its open rows are fixed (status fixed, with the planted fault name
in `fault`, and that name is in the skill's test), not fixing (with a `reason`), or filed as an issue by
improve-loop (status filed, with the `issue`). check-today (S1) blocks until then.

    python3 skills_todo.py add  --work <work> [--book <book>] --slice <slice-id | gaps> --skill <skill | prompt:<name>>
                                --step <step> --what "<what went wrong>" --fix "<smallest fix>"
    python3 skills_todo.py none --work <work> --slice <slice-id | gaps> --skill <skill>
    python3 skills_todo.py check --work <work> [--book <book>] [--full]          # the S1 gate: W0 to W4
    python3 skills_todo.py ran <slice-dir> [--skills a,b,...] [--book <book>] [--full] # W5: every skill left a row

--book defaults to folders.book of the product-book.json around the work folder.
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import datetime
import glob
import hashlib
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
sys.path.append(os.path.join(os.path.dirname(SKILLS), "scripts"))
import data  # noqa: E402  (write-prd: the one reader and writer of <book>/data/)
import md  # noqa: E402  (write-prd)
import settings  # noqa: E402  (the plugin's product-book.json reader)

# the header of the old <work>/notes/skills-todo.md table, which write-prd's convert.py reads
TODO_HEADER = ["id", "slice", "skill", "step", "what", "smallest fix", "status"]
WENT_FILE = "went-wrong.md"
WENT_HEADER = ["skill", "step", "todo"]
LINE_SKILLS = ["scan-gaps", "check-today", "decide-cases", "make-decisions", "write-proofs", "plan-tasks",
               "hand-to-nebula", "release-to-test", "prove", "write-back", "review-pack"]
# the skills a slice runs before review-pack checks went-wrong.md (S1 to S9)
SLICE_SKILLS = LINE_SKILLS[1:-1]
OWNED_ELSEWHERE = ["write-prd", "dev-loop", "pm-loop", "lead-loop",
                    "improve-loop", "doctor-prd", "next-step"]  # the persona loops own their own lines, like dev-loop
# A skill that was folded into another one. Old rows may still name it; its tests moved too.
MOVED_SKILLS = {"fix-group": "dev-loop", "design-loop": "dev-loop"}
PROMPT = re.compile(r"prompt:[\w.-]+")  # a saved prompt named as the source of a miss
WORDS = ("skill", "step", "what", "smallest_fix")  # the words a lesson row may not leave empty


def known_skill(skill):
    return skill in LINE_SKILLS + OWNED_ELSEWHERE or bool(PROMPT.fullmatch(skill))


def skill_arg(v):
    if not known_skill(v):
        raise argparse.ArgumentTypeError(f"'{v}' is not one of {', '.join(LINE_SKILLS + OWNED_ELSEWHERE)}, "
                                         "and not prompt:<saved prompt name>")
    return v


def read(p):
    with open(p, encoding="utf-8") as fh:
        return fh.read()


def table(text, header):
    for tb in md.tables(text):
        if tb["header"] == header:
            return tb["rows"]
    return None


def book_of(work, book=None):
    """The book whose data/lessons.json holds the lessons: `book` when given, else folders.book of the
    product-book.json around `work`."""
    return book or str(settings.load(work).folder("book"))


def todo_rows(book):
    """The lesson rows of <book>/data/lessons.json; [] when the book has none."""
    return data.load(book, "lessons")


def cell(v):
    return " ".join(str(v).replace("|", "/").split())


def slices_of(row):
    """The slice ids a lesson names in its evidence; an old row may hold several in one item, split by '; '."""
    return [s.strip() for e in row.get("evidence") or [] for s in str(e).split(";") if s.strip()]


def new_id(skill, step, what, text):
    """todo.<6 digits> made from the line's own words, never from a count of the rows before it.
    A count gave two branches the same next id, and their merge held one id twice.
    A number already in the text, in any shape, moves on to the next free one."""
    taken = set(re.findall(r"\btodo\.(\d+)\b", text))
    n = int(hashlib.sha1(f"{skill}\n{step}\n{what}".encode()).hexdigest(), 16) % 900000 + 100000
    while str(n) in taken:
        n = n + 1 if n < 999999 else 100000
    return f"todo.{n}"


def went_path(work, slice_id):
    if slice_id == "gaps":
        return os.path.join(work, "gaps", WENT_FILE)
    return os.path.join(work, "slices", slice_id, WENT_FILE)


def add_went(work, slice_id, skill, step, todo):
    p = went_path(work, slice_id)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if not os.path.isfile(p):
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(f"---\nslice: {slice_id}\n---\n\n# What went wrong in each skill's run\n\n"
                     f"| {' | '.join(WENT_HEADER)} |\n|{'---|' * len(WENT_HEADER)}\n")
    with open(p, "a", encoding="utf-8") as fh:
        fh.write(f"| {cell(skill)} | {cell(step)} | {todo} |\n")


def add(work, slice_id, skill, step, what, fix, book=None):
    book = book_of(work, book)
    if not os.path.isdir(book):
        sys.exit(f"no book at {book}: pass --book, or set folders.book in product-book.json")
    rows = todo_rows(book)
    same = next((r for r in rows if r["status"] == "open"
                 and [cell(r["skill"]), cell(r["step"]), cell(r["what"])] == [cell(skill), cell(step), cell(what)]), None)
    if same:
        if cell(slice_id) not in slices_of(same):
            data.set_row(book, "lessons", dict(same, evidence=(same.get("evidence") or []) + [cell(slice_id)]))
        tid = same["id"]
    else:
        # every id written anywhere in the rows is taken, even one named only inside another row's words
        tid = new_id(cell(skill), cell(step), cell(what), json.dumps(rows, ensure_ascii=False))
        data.set_row(book, "lessons", {"id": tid, "skill": cell(skill), "step": cell(step), "what": cell(what),
                                       "smallest_fix": cell(fix), "evidence": [cell(slice_id)],
                                       "date": datetime.date.today().isoformat(), "status": "open"})
    add_went(work, slice_id, skill, step, tid)
    print(tid)


def fault_in_test(skill, name):
    """True when the planted fault name is written in one of the skill's test scripts."""
    for p in glob.glob(os.path.join(SKILLS, skill, "**", "test*.py"), recursive=True):
        if os.sep + "eval" + os.sep in p:
            continue
        if name in read(p):
            return True
    return False


def check(work, book=None):
    book = book_of(work, book)
    rows, w0 = [], []
    if not os.path.isdir(os.path.join(book, "data")):
        w0.append(f"no book data folder: {os.path.join(book, 'data')}")
    else:
        try:
            rows = todo_rows(book)
        except data.DataError as e:
            w0.append(str(e))
    out = [("W0", True, "the book's data/lessons.json was really read, every row in its shape "
                        "(a gate that reads nothing never passes)", w0)]
    w1 = [f"{r['id']}: {r['skill']}: {r['what'][:60]}" for r in rows if r["status"] == "open"]
    out.append(("W1", True, "no lesson from a run is open: fix it (with a planted fault in that skill's test), "
                            "mark it not fixing with a reason, or let improve-loop file it before the next slice", w1))
    w2 = []
    for r in rows:
        if r["status"] == "fixed":
            name = r["fault"].strip()
            skill = MOVED_SKILLS.get(r["skill"], r["skill"])
            if skill not in LINE_SKILLS + OWNED_ELSEWHERE or not fault_in_test(skill, name):
                w2.append(f"{r['id']}: fault '{name}' is not in a test of {r['skill']}")
    out.append(("W2", True, "a fixed lesson names a planted fault that is in that skill's test", w2))
    w3 = [f"{r['id']}: not fixing: '{r['reason']}'" for r in rows
          if r["status"] == "not fixing" and len(r["reason"].split()) < 3]
    out.append(("W3", True, "a lesson not fixed says why, in 3 or more words", w3))
    w4 = [f"{r['id']}: skill '{r['skill']}'" for r in rows
          if not known_skill(r["skill"]) and r["skill"] not in MOVED_SKILLS]
    w4 += [f"{r['id']}: empty {k}" for r in rows for k in WORDS if not str(r[k]).strip()]
    w4 += [f"{r['id']}: names no slice in its evidence" for r in rows if not slices_of(r)]
    out.append(("W4", True, "every lesson names its skill (a line skill, write-prd, or prompt:<saved prompt name>), "
                            "step, what, smallest fix and slice", w4))
    return out


def ran(slice_dir, skills=None, work=None, book=None):
    skills = skills or SLICE_SKILLS
    p = os.path.join(slice_dir, WENT_FILE)
    rows = (table(read(p), WENT_HEADER) or []) if os.path.isfile(p) else []
    have = {r["skill"] for r in rows}
    work = work or os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))
    todos = {r["id"] for r in todo_rows(book_of(work, book))}
    bad = [f"{s}: no row in {WENT_FILE}" for s in skills if s not in have]
    bad += [f"{r['skill']}: todo {r['todo']} is not in data/lessons.json" for r in rows
            if r["todo"] != "none" and r["todo"] not in todos]
    return [("W5", True, "every skill the slice ran said what went wrong (a todo id) or 'none' in went-wrong.md", bad)]


def print_checks(results, full=False):
    failed = False
    for cid, blocking, name, items in results:
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {items[:5]}  # {name}")
        if full:
            for i in items:
                print(f"    {i}")
        failed |= blocking and bool(items)
    return failed


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("add")
    n = sub.add_parser("none")
    for p in (a, n):
        p.add_argument("--work", required=True)
        p.add_argument("--slice", required=True)
        p.add_argument("--skill", required=True, type=skill_arg)
    a.add_argument("--step", required=True)
    a.add_argument("--what", required=True)
    a.add_argument("--fix", required=True)
    c = sub.add_parser("check")
    c.add_argument("--work", required=True)
    c.add_argument("--full", action="store_true")
    r = sub.add_parser("ran")
    r.add_argument("slice_dir")
    r.add_argument("--skills")
    r.add_argument("--work")
    r.add_argument("--full", action="store_true")
    for p in (a, c, r):
        p.add_argument("--book", help="the book whose data/lessons.json holds the lessons; "
                                      "default: folders.book of the product-book.json around the work folder")
    x = ap.parse_args()
    try:
        if x.cmd == "add":
            add(x.work, x.slice, x.skill, x.step, x.what, x.fix, x.book)
        elif x.cmd == "none":
            add_went(x.work, x.slice, x.skill, "-", "none")
        elif x.cmd == "check":
            sys.exit(1 if print_checks(check(x.work, x.book), x.full) else 0)
        else:
            skills = x.skills.split(",") if x.skills else None
            sys.exit(1 if print_checks(ran(x.slice_dir, skills, x.work, x.book), x.full) else 0)
    except data.DataError as e:
        sys.exit(f"refused: {e}")


if __name__ == "__main__":
    main()
