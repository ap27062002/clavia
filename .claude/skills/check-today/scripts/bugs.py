#!/usr/bin/env python3
"""Bugs and features at the start of a slice, and the hunt for similar bugs.

The owner's rules (LINE.md, "One way in for bugs and features"):
- No bug is fixed before we know its class. code: the book is right and the code is wrong.
  book: the book is wrong or says nothing. A book bug first fixes the book through write-prd
  (a change note), says which write-prd step or check should have caught it, and adds a
  lesson (todo.<n> in <book>/data/lessons.json) or a proof so the miss cannot come back.
- A code bug a person reported (source "request") got past every step of the line. It names the
  step that let it through ("missed by <skill>: <why>") and what stops a repeat, like a book bug.
- A book bug, and a code bug a person reported, start a hunt for similar bugs: at least 3 fresh
  finders, each from its own angle, list places where the same kind of miss can hide. At least one
  finder walks the code, not the book. This script merges their lists. A fresh judge confirms or
  rejects each place. Each confirmed place becomes a gap row and a proof or skill-todo line, and,
  where the book is wrong there, a book change (or a question). The slice is not done until the list is closed.
- A bug the line caught itself (a failed proof, a gap row, a step that saw a wrong build) starts
  no hunt: the line already worked, and write-back (S9) turns it into a check, a proof or a rule.
- A feature slice starts only after its rows are in the book (write-prd's way for a feature).

    python3 scripts/bugs.py merge <slice-dir> --bug <bug id>
    python3 scripts/bugs.py check <slice-dir> --book <book> [--stage start|closed] [--full]

The gap rows, proof rows and lessons are read from <book>/data/ (write-prd's data.py).

--stage start (default): what S2 (decide-cases) needs before it may run.
--stage closed: also every similar-misses list is closed (write-back S9 and review-pack S10).
Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import data  # noqa: E402  (write-prd: the one reader of <book>/data/)
import md  # noqa: E402  (write-prd)
import proofs_page  # noqa: E402  (write-prd: the proof rows by id)
from parse import parse  # noqa: E402  (write-prd)

sys.path.append(HERE)
from skills_todo import todo_rows  # noqa: E402

BUGS_FILE = "bugs.md"
BUGS_HEADER = ["id", "step", "what", "source", "class", "why missed", "book change", "stop repeat"]
CLASSES = {"code": "the book is right, the code is wrong", "book": "the book is wrong or says nothing"}
SLICE_KINDS = ("bug", "feature")
SIMILAR_DIR = "similar"
FINDER_HEADER = ["place", "why it may be the same miss"]
SIMILAR_HEADER = ["id", "place", "found by", "why", "result", "evidence", "becomes", "status"]
SIMILAR_STATUSES = ("open", "fixed", "question", "rejected")
MIN_FINDERS = 3
CHECK_ID = re.compile(r"^[A-Z]{1,4}\d{1,3}[a-z]?$")
BOOK_IS_RIGHT = re.compile(r"^book is right: (\S+?)(?:; missed by (.+))?$")
MISSED_BY = re.compile(r"^([a-z0-9-]+)(?: [^:]+)?: (.+)$")
REPORTED = "request"
CODE_ANGLE = "by code"
WHY_MISSED = re.compile(r"^write-prd (.+?): (.+)$")


def read(p):
    with open(p, encoding="utf-8") as fh:
        return fh.read()


def table(text, header):
    for tb in md.tables(text):
        if tb["header"] == header:
            return tb["rows"]
    return None


def write_prd_names():
    """Names a 'why missed' cell may give: a write-prd card, a way, or a check id."""
    return {os.path.basename(p)[:-3] for p in glob.glob(os.path.join(SKILLS, "write-prd", "agents", "*.md"))}


def why_missed_ok(cell):
    m = WHY_MISSED.match(cell or "")
    if not m or len(m.group(2).split()) < 4:
        return False
    name = m.group(1).strip()
    return (name in write_prd_names() or CHECK_ID.match(name) is not None
            or re.match(r"^Way \d+ step \d+$", name) is not None)


def change_ids(book):
    """Ids of every change note in <book>/changes/open/ and changes/done/."""
    out = set()
    for p in glob.glob(os.path.join(book, "changes", "*", "*.md")):
        i = md.front_matter(read(p)).get("id")
        if i:
            out.add(i)
    return out


FIRST_PASS = "first-book-pass:"


def first_pass_recorded(book):
    """True when CHANGES.md says the book was first written from the code.

    write-prd's way for a feature leaves a change note. The FIRST pass leaves
    none: it writes the whole book at once and records that fact in CHANGES.md
    instead. A feature whose rows came in that way has no note to name, and
    check-today may not write one, so without this F1 could never pass for it.
    """
    txt = read(os.path.join(book, "CHANGES.md"))
    return "first book written from the code" in txt


def f1_items(bc, book, changes):
    """F1's failing items: empty when the feature's rows have a known origin."""
    if bc and bc in changes:
        return []
    if bc.startswith(FIRST_PASS):
        why = bc[len(FIRST_PASS):].strip()
        if len(why.split()) < 3:
            return [f"book_change '{bc}' says {FIRST_PASS} with no why (3 or more words)"]
        if not first_pass_recorded(book):
            return [f"book_change says {FIRST_PASS}, but {book}/CHANGES.md records no first book pass"]
        return []
    return [f"book_change '{bc}' is not a change note in {book}/changes/, "
            f"and does not start with {FIRST_PASS}"]


def book_proof_ids(book):
    """The ids of the book's proof rows. A file data.py refuses counts as none; its own check says why."""
    try:
        return set(proofs_page.read_rows(book))
    except data.DataError:
        return set()


def gap_ids(book):
    """The ids of the book's gap rows, or None when the book has no gap rows file or data.py refuses it."""
    if not os.path.isfile(data.path(book, "gaps")):
        return None
    try:
        return {r["id"] for r in data.load(book, "gaps")}
    except data.DataError:
        return None


def todo_ids(book):
    """The ids of the book's lessons. A file data.py refuses counts as none: skills_todo's W0 says why."""
    try:
        return {r["id"] for r in todo_rows(book)}
    except data.DataError:
        return set()


def line_skill_names():
    """Skill folders a 'missed by' cell may name."""
    return {os.path.basename(os.path.dirname(p)) for p in glob.glob(os.path.join(SKILLS, "*", "SKILL.md"))}


def missed_by_ok(cell):
    m = MISSED_BY.match(cell or "")
    return bool(m) and m.group(1) in line_skill_names() and len(m.group(2).split()) >= 4


def needs_hunt(r):
    """A book bug, or a code bug a person reported: both got past the line."""
    return r["class"] == "book" or (r["class"] == "code" and r["source"].strip() == REPORTED)


def split_parts(cell):
    return [x.strip() for x in (cell or "").split(";") if x.strip()]


# ---- merge ---------------------------------------------------------------------------------

def finder_files(folder):
    return sorted(glob.glob(os.path.join(folder, "finder-*.md")))


def merge(slice_dir, bug):
    """Join the finders' lists into similar-misses.md. Keeps cells already judged for a place."""
    folder = os.path.join(slice_dir, SIMILAR_DIR, bug)
    files = finder_files(folder)
    if not files:
        sys.exit(f"no finder-*.md in {folder}")
    places, kinds, finders = {}, set(), []
    for p in files:
        t = read(p)
        fm = md.front_matter(t)
        finders.append(fm.get("finder", os.path.basename(p)))
        kinds.add(fm.get("kind_of_miss", ""))
        for r in table(t, FINDER_HEADER) or []:
            pl = r["place"].strip()
            if pl:
                e = places.setdefault(pl, {"by": [], "why": []})
                e["by"].append(fm.get("finder", "?"))
                e["why"].append(r["why it may be the same miss"])
    out = os.path.join(folder, "similar-misses.md")
    old = {}
    judge, slice_id = "todo", ""
    if os.path.isfile(out):
        t = read(out)
        judge = md.front_matter(t).get("judge", "todo")
        old = {r["place"]: r for r in table(t, SIMILAR_HEADER) or []}
    slice_id = md.front_matter(read(os.path.join(slice_dir, BUGS_FILE))).get("slice", "") \
        if os.path.isfile(os.path.join(slice_dir, BUGS_FILE)) else ""
    lines = ["---", f"slice: {slice_id}", f"bug: {bug}", f"kind_of_miss: {sorted(kinds)[0] if len(kinds) == 1 else 'todo'}",
             f"finders: [{', '.join(finders)}]", f"judge: {judge}", "---", "",
             f"# Similar misses for {bug}", "",
             "<!-- Made by bugs.py merge from the finder files. The judge fills result and evidence.",
             "     result: confirmed, or rejected: <why>. status: open, fixed, question or rejected.",
             "     becomes (confirmed): chg.<id> or q.<id>; gap: <gap id> or gap: none: <why>; proof.<id> or todo.<n>. -->",
             "", "| " + " | ".join(SIMILAR_HEADER) + " |", "|" + "---|" * len(SIMILAR_HEADER)]
    for n, (pl, e) in enumerate(sorted(places.items()), 1):
        o = old.get(pl, {})
        cells = [f"sm.{n:02d}", pl, ", ".join(e["by"]), " / ".join(w.replace("|", "/") for w in e["why"]),
                 o.get("result", "todo"), o.get("evidence", "todo"), o.get("becomes", "todo"), o.get("status", "open")]
        lines.append("| " + " | ".join(cells) + " |")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"{out}: {len(places)} places from {len(files)} finders")


# ---- checks ---------------------------------------------------------------------------------

def run(slice_dir, book, work=None, stage="start"):
    """List of (check id, blocking, what it asks, failing items). `work` is read no more: everything this
    checks besides the slice is in the book's data. It stays so callers that pass it keep working."""
    out = []

    def add(cid, name, items, blocking=True):
        out.append((cid, blocking, name, items))

    tpath = os.path.join(slice_dir, "today.md")
    fm = md.front_matter(read(tpath)) if os.path.isfile(tpath) else {}
    kind = fm.get("slice_kind", "")
    add("B1", "today.md says slice_kind: bug or feature",
        [] if kind in SLICE_KINDS else [f"slice_kind '{kind}'"])
    if kind not in SLICE_KINDS:
        return out
    B = parse(book)
    known = set(B["defs"])
    changes = change_ids(book)

    if kind == "feature":
        bc = fm.get("book_change", "")
        add("F1", "a feature slice names the book change (write-prd's way for a feature) that put its rows "
                  "in the book first, and that change note exists, or says first-book-pass: <why> for rows "
                  "the first book pass wrote (which CHANGES.md records)",
            f1_items(bc, book, changes))
        cpath = os.path.join(slice_dir, "chg.md")
        added = []
        if os.path.isfile(cpath):
            for blk, _ in md.fenced(read(cpath), "change"):
                added += md.as_list(blk.get("added", ""))
        add("F2", "a feature slice adds no rows in chg.md: every row it needs is in the book already "
                  "(add it through write-prd first)", [f"{i}: added by chg.md, not in the book yet" for i in added])
        return out

    # a bug slice
    bpath = os.path.join(slice_dir, BUGS_FILE)
    rows = table(read(bpath), BUGS_HEADER) if os.path.isfile(bpath) else None
    b2 = []
    if rows is None:
        b2.append(f"no {BUGS_FILE} with header | {' | '.join(BUGS_HEADER)} |")
    elif not rows:
        b2.append(f"{BUGS_FILE} has no bug")
    add("B2", f"a bug slice has {BUGS_FILE} with the bugs of the ask, in the shape LINE.md gives", b2)
    rows = rows or []
    add("B3", "every bug has class code (book right, code wrong) or book (book wrong or silent)",
        [f"{r['id']}: class '{r['class']}'" for r in rows if r["class"] not in CLASSES])
    b4 = []
    for r in rows:
        if r["class"] != "code":
            continue
        m = BOOK_IS_RIGHT.match(r["why missed"])
        if not m:
            b4.append(f"{r['id']}: why missed is not 'book is right: <book id>'")
        elif m.group(1) not in known:
            b4.append(f"{r['id']}: {m.group(1)} is not in the book")
    add("B4", "a code bug names the book row that is right: 'book is right: <book id>'", b4)
    book_rows = [r for r in rows if r["class"] == "book"]
    reported_code = [r for r in rows if r["class"] == "code" and needs_hunt(r)]
    add("B5", "a book bug says which write-prd step, card or check should have caught it, and why "
              "('write-prd <card | Way n step m | check id>: <why, 4+ words>')",
        [f"{r['id']}: '{r['why missed']}'" for r in book_rows if not why_missed_ok(r["why missed"])])
    add("B6", "a book bug names the change note that fixed the book first, and it exists in <book>/changes/",
        [f"{r['id']}: '{r['book change']}'" for r in book_rows if r["book change"] not in changes])
    todos = todo_ids(book)
    proofs = book_proof_ids(book)
    add("B7", "a book bug names what stops the miss coming back: a todo.<n> in the book's "
              "data/lessons.json, or a proof.<id> in its data/proofs.json",
        [f"{r['id']}: '{r['stop repeat']}'" for r in book_rows
         if r["stop repeat"] not in todos and r["stop repeat"] not in proofs])
    b8 = []
    for r in reported_code:
        m = BOOK_IS_RIGHT.match(r["why missed"])
        if m and not missed_by_ok(m.group(2)):
            b8.append(f"{r['id']}: no 'missed by <skill> [card or check]: <why, 4+ words>' after the book row")
        if r["stop repeat"] not in todos and r["stop repeat"] not in proofs:
            b8.append(f"{r['id']}: stop repeat '{r['stop repeat']}' is no todo.<n> or proof.<id>")
    add("B8", "a code bug a person reported says which line step let it through "
              "('book is right: <book id>; missed by <skill>: <why>') and names what stops a repeat "
              "(a todo.<n> or a proof.<id>)", b8)

    # similar bugs, one folder per book bug and per code bug a person reported
    m1, m2, m3, m4, m5, m6 = [], [], [], [], [], []
    gaps = gap_ids(book)
    for r in [r for r in rows if needs_hunt(r)]:
        bug = r["id"]
        folder = os.path.join(slice_dir, SIMILAR_DIR, bug)
        files = finder_files(folder)
        names, angles, kinds, places = set(), set(), set(), []
        for p in files:
            t = read(p)
            ffm = md.front_matter(t)
            names.add(ffm.get("finder", ""))
            angles.add(ffm.get("angle", "").strip().lower())
            kinds.add(ffm.get("kind_of_miss", "").strip())
            for fr in table(t, FINDER_HEADER) or []:
                if fr["place"].strip():
                    places.append(fr["place"].strip())
                    if fr["place"].strip() not in known:
                        m5.append(f"{bug}: {os.path.basename(p)} names {fr['place']}, not a book id")
        names.discard("")
        angles.discard("")
        if files and CODE_ANGLE not in angles:
            m6.append(f"{bug}: no finder with angle '{CODE_ANGLE}'")
        if len(names) < MIN_FINDERS:
            m1.append(f"{bug}: {len(names)} finders (need {MIN_FINDERS}, each a fresh agent)")
        if len(angles) < MIN_FINDERS:
            m1.append(f"{bug}: {len(angles)} angles (need {MIN_FINDERS}: by thing, by link kind, by step kind ...)")
        if len(kinds) != 1 or len(next(iter(kinds), "").split()) < 4:
            m1.append(f"{bug}: kind_of_miss must be one plain line (4+ words), the same in every finder file")
        spath = os.path.join(folder, "similar-misses.md")
        if not os.path.isfile(spath):
            m2.append(f"{bug}: no similar-misses.md (run bugs.py merge)")
            continue
        st = read(spath)
        sfm = md.front_matter(st)
        srows = table(st, SIMILAR_HEADER)
        if srows is None:
            m2.append(f"{bug}: similar-misses.md has no table | {' | '.join(SIMILAR_HEADER)} |")
            continue
        listed = [s["place"] for s in srows]
        for pl in sorted(set(places) - set(listed)):
            m2.append(f"{bug}: {pl} is in a finder list, not in similar-misses.md")
        for pl in sorted(set(listed) - set(places)):
            m2.append(f"{bug}: {pl} is in similar-misses.md, in no finder list")
        for pl in sorted({p for p in listed if listed.count(p) > 1}):
            m2.append(f"{bug}: {pl} listed twice")
        judge = sfm.get("judge", "")
        if not judge or judge == "todo":
            m3.append(f"{bug}: no judge")
        elif judge in names or judge == fm.get("reader"):
            m3.append(f"{bug}: judge {judge} is a finder or the reader")
        for s in srows:
            res = s["result"]
            if res != "confirmed" and not (res.startswith("rejected: ") and len(res.split()) >= 4):
                m3.append(f"{bug} {s['id']}: result '{res}' (confirmed, or rejected: <why, 3+ words>)")
            elif s["evidence"] in ("", "todo"):
                m3.append(f"{bug} {s['id']}: no evidence")
            if stage != "closed":
                continue
            status = s["status"]
            if status not in SIMILAR_STATUSES or status == "open":
                m4.append(f"{bug} {s['id']}: status '{status}'")
            elif res.startswith("rejected") != (status == "rejected"):
                m4.append(f"{bug} {s['id']}: result {res.split(':')[0]} with status {status}")
            elif status == "question":
                if not any(p in known and p.startswith("q.") for p in split_parts(s["becomes"])):
                    m4.append(f"{bug} {s['id']}: status question names no q.<id> in the book")
            elif status == "fixed":
                parts = split_parts(s["becomes"])
                if r["class"] == "book" and not any(p in changes for p in parts):
                    m4.append(f"{bug} {s['id']}: names no change note that exists")
                gp = [p[4:].strip() for p in parts if p.startswith("gap:")]
                if not gp:
                    m4.append(f"{bug} {s['id']}: names no 'gap: <id>' or 'gap: none: <why>'")
                elif not gp[0].startswith("none: ") and (gaps is None or gp[0] not in gaps):
                    m4.append(f"{bug} {s['id']}: gap {gp[0]} is not in {data.path(book, 'gaps')}")
                if not any(p in todos or p in proofs for p in parts):
                    m4.append(f"{bug} {s['id']}: names no proof or lesson (todo.<n>) in the book's data")
    add("M1", f"every book bug, and every code bug a person reported, has at least {MIN_FINDERS} fresh "
              "finders, each from its own angle, with one plain line for the kind of miss", m1)
    add("M2", "similar-misses.md holds every place the finders listed, once, and nothing else", m2)
    add("M3", "a fresh judge (not a finder, not the reader) confirmed or rejected every place, with evidence", m3)
    if stage == "closed":
        add("M4", "every similar miss is closed: fixed (gap row, proof or todo, and for a book bug a "
                  "change note), a question in the book, or rejected with a reason", m4)
    add("M5", "every place a finder lists is a book id", m5)
    add("M6", f"every hunt has a finder with angle '{CODE_ANGLE}': it walks the code roots, not the book", m6)
    return out


def counts(slice_dir):
    """Numbers for review-pack: bugs by class, similar misses by status."""
    c = {"code": 0, "book": 0, "similar": 0, "fixed": 0, "question": 0, "rejected": 0, "open": 0}
    bpath = os.path.join(slice_dir, BUGS_FILE)
    rows = (table(read(bpath), BUGS_HEADER) or []) if os.path.isfile(bpath) else []
    for r in rows:
        if r["class"] in c:
            c[r["class"]] += 1
    for p in glob.glob(os.path.join(slice_dir, SIMILAR_DIR, "*", "similar-misses.md")):
        for s in table(read(p), SIMILAR_HEADER) or []:
            c["similar"] += 1
            c[s["status"] if s["status"] in c else "open"] += 1
    return c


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
    m = sub.add_parser("merge")
    m.add_argument("slice_dir")
    m.add_argument("--bug", required=True)
    c = sub.add_parser("check")
    c.add_argument("slice_dir")
    c.add_argument("--book", required=True)
    c.add_argument("--work", help="read no more; kept so old commands still run")
    c.add_argument("--stage", choices=("start", "closed"), default="start")
    c.add_argument("--full", action="store_true")
    a = ap.parse_args()
    if a.cmd == "merge":
        merge(a.slice_dir, a.bug)
        return
    sys.exit(1 if print_checks(run(a.slice_dir, a.book, a.work, a.stage), a.full) else 0)


if __name__ == "__main__":
    main()
