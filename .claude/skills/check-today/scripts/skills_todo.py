#!/usr/bin/env python3
"""What went wrong in a run, so the line skills learn from each slice.

Every line skill ends with one step: say what went wrong in this run.
- A problem becomes one row in <book>-work/notes/skills-todo.md, under "## From line runs",
  with the fixed shape | id | slice | skill | step | what | smallest fix | status |, and one row in
  the slice's went-wrong.md that points at it.
- Nothing wrong becomes one row in went-wrong.md with todo "none".
- The same skill, step and what again adds the slice to the open row that has them; no second row.
- A saved prompt (for example a scheduled task) can be the source: --skill prompt:<its name>.
Before the next slice uses a skill, its open rows are fixed (status "fixed: <planted fault name>",
and that name is in the skill's test), marked "not fixing: <why>", or filed as an issue by improve-loop
(it appends "-> #<n>" to the smallest fix). check-today (S1) blocks until then.

    python3 skills_todo.py add  --work <book>-work --slice <slice-id | gaps> --skill <skill | prompt:<name>>
                                --step <step> --what "<what went wrong>" --fix "<smallest fix>"
    python3 skills_todo.py none --work <book>-work --slice <slice-id | gaps> --skill <skill>
    python3 skills_todo.py check --work <book>-work [--full]          # the S1 gate: W1 to W4
    python3 skills_todo.py ran <slice-dir> [--skills a,b,...] [--full] # W5: every skill left a row

Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import glob
import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

TODO_FILE = os.path.join("notes", "skills-todo.md")
TODO_HEADING = "## From line runs"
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
FILED = re.compile(r"-> #\d+")  # improve-loop's write_back.py appends this when it files the row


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


def todo_table(text):
    """The first table with TODO_HEADER: md's dict with "rows" and "bad" (rows whose cell count is wrong)."""
    return next((tb for tb in md.tables(text) if tb["header"] == TODO_HEADER), None)


def todo_rows(work):
    text = todo_text(work)
    tb = todo_table(text) if text is not None else None
    return tb["rows"] if tb else []


def todo_text(work):
    """The raw skills-todo file, or None when there is nothing to read.

    A gate that reads nothing must never pass, so the caller tells the two
    apart: no file at all, or a file whose table header is not TODO_HEADER.
    """
    p = os.path.join(work, TODO_FILE)
    if not os.path.isfile(p):
        return None
    return read(p)


def cell(v):
    return " ".join(str(v).replace("|", "/").split())


def row_line(cells):
    """One table row; a | inside a cell is written \\| so md.split_row reads it back as one cell."""
    return "| " + " | ".join(c.replace("|", "\\|") for c in cells) + " |\n"


def new_id(skill, step, what, text):
    """todo.<6 digits> made from the line's own words, never from a count of the rows before it.
    A count gave two branches the same next id, and their merge held one id twice.
    A number already in the file, in any shape, moves on to the next free one."""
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


def add(work, slice_id, skill, step, what, fix):
    p = os.path.join(work, TODO_FILE)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    text = read(p) if os.path.isfile(p) else "# Skill follow-ups\n"
    if TODO_HEADING not in text:
        text = text.rstrip("\n") + f"\n\n{TODO_HEADING}\n\n| {' | '.join(TODO_HEADER)} |\n|{'---|' * len(TODO_HEADER)}\n"
    lines = text.splitlines(keepends=True)
    tb = todo_table(text)
    same = next((r for r in (tb["rows"] if tb else []) if r["status"] == "open"
                 and [r["skill"], r["step"], r["what"]] == [cell(skill), cell(step), cell(what)]), None)
    if same:
        slices = same["slice"].split("; ")
        if cell(slice_id) not in slices:
            same["slice"] = "; ".join(slices + [cell(slice_id)])
            lines[same["_line"] - 1] = row_line([same[k] for k in TODO_HEADER])
        tid = same["id"]
    else:
        tid = new_id(cell(skill), cell(step), cell(what), text)
        row = row_line([tid, cell(slice_id), cell(skill), cell(step), cell(what), cell(fix), "open"])
        # the table is the last thing under its heading: append right after its last row
        start = next(i for i, ln in enumerate(lines) if ln.strip() == TODO_HEADING)
        i = next(i for i in range(start, len(lines)) if lines[i].startswith("| id |"))
        while i + 1 < len(lines) and lines[i + 1].startswith("|"):
            i += 1
        if not lines[i].endswith("\n"):
            lines[i] += "\n"
        lines.insert(i + 1, row)
    with open(p, "w", encoding="utf-8") as fh:
        fh.write("".join(lines))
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


def check(work):
    text = todo_text(work)
    tb = todo_table(text) if text is not None else None
    rows = tb["rows"] if tb else []
    out = []
    w0 = []
    if text is None:
        w0.append(f"work folder not found: {os.path.join(work, TODO_FILE)}")
    elif tb is None and re.search(r"^\|\s*todo\.\d+\s*\|", text, re.M):
        w0.append(f"{TODO_FILE} has todo rows but no '{' | '.join(TODO_HEADER)}' table header")
    out.append(("W0", True, "the work folder and its skills-todo table were really read "
                            "(a gate that reads nothing never passes)", w0))
    w1 = [f"{r['id']}: {r['skill']}: {r['what'][:60]}" for r in rows
          if r["status"] == "open" and not FILED.search(r["smallest fix"])]
    out.append(("W1", True, "no skill-todo line from a run is open and unfiled: fix it (with a planted fault in "
                            "that skill's test), mark it 'not fixing: <why>', or let improve-loop file it "
                            "('-> #<n>') before the next slice", w1))
    w2 = []
    for r in rows:
        if r["status"].startswith("fixed: "):
            name = r["status"][len("fixed: "):].strip()
            skill = MOVED_SKILLS.get(r["skill"], r["skill"])
            if skill not in LINE_SKILLS + OWNED_ELSEWHERE or not fault_in_test(skill, name):
                w2.append(f"{r['id']}: fault '{name}' is not in a test of {r['skill']}")
    out.append(("W2", True, "a 'fixed: <fault>' line names a planted fault that is in that skill's test", w2))
    w3 = [f"{r['id']}: '{r['status']}'" for r in rows
          if r["status"] != "open" and not r["status"].startswith("fixed: ")
          and not (r["status"].startswith("not fixing: ") and len(r["status"].split()) >= 5)]
    out.append(("W3", True, "every status is open, 'fixed: <fault name>' or 'not fixing: <why, 3+ words>'", w3))
    w4 = [f"{r['id']}: skill '{r['skill']}'" for r in rows
          if not known_skill(r["skill"]) and r["skill"] not in MOVED_SKILLS]
    w4 += [f"{r['id']}: empty {k}" for r in rows for k in TODO_HEADER if not r[k].strip()]
    ids = [r["id"] for r in rows]
    w4 += [f"{i}: used twice" for i in sorted(set(ids)) if ids.count(i) > 1]
    w4 += [f"line {n}: {len(md.split_row(raw))} cells, want {len(TODO_HEADER)} (write a | inside a cell as \\|)"
           for n, raw in (tb["bad"] if tb else [])]
    out.append(("W4", True, "every line has the fixed shape: id, slice, skill (a line skill, write-prd, or "
                            "prompt:<saved prompt name>), step, what, smallest fix, status", w4))
    return out


def ran(slice_dir, skills=None, work=None):
    skills = skills or SLICE_SKILLS
    p = os.path.join(slice_dir, WENT_FILE)
    rows = (table(read(p), WENT_HEADER) or []) if os.path.isfile(p) else []
    have = {r["skill"] for r in rows}
    work = work or os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))
    todos = {r["id"] for r in todo_rows(work)}
    bad = [f"{s}: no row in {WENT_FILE}" for s in skills if s not in have]
    bad += [f"{r['skill']}: todo {r['todo']} is not in skills-todo" for r in rows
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
    x = ap.parse_args()
    if x.cmd == "add":
        add(x.work, x.slice, x.skill, x.step, x.what, x.fix)
    elif x.cmd == "none":
        add_went(x.work, x.slice, x.skill, "-", "none")
    elif x.cmd == "check":
        sys.exit(1 if print_checks(check(x.work), x.full) else 0)
    else:
        skills = x.skills.split(",") if x.skills else None
        sys.exit(1 if print_checks(ran(x.slice_dir, skills, x.work), x.full) else 0)


if __name__ == "__main__":
    main()
