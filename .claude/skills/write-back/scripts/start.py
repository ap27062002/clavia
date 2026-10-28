#!/usr/bin/env python3
"""Step 1 of write-back: open the change note and list the work.

    python3 scripts/start.py <book> <slice-dir> [--gaps <gaps-dir>] [--as-built <as-built-book>]
                             [--test-run <results.json>]

Reads the slice's chg.md, proof-results.md and bugs.md, and the book.
With --test-run and no proof-results.md (dev-loop's short path), it first writes proof-results.md
from run_tests.py's results.json: one row per proof of proof.md, from the test rows of its rules.
Writes:
  <book>/changes/open/<chg id>.md     the slice's chg.md, plus one "changed" row per rule a passed proof names
  <slice-dir>/write-back.md           the work list: rules to move to today, bugs, gaps to close, folders
  <slice-dir>/write-back-start.json   the proof and rule ids and statuses at start (check.py reads it)
It never overwrites a change note or a write-back.md that already exists.
"""
import argparse
import datetime
import os
import re
import sys

from common import (CHG_FILE, FINISH_WRITES, RESULTS_FILE, START_FILE, TODO, WB_FILE, cell, change_block, find_change,
                    fully_proven, gap_rows, load_json, made_up_run, parse, passed, book_proofs, proof_map, proof_results,
                    read, row_info, save_json, slice_bugs, slice_proofs, work_dir, write, md)

sys.path.append(os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__)))),
                             "check-today", "scripts"))
import skill_version  # noqa: E402  (check-today: the one home of the stamp)

MADE_UP_NOW = "not moved: made up run"

NOTE_HEADINGS = ["## 1. Why", "## 2. Rows", "## 3. New and changed rows in full"]


def full_note(chg_text, chg_id, B):
    """A change note in write-prd's shape. chg.md may hold only front matter and the change block (LINE.md);
    then the note is made around it: title, why, and a rows table from the block's lists."""
    if all(h in chg_text for h in NOTE_HEADINGS):
        return chg_text
    fm = md.front_matter(chg_text)
    blk = change_block(chg_text)
    title = fm.get("title") or blk.get("why") or chg_id
    raw = re.search(r"```change\n.*?```", chg_text, re.S).group(0)
    rows = []
    for kind in ("added", "changed", "removed"):
        for i in blk.get(kind, []):
            page = row_info(B, i)[1] or (B["defs"].get(i) or ["new"])[0]
            rows.append(f"| {i} | {kind} | {page} | {kind} by {chg_id} |")
    keys = "".join(f"{k}: {v}\n" for k, v in fm.items() if k not in ("id", "kind", "title", "status"))
    return (f"---\nid: {chg_id}\nkind: change\ntitle: {title}\n{keys}status: open\n---\n\n# {title}\n\n"
            f"## 1. Why\n{blk.get('why') or title}\n\n## 2. Rows\n| id | added, changed or removed | page | what |\n"
            f"|---|---|---|---|\n" + "\n".join(rows) + f"\n\n## 3. New and changed rows in full\n\n{raw}\n")


def results_from_test_run(slice_dir, results_path):
    """proof-results.md text from run_tests.py's results.json. Each test row names its rule.
    A proof passes when every test row of its rules passed, and fails when one failed. It is not-run
    when it has no test row, or a row stopped with an error before it checked anything."""
    rows = load_json(results_path).get("results", [])
    name = os.path.basename(slice_dir)
    out = [f"---\nid: proof-results.{name.replace('slice.', '', 1)}\nkind: proof-results\nslice: {name}\n"
           f"made_from: {results_path}\n---\n", f"# Proof results: {name}\n", "## 2. Results",
           "| proof | result | evidence | bug |", "|---|---|---|---|"]
    for pid, rules in sorted(slice_proofs(slice_dir).items()):
        mine = [r for r in rows if r.get("rule") in rules]
        statuses = {r.get("status") for r in mine}
        result = "fail" if "fail" in statuses else "pass" if statuses == {"pass"} else "not-run"
        evidence = ", ".join(f"{r['id']} {r.get('status')}" for r in mine) or f"no test row for {', '.join(rules)}"
        why = next((r.get("why") for r in mine if r.get("status") == "fail"), "")
        bug = f"bug: bug.{pid.split('.', 1)[1]}: {why}" if result == "fail" else "none"
        out.append(f"| {pid} | {result} | {cell('results.json: ' + evidence)} | {cell(bug)} |")
    return "\n".join(out) + "\n"


def rules_to_flip(proofs, results):
    """(row id, proof id) for each rule, ripple or part-way row whose every proof that ran passed. One row each."""
    return sorted((rid, pids[0]) for rid, pids in fully_proven(proofs, results).items())


def note_text(chg_text, chg_id, flips, B):
    """chg.md as a full note, with the flip rows added to section 2 and to the change block's changed list."""
    t = re.sub(r"^status: .*$", "status: open", full_note(chg_text, chg_id, B), count=1, flags=re.M)
    block = change_block(t)
    have = set(block.get("added", []) + block.get("changed", []) + block.get("removed", []))
    new = [(rid, pid) for rid, pid in flips if rid not in have]
    rows = "".join(f"| {rid} | changed | {row_info(B, rid)[1] or 'unknown'} | "
                   f"now runs in code: status today, code source, proof {pid} |\n" for rid, pid in new)
    lines = t.splitlines(keepends=True)
    out, in_rows, done = [], False, False
    for i, ln in enumerate(lines):
        out.append(ln)
        if ln.startswith("## 2. Rows"):
            in_rows = True
        elif in_rows and not done and ln.startswith("|") and (i + 1 == len(lines) or not lines[i + 1].startswith("|")):
            out.append(rows)
            done = True
    t = "".join(out)
    if new:
        changed = block.get("changed", []) + [rid for rid, _ in new]
        t = re.sub(r"(```change\n(?:.*\n)*?)changed: .*\n", lambda m: m.group(1) + f"changed: [{', '.join(changed)}]\n",
                   t, count=1)
    return t


def wb_text(fm, flips, B, bugs, gap_list, folders, made_up=False):
    out = ["---"] + [f"{k}: {v}" for k, v in fm.items()] + ["---", "", f"# Write-back: {fm['slice']}", ""]
    out += ["## 1. Rules now in code", "| rule | proof | was | now | source | page |", "|---|---|---|---|---|---|"]
    for rid, pid in flips:
        status, page, _ = row_info(B, rid)
        if made_up:   # a made-up run never moves a book rule to today (e2e2.12)
            out.append(f"| {rid} | {pid} | {status or 'missing'} | {MADE_UP_NOW} | none: made up run | {page or 'missing'} |")
        else:
            out.append(f"| {rid} | {pid} | {status or 'missing'} | {TODO} | {TODO} | {page or 'missing'} |")
    out += ["", "## 2. Bugs", "| bug | what | becomes | new id | where | test |", "|---|---|---|---|---|---|"]
    for bid, what in sorted(bugs.items()):
        out.append(f"| {bid} | {cell(what)} | {TODO} | {TODO} | {TODO} | {TODO} |")
    out += ["", "## 3. Gaps closed", "| gap | book id | proof | reason written |", "|---|---|---|---|"]
    for g, pid in gap_list:
        out.append(f"| {g['id']} | {g.get('book_id', '')} | {pid} | {FINISH_WRITES} |")
    out += ["", "## 4. Rows re-checked", "| row | changed | result | note |", "|---|---|---|---|", "",
            "## 5. As-built book"]
    if fm["as_built"] == "none":
        out.append("None: no as-built book yet")
    else:
        out += ["| folder | reader run at | owners run | result |", "|---|---|---|---|"]
        out += [f"| {f} | {TODO} | {TODO} | {TODO} |" for f in folders]
    return "\n".join(out) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--gaps", help="scan-gaps folder (default <book>-work/gaps if it exists)")
    ap.add_argument("--as-built", help="as-built book (default <book>-as-built if it exists)")
    ap.add_argument("--test-run", help="run_tests.py's results.json: makes proof-results.md when the slice has none")
    a = ap.parse_args(argv)
    book, sdir = os.path.abspath(a.book), os.path.abspath(a.slice_dir)
    results_md = os.path.join(sdir, RESULTS_FILE)
    if a.test_run and not os.path.isfile(results_md):
        write(results_md, results_from_test_run(sdir, a.test_run))
        print(f"wrote {results_md} from {a.test_run}")
    chg_path = os.path.join(sdir, CHG_FILE)
    if not os.path.isfile(chg_path):
        print(f"no {CHG_FILE} in {sdir}. check-today (S1) writes it.", file=sys.stderr)
        return 2
    chg_text = read(chg_path)
    chg_id = change_block(chg_text).get("id") or md.front_matter(chg_text).get("id", "")
    if not chg_id.startswith("chg."):
        print(f"{chg_path}: the change block id must be chg.<date>.<slug>, got '{chg_id}'", file=sys.stderr)
        return 2
    gaps = a.gaps or os.path.join(work_dir(book), "gaps")
    gaps = gaps if os.path.isfile(os.path.join(gaps, "gaps.json")) else None
    as_built = a.as_built or book.rstrip(os.sep) + "-as-built"
    as_built = as_built if os.path.isdir(as_built) else None

    B = parse(book)
    proofs = proof_map(B, book, sdir)
    results = proof_results(sdir)
    ok = passed(results)
    unknown = [p for p in results if p not in proofs]
    made_up = made_up_run(sdir)
    flips = rules_to_flip(proofs, results)
    bugs = slice_bugs(sdir)
    fixed_ids = {rid: pid for rid, pid in flips}
    gap_list = [] if made_up else [(g, fixed_ids[g.get("book_id")]) for g in gap_rows(gaps)
                                   if g.get("status") in ("confirmed", "candidate") and g.get("book_id") in fixed_ids]
    folders = sorted({os.path.dirname(row_info(B, r)[1]) for r, _ in flips if row_info(B, r)[1]})

    where, existing = find_change(book, chg_id)
    note = os.path.join(book, "changes", "open", chg_id + ".md")
    if where:
        print(f"change note already {where}: {existing} (left as it is)")
    else:
        write(note, note_text(chg_text, chg_id, [] if made_up else flips, B))
        print(f"wrote {note}")

    wb = os.path.join(sdir, WB_FILE)
    if os.path.isfile(wb):
        print(f"{wb} already exists (left as it is)")
    else:
        fm = {"id": "wb." + os.path.basename(sdir).replace("slice.", "", 1), "slice": os.path.basename(sdir),
              "change": chg_id, "book": book, "gaps": gaps or "none", "as_built": as_built or "none", "status": "open"}
        write(wb, wb_text(fm, flips, B, bugs, gap_list, folders, made_up))
        skill_version.stamp(wb, skill_version.now())
        print(f"wrote {wb}")
    save_json(os.path.join(sdir, START_FILE), {
        "made_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "proofs": sorted(proofs), "rules": {k: d.get("status") for k, d in sorted(B["rules"].items())},
        "book_proofs": sorted(book_proofs(B, book)),
        # a rule the PM confirmed keeps its pm: quote when it becomes today (check.py WB02)
        "pm_sources": {k: [x.strip() for x in (d.get("sources") or "").splitlines() if x.strip().startswith("pm:")]
                       for k, d in sorted(B["rules"].items())
                       if any(x.strip().startswith("pm:") for x in (d.get("sources") or "").splitlines())}})

    if made_up:
        print("made-up run (release.md made_up: yes): no book rule moves to today and no gap closes; "
              "section 1 says 'not moved: made up run'")
    print(f"proofs passed {len(ok)}, rules to move to today {0 if made_up else len(flips)}, bugs {len(bugs)}, "
          f"gap rows to close {len(gap_list)}, as-built folders {len(folders) if as_built else 0}")
    for p in unknown:
        print(f"problem: proof-results.md names {p}, which neither the slice's proofs.md nor the book has")
    not_passed = sorted(p for p in results if p not in ok)
    for p in not_passed:
        print(f"note: {p} did not pass its last round; its rules stay as they are")
    return 1 if unknown else 0


if __name__ == "__main__":
    sys.exit(main())
