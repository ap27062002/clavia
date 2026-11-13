#!/usr/bin/env python3
"""Step 5 of write-back: close the gaps, move the change note to done, add the CHANGES.md line.

    python3 scripts/finish.py <book> <slice-dir> [--inventory <inventory.json>] [--date yyyy-mm-dd] [--root <repo root>]

Refuses, and changes nothing, while write-back.md has a "todo" cell or the book's own check
(write-prd check.py) has a blocking count above 0. Then:
  1. each row in section 3 is set to dropped, reason "fixed: <proof> (<chg id>)", in the scan-gaps
     done/ file that holds it (or done/write-back.json), and scan-gaps join.py rebuilds gaps.json;
  2. the change note moves from changes/open/ to changes/done/ with status agreed;
  3. CHANGES.md gets one line, newest first;
  4. build.py runs again, write-back.md gets status done, and this skill's check.py runs.
"""
import argparse
import datetime
import glob
import os
import re
import subprocess
import sys

from common import (FINISH_WRITES, GAP_SCRIPTS, HERE, TODO, book_check, book_faults, WB_FILE, WB_SECTIONS, find_change, fixed_reason, load_json, md, parse,
                    passed, proof_results, read, save_json, section_rows, slice_proofs, write)
import build  # noqa: E402  (write-prd)


def todo_cells(wb):
    out = []
    for sec in WB_SECTIONS:
        for r in section_rows(wb, sec):
            for k, v in r.items():
                if k != "_line" and v.strip().lower() == TODO:
                    out.append(f"{sec}: line {r['_line']} [{k}]")
    return out


def fill_reasons(wb, chg):
    """Write the reason into each section 3 row that says "finish.py writes it" (start.py put it there)."""
    out, in3 = [], False
    for ln in wb.splitlines(keepends=True):
        if ln.startswith("## "):
            in3 = ln.startswith("## 3. Gaps closed")
        if in3 and ln.startswith("|") and FINISH_WRITES in ln:
            cells = ln.rstrip("\n").split("|")
            # | gap | book id | proof | reason written |
            ln = "|".join(cells[:4] + [f" {fixed_reason(cells[3].strip(), chg)} "] + cells[5:]) + "\n"
        out.append(ln)
    return "".join(out)


def close_gaps(gaps_dir, rows, chg):
    """Write status dropped and the fixed reason into the done/ file that holds each row."""
    done_dir = os.path.join(gaps_dir, "done")
    os.makedirs(done_dir, exist_ok=True)
    want = {r["gap"].strip(): fixed_reason(r["proof"].strip(), chg) for r in rows}
    left = dict(want)
    for path in sorted(glob.glob(os.path.join(done_dir, "*.json"))):
        data = load_json(path)
        lst = data.get("rows", []) if isinstance(data, dict) else data
        hit = False
        for r in lst:
            if r.get("id") in left:
                r["status"], r["reason"] = "dropped", left.pop(r["id"])
                hit = True
        if hit:
            save_json(path, data)
    if left:
        cand = {r["id"]: r for r in load_json(os.path.join(gaps_dir, "candidates.json")).get("rows", [])}
        own = os.path.join(done_dir, "write-back.json")
        data = load_json(own) if os.path.isfile(own) else {"rows": []}
        for gid, reason in left.items():
            row = dict(cand.get(gid, {"id": gid}), status="dropped", reason=reason, found_by="write-back")
            data["rows"].append(row)
        save_json(own, data)
    res = subprocess.run([sys.executable, os.path.join(GAP_SCRIPTS, "join.py"), gaps_dir], capture_output=True, text=True)
    return res.returncode, (res.stdout + res.stderr).strip()


def add_changes_line(book, line):
    p = os.path.join(book, "CHANGES.md")
    lines = read(p).splitlines(keepends=True) if os.path.isfile(p) else \
        ["---\n", "id: book.changes\n", "kind: front\n", "title: Changes\n", "status: draft\n", "---\n", "\n",
         "# Changes\n", "\n", "One line per merged change note, newest first.\n", "\n"]
    h1 = next((i for i, ln in enumerate(lines) if ln.startswith("# ")), len(lines) - 1)
    first = next((i for i in range(h1, len(lines)) if lines[i].startswith("- ")), None)
    if first is None:
        lines.append(line + "\n")
    else:
        lines.insert(first, line + "\n")
    write(p, "".join(lines))


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--inventory")
    ap.add_argument("--date", default=datetime.date.today().isoformat())
    ap.add_argument("--root", default=".", help="the repo root; evidence paths in the book rows' `last run` start here")
    a = ap.parse_args(argv)
    book, sdir = os.path.abspath(a.book), os.path.abspath(a.slice_dir)
    wb_path = os.path.join(sdir, WB_FILE)
    wb = read(wb_path)
    fm = md.front_matter(wb)
    chg = fm.get("change", "")
    todo = todo_cells(wb)
    if todo:
        print(f"refused: {len(todo)} todo cells in write-back.md, first: {todo[:5]}")
        return 1
    inv = load_json(a.inventory) if a.inventory else None
    build.build(book)
    res = book_faults(book, inv)
    bad = {k: r for k, r in res.items() if r["blocking"] and r["items"] and not r.get("skipped")}
    if bad:
        print("refused: the book check has blocking faults")
        book_check.show(bad)
        return 1

    gaps = fm.get("gaps", "none")
    rows3 = section_rows(wb, "3. Gaps closed")
    if rows3 and gaps != "none":
        code, out = close_gaps(gaps, rows3, chg)
        print(out)
        if code:
            print("refused: scan-gaps join.py failed; the change note was not moved")
            return 1
    if FINISH_WRITES in wb:
        wb = fill_reasons(wb, chg)
        write(wb_path, wb)

    where, note = find_change(book, chg)
    if where == "open":
        text = re.sub(r"^status: .*$", "status: agreed", read(note), count=1, flags=re.M)
        dest = os.path.join(book, "changes", "done", os.path.basename(note))
        write(dest, text)
        os.remove(note)
        note = dest
        title = md.front_matter(text).get("title", chg)
        ok = ", ".join(passed(proof_results(slice_proofs(parse(book), book, sdir), a.root))) or "none"
        add_changes_line(book, f"- {a.date}: {title} ({chg}). Slice {fm.get('slice')}. Proofs passed: {ok}.")
        print(f"moved the change note to {dest} and added a line to CHANGES.md")
    elif where == "done":
        print(f"the change note is already in changes/done/ ({note})")
    else:
        print(f"refused: no change note {chg}")
        return 1

    build.build(book)
    write(wb_path, re.sub(r"^status: .*$", "status: done", read(wb_path), count=1, flags=re.M))
    cmd = [sys.executable, os.path.join(HERE, "check.py"), book, sdir, "--root", a.root] + (["--inventory", a.inventory] if a.inventory else [])
    return subprocess.run(cmd).returncode


if __name__ == "__main__":
    sys.exit(main())
