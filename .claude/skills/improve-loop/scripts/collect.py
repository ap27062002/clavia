#!/usr/bin/env python3
"""Stage 1 (gather): list every open line a loop run left behind, in one flat shape.

Reads:
  - <work>/notes/skills-todo.md, "## From line runs" table, every row with status "open"
    (a "fixed: ..." or "not fixing: ..." row is closed; this script never re-opens it)
  - every <work>/pilots/*.md file's "what went wrong" / "problems found" style section
    (a markdown table under a heading matching WENT_WRONG_HEADING, or a numbered list of
    bold-titled items under one of those headings)

Each row becomes one evidence dict: {id, source, where, what, fix_hint}. `where` is the file
and section/row id it came from, so a GitHub issue can always point back at real evidence --
never a claim with nothing behind it.

    python3 collect.py --work <work> --pilots <work>/pilots > evidence.json

A row this script cannot turn into {where, what} (an empty cell, a heading with no table or
list under it) is skipped and counted in "skipped", never silently merged into a neighbour.

Two branches can both append a follow-up row to `notes/skills-todo.md` with the same
hand-numbered id, or a row can land below the wrong heading with no header/divider above it.
Either way nothing used to say so (#800's incident: 8 rows lost twice, found only because the
collected count came up short). This script now reports both instead of silently losing one
side of a collision or missing a row outside its table: "duplicate_ids" and "orphan_rows" in
its output. It never fixes either on its own. `check-today/scripts/skills_todo.py add` makes each
new id from the line's own words, so two branches that add different lines no longer pick the same id.

A run can also write a follow-up as a plain prose bullet ("- skill | step | what | fix |
open, ...") instead of a table row -- the table-matching above already finds a table under any
heading (it matches by column shape, not heading text, so #835's main claim -- "one hard-coded
heading" -- no longer holds), but a bullet is not a table row at all and was never read by
either path (#835's real remainder: a loop run writes a finding in prose, in good faith, and
nothing reads it again). This script does not try to parse a bullet's free-form text into
{what, fix_hint} -- the shapes vary too much across runs to do that without guessing -- but it
does report one, by line, in "unstructured_open_lines", the same "report, never silently lose"
rule as duplicate_ids and orphan_rows. A person turns one into a real row by hand; a bullet
whose own text marks it already closed ("DONE", "fixed: ...") is left out, same as a closed
table row.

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
from skills_todo import TODO_HEADER, WENT_FILE, WENT_HEADER, table  # noqa: E402  (the one row shape)


def _work_default():
    folder = settings.load().folder("work")
    return str(folder) if folder else "work"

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


ORPHAN_ROW_RE = re.compile(r"^\|\s*([a-z][\w-]*\.\d+)\s*\|")
BULLET_RE = re.compile(r"^-\s")
BULLET_OPEN_MARK_RE = re.compile(r"\|\s*open\b|(?<![A-Za-z])OPEN:")
BULLET_CLOSED_MARK_RE = re.compile(r"\bDONE\b|\bfixed:|\bnot fixing:", re.I)


def from_skills_todo(work):
    """Returns (rows, all_ids, refused_tables, duplicate_ids, orphan_rows, unstructured_open_lines).
    `all_ids` is every row id read, open or closed. `refused_tables` is every table whose header is
    not TODO_HEADER: its rows are not read, so it is reported, never dropped (#19). `duplicate_ids` are
    ids that appear on more than one row of the recognized table -- the second row shadows the
    first wherever anything downstream keys evidence by id (`triage.by_id`), so a silent
    collision must be visible here first. `orphan_rows` are table-row-shaped lines that sit
    outside any table this script recognizes -- a row pasted under the wrong heading, with no
    header/divider line above it, which `md.tables()` never sees at all (#800). The table match
    above is by column shape (TODO_HEADER), not by which markdown heading a table sits under, so
    a run writing to a second, differently-worded heading is already collected the same way --
    #835's main claim no longer holds. `unstructured_open_lines` is a different, real shape of
    the same problem: a plain prose bullet, never a table row at all, that marks itself open
    (`| open`/`OPEN:`) and does not also mark itself closed. Reported by line, never parsed into
    a structured row -- the prose shapes vary too much across runs to guess {what, fix_hint}
    reliably (#835)."""
    p = os.path.join(work, "notes", "skills-todo.md")
    if not os.path.isfile(p):
        return [], set(), [], [], [], []
    text = read(p)
    rows = []
    seen_ids = set()
    duplicate_ids = []
    refused_tables = []
    consumed_lines = set()
    for tb in md.tables(text):
        consumed_lines.update({tb["line"], tb["line"] + 1} | {r["_line"] for r in tb["rows"]})
        if tb["header"] != TODO_HEADER:
            refused_tables.append(f"notes/skills-todo.md:{tb['line']}: header '| {' | '.join(tb['header'])} |' "
                                  f"is not '| {' | '.join(TODO_HEADER)} |'; its {len(tb['rows'])} rows were not read")
            continue
        for r in tb["rows"]:
            rid = r["id"]
            if rid in seen_ids:
                duplicate_ids.append(rid)
            seen_ids.add(rid)
            if r.get("status") != "open":
                continue
            rows.append({
                "id": rid,
                "source": "skills-todo.md",
                "where": f"notes/skills-todo.md#{rid} ({r['skill']}/{r['step']}, slice {r['slice']})",
                "what": r["what"],
                "fix_hint": r["smallest fix"],
            })

    orphan_rows = []
    unstructured_open_lines = []
    for i, line in enumerate(text.splitlines(), start=1):
        if i in consumed_lines:
            continue
        m = ORPHAN_ROW_RE.match(line)
        if m:
            orphan_rows.append(f"notes/skills-todo.md:{i} (row for {m.group(1)} outside its table): {line.strip()}")
            continue
        if (BULLET_RE.match(line) and BULLET_OPEN_MARK_RE.search(line)
                and not BULLET_CLOSED_MARK_RE.search(line)):
            unstructured_open_lines.append(f"notes/skills-todo.md:{i}: {line.strip()}")
    return rows, seen_ids, refused_tables, duplicate_ids, orphan_rows, unstructured_open_lines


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


def collect(work, pilots_dir, prs_path=None, slice_dir=None):
    todo_rows, all_ids, refused_tables, duplicate_ids, orphan_rows, unstructured_open_lines = from_skills_todo(work)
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
    out = {"rows": kept, "skipped": skipped, "refused_tables": refused_tables,
           "missing_own_lines": missing_own_lines(slice_dir, all_ids) if slice_dir else [],
           "duplicate_ids": duplicate_ids, "orphan_rows": orphan_rows,
           "unstructured_open_lines": unstructured_open_lines}
    if pr_summary is not None:
        out["prs"] = pr_summary
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--work", default=_work_default())
    ap.add_argument("--pilots", default=os.path.join(_work_default(), "pilots"))
    ap.add_argument("--prs", help="a `gh pr list --json ...` file of merged pull requests")
    ap.add_argument("--slice", help="this run's slice folder; every todo id its went-wrong.md names must be read")
    args = ap.parse_args()
    out = collect(args.work, args.pilots, args.prs, args.slice)
    print(json.dumps(out, indent=2))
    if out["refused_tables"] or out["missing_own_lines"]:
        sys.exit("refused: " + "; ".join(out["refused_tables"] + [f"not read: {x}" for x in out["missing_own_lines"]]))


if __name__ == "__main__":
    main()
