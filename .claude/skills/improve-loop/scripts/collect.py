#!/usr/bin/env python3
"""Stage 1 (gather): list every open line a loop run left behind, in one flat shape.

Reads:
  - <book>/data/lessons.json, through write-prd's data.py: every row with status "open" or "filed"
    (a "fixed" or "not fixing" row is closed; this script never re-opens it). A filed row keeps its
    issue as " -> #<n>" at the end of fix_hint, so triage.py's remainder never counts it again.
  - every <work>/pilots/*.md file's "what went wrong" / "problems found" style section
    (a markdown table under a heading matching WENT_WRONG_HEADING, or a numbered list of
    bold-titled items under one of those headings)

Each row becomes one evidence dict: {id, source, where, what, fix_hint}. `where` is the file
and section/row id it came from, so a GitHub issue can always point back at real evidence --
never a claim with nothing behind it. A lesson keeps its id, todo.<n>, which dedupe.py matches
in old issue bodies.

    python3 collect.py --book <book> --work <work> --pilots <work>/pilots > evidence.json

A row this script cannot turn into {where, what} (an empty field, a heading with no table or
list under it) is skipped and counted in "skipped", never silently merged into a neighbour.

data.py refuses a lessons file with a row that does not fit the one shape, or with one id twice
(#800's incident: two branches each added a row under the same id, and one was lost). Then no
lesson is read, the reason is in "refused", and this script exits 1. It never fixes the file.

A lesson written to the old page, <work>/notes/skills-todo.md, is never read: a table row
(`| todo.<n> | ...`) or a prose bullet that marks itself open is listed by line in
"old_page_lines", so it is moved into data/lessons.json, never lost in silence (#800, #835).

With --prs, it also reads the app repo's merged pull requests (a `gh pr list --json
number,title,body,url,author,files,additions,deletions` file). Each PR that says the book
MISSED its work becomes one row `pr.<number>`, read by pr_answer.py. A PR that says "found",
or one from a bot or one that changes only the skills copy, makes no row. The output's "prs"
part counts every PR and lists the ones that break the PR rule: no answer at all, or "missed"
with no system fix named. Those are reported, never guessed into a row.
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
import md  # noqa: E402
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
import settings  # noqa: E402
sys.path.insert(0, HERE)
import pr_answer  # noqa: E402
sys.path.append(os.path.join(SKILLS, "check-today", "scripts"))
from skills_todo import WENT_FILE, WENT_HEADER, table  # noqa: E402  (a slice's went-wrong.md)
import data  # noqa: E402  (write-prd: the one reader of <book>/data/lessons.json)

OLD_PAGE = os.path.join("notes", "skills-todo.md")


def _folder_default(name):
    folder = settings.load().folder(name)
    return str(folder) if folder else name

WENT_WRONG_HEADING = re.compile(
    r"^#+\s*(what went wrong|problems found|what the pilot found)", re.I
)
BOLD_ITEM = re.compile(
    r"^\d+\.\s+\*\*(?P<title>[^*]+)\*\*[:.]?\s*(?P<rest>.*?)(?=\n\d+\.\s+\*\*|\Z)",
    re.M | re.S,
)


def read(p):
    with open(p, encoding="utf-8") as fh:
        return fh.read()


OLD_ROW_RE = re.compile(r"^\|\s*(todo\.\d+)\s*\|")
BULLET_RE = re.compile(r"^-\s")
BULLET_OPEN_MARK_RE = re.compile(r"\|\s*open\b|(?<![A-Za-z])OPEN:")
CLOSED_MARK_RE = re.compile(r"\bDONE\b|\bfixed:|\bnot fixing:", re.I)


def from_lessons(book):
    """(rows, all_ids, refused). `all_ids` is every lesson id, open or closed. `refused` holds data.py's
    reason when the file has a row that does not fit or one id twice: then no row is read."""
    try:
        lessons = data.load(book, "lessons")
    except data.DataError as e:
        return [], set(), [str(e)]
    rows = []
    for r in lessons:
        if r["status"] not in ("open", "filed"):
            continue
        fix = r["smallest_fix"]
        if r["status"] == "filed":
            fix = f"{fix} -> #{r['issue']}".strip()
        rows.append({
            "id": r["id"],
            "source": "lessons.json",
            "where": f"data/lessons.json#{r['id']} ({r['skill']}/{r['step']}, {', '.join(r['evidence']) or 'no evidence'})",
            "what": r["what"],
            "fix_hint": fix,
        })
    return rows, {r["id"] for r in lessons}, []


def old_page_lines(work):
    """Lesson lines still on the old page, <work>/notes/skills-todo.md, that no script reads any more: a
    `| todo.<n> |` row that is not closed, and a prose bullet that marks itself open."""
    p = os.path.join(work, OLD_PAGE)
    if not os.path.isfile(p):
        return []
    out = []
    for i, line in enumerate(read(p).splitlines(), start=1):
        if CLOSED_MARK_RE.search(line):
            continue
        if OLD_ROW_RE.match(line) or (BULLET_RE.match(line) and BULLET_OPEN_MARK_RE.search(line)):
            out.append(f"{OLD_PAGE}:{i}: {line.strip()}")
    return out


def missing_own_lines(slice_dir, all_ids):
    """The todo ids this run's went-wrong.md names that the gather did not read. A run that wrote
    nothing wrong still has a went-wrong.md, with todo 'none'."""
    p = os.path.join(slice_dir, WENT_FILE)
    if not os.path.isfile(p):
        return [f"no {WENT_FILE} in {slice_dir}"]
    rows = table(read(p), WENT_HEADER)
    if rows is None:
        return [f"{p} has no '| {' | '.join(WENT_HEADER)} |' table"]
    return [r["todo"] for r in rows if r["todo"] != "none" and r["todo"] not in all_ids]


def _section_text(text, heading_pat):
    """Every chunk of text starting at a heading the pattern matches, up to the next heading
    of the same or higher level."""
    lines = text.splitlines()
    out = []
    i = 0
    while i < len(lines):
        if heading_pat.match(lines[i]):
            level = len(re.match(r"^#+", lines[i]).group(0))
            j = i + 1
            while j < len(lines) and not re.match(rf"^#{{1,{level}}}\s", lines[j]):
                j += 1
            out.append("\n".join(lines[i:j]))
            i = j
        else:
            i += 1
    return out


def from_pilot(path):
    text = read(path)
    name = os.path.basename(path)
    rows = []
    n = 0
    for section in _section_text(text, WENT_WRONG_HEADING):
        heading = section.splitlines()[0].strip("# ").strip()
        tbs = md.tables(section)
        found_table = False
        for tb in tbs:
            found_table = True
            for r in tb["rows"]:
                n += 1
                what = r.get("what") or r.get("what went wrong") or next(iter(r.values()), "")
                fix = r.get("smallest fix") or r.get("fix") or ""
                status = (r.get("status") or "").strip()
                rows.append({
                    "id": f"{name}:{heading}:{n}",
                    "source": name,
                    "where": f"{path}#{heading} (row {n})",
                    "what": what,
                    "fix_hint": fix,
                    "status": status,
                })
        if not found_table:
            # a numbered list of bold-titled findings (e.g. smart-list.md's "Problems found")
            for m in BOLD_ITEM.finditer(section):
                n += 1
                rest = " ".join(m.group("rest").split())
                rows.append({
                    "id": f"{name}:{heading}:{n}",
                    "source": name,
                    "where": f"{path}#{heading} (item {n})",
                    "what": f"{m.group('title').strip()}: {rest}",
                    "fix_hint": "",
                    "status": "",
                })
    return rows


def from_pilots(pilots_dir):
    rows = []
    for p in sorted(glob.glob(os.path.join(pilots_dir, "*.md"))):
        rows.extend(from_pilot(p))
    return rows


def from_prs(prs_path):
    """(rows, summary) from a `gh pr list --json ...` file of merged PRs."""
    with open(prs_path, encoding="utf-8") as fh:
        prs = json.load(fh)
    rows = []
    summary = {"read": len(prs), "skipped": [], "found": [], "missed": [], "no_answer": [],
               "missed_no_fix": []}
    for pr in prs:
        n = pr.get("number")
        files = [f.get("path", "") if isinstance(f, dict) else str(f) for f in pr.get("files") or []]
        author = (pr.get("author") or {}).get("login", "")
        why = pr_answer.skip_reason(author, files, pr.get("headRefName", ""))
        if why:
            summary["skipped"].append({"number": n, "why": why})
            continue
        r = pr_answer.read_answer(pr.get("body") or "")
        if r["answer"] == "found":
            summary["found"].append(n)
            continue
        if r["answer"] != "missed":
            summary["no_answer"].append(n)
            continue
        summary["missed"].append(n)
        if not r["system_fix"]:
            summary["missed_no_fix"].append(n)
        shown = ", ".join(files[:5]) + (f" (+{len(files) - 5} more)" if len(files) > 5 else "")
        rows.append({
            "id": f"pr.{n}",
            "source": "merged-pr",
            "where": f"{pr.get('url') or '#' + str(n)} +{pr.get('additions', 0)}/-{pr.get('deletions', 0)}: {shown}",
            "what": f"{pr.get('title', '').strip()}: {r['text']}",
            "fix_hint": ", ".join(r["system_fix"]),
            "status": "open",
        })
    return rows, summary


def collect(book, work, pilots_dir, prs_path=None, slice_dir=None):
    todo_rows, all_ids, refused = from_lessons(book)
    rows = todo_rows + from_pilots(pilots_dir)
    pr_summary = None
    if prs_path:
        pr_rows, pr_summary = from_prs(prs_path)
        rows += pr_rows
    kept, skipped = [], []
    for r in rows:
        if str(r.get("what", "")).strip() and str(r.get("where", "")).strip():
            kept.append(r)
        else:
            skipped.append(r.get("id", "?"))
    out = {"rows": kept, "skipped": skipped, "refused": refused,
           "missing_own_lines": missing_own_lines(slice_dir, all_ids) if slice_dir else [],
           "old_page_lines": old_page_lines(work)}
    if pr_summary is not None:
        out["prs"] = pr_summary
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--book", default=None, help="the book folder; default: folders.book of the app's settings")
    ap.add_argument("--work", default=None, help="the work folder; default: folders.work of the app's settings")
    ap.add_argument("--pilots", default=None, help="default: <work>/pilots")
    ap.add_argument("--prs", help="a `gh pr list --json ...` file of merged pull requests")
    ap.add_argument("--slice", help="this run's slice folder; every todo id its went-wrong.md names must be read")
    args = ap.parse_args()
    book = args.book or _folder_default("book")
    work = args.work or _folder_default("work")
    out = collect(book, work, args.pilots or os.path.join(work, "pilots"), args.prs, args.slice)
    print(json.dumps(out, indent=2))
    if out["refused"] or out["missing_own_lines"]:
        sys.exit("refused: " + "; ".join(out["refused"] + [f"not read: {x}" for x in out["missing_own_lines"]]))


if __name__ == "__main__":
    main()
