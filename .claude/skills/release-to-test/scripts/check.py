"""Check release.md and release-brief.md of one slice (line step S7).

Run:  python3 check.py <slice-dir> [--book <book-dir>] [--test-tenant <host>] [--backend <solution folder>] [--plan]

--plan checks the plan's shape only, before any UnifyApps Headless call runs: L01 (headings, keys, columns; fill marks and
blank cells allowed), L02, L03, L08, L11, L12, L19 (move tasks), and L18 as a report. The other checks need runs.

Prints one line per check: <CHECK-ID> <block|report> <count> <first 5 failing items>.
Exit 1 if any blocking count is above 0.
The book is found from the folder path (<book>-work/slices/<slice-id>/) unless --book is given.
"""
import argparse
import glob
import datetime
import json
import os
import re
import sys
from datetime import datetime

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)

from common import (AGENTS, COUNTED_KINDS, ENTITY_KINDS, LINE_KEYS, MOVED_HEADER, NEEDS_RELEASE, OWN_KEYS,  # noqa: E402
                    PLACEHOLDER, PROD_WORDS, REFRESHED, RELEASED_HEADER, RUN_KINDS, RUNS_HEADER, SECTIONS, STATUSES,
                    STEP_TAG, WATCH_HEADER, WRITE_KINDS, YES_NO, id_list, ids_in, is_data_move, load_slice,
                    numbers_in, read_back_text, rows, task_kind, tasks_by_id, to_int, MOVE_SIDE, NOT_A_YES, VERSION,
                    SLICE_PATH, answered, report_paths, waits_on)

PLAN_CHECKS = {"L01", "L02", "L03", "L08", "L11", "L12", "L18", "L19"}
# R03: an undo step that tells an agent to delete rows: the delete_records tool, or "delete" as the verb at the
# start of a sentence (or after "then", "and", "UnifyApps Headless", "the agent") with rows or records as its object.
# Not the bare word: "Email deletes that went through", "a deleted campaign", "Do not delete" (e2e2.34).
DELETE_STEP = re.compile(
    r"delete_records?"
    r"|(?:^|[.;:]\s+|\b(?i:then|and)\s+|\b(?:UnifyApps Headless|the agent|fde-agent|automation-agent)\s+)"
    r"[Dd]eletes?\s+(?:the\s+|every\s+|all\s+|each\s+|those\s+|these\s+)?"
    r"(?:[\w,-]+\s+){0,5}?(?:rows?|records?)\b")


def parse_at(v):
    for f in ("%Y-%m-%d %H:%M", "%Y-%m-%dT%H:%M:%SZ", "%Y-%m-%dT%H:%M", "%Y-%m-%d %H:%M:%S"):
        try:
            return datetime.strptime((v or "").strip(), f)
        except ValueError:
            pass
    return None


def list_only(r):
    """The saved file of a list-only move ('dry run' cell 'list only: <file>'), else None. A list-only move reads
    rows and saves a list for a person to fix by hand; it changes no row, so it has no dry run (e2e2.34)."""
    m = re.match(r"^\s*list only:\s*(\S+)", r.get("dry run", "") or "")
    return m.group(1) if m else None


def dry_run_counts(cell):
    """'4,812 of 4,812 (where)' -> (4812, 4812). None when the cell is not '<a> of <b>'."""
    m = re.match(r"^\s*(\d[\d,]*)\s+of\s+(\d[\d,]*)\b", cell or "")
    return (int(m.group(1).replace(",", "")), int(m.group(2).replace(",", ""))) if m else None


def check(S, test_tenant=None, backend=None, plan=False):
    out = []

    def add(cid, blocks, what, bad):
        if plan and cid.startswith("L") and cid not in PLAN_CHECKS:
            return          # needs runs; --plan checks the shape only
        if plan and cid == "L01":
            bad = [b for b in bad if "blank" not in b and "fill mark" not in b]
        out.append((cid, "block" if blocks else "report", len(bad), bad, what))

    fm = S["fm"]
    released, moved, watch, runs = rows(S["released"]), rows(S["moved"]), rows(S["watch"]), rows(S["runs"])
    rel_ids = [r.get("id", "") for r in released]
    move_ids = [r.get("id", "") for r in moved]
    tasks = tasks_by_id(S)
    shared = fm.get("shared_tenant") == "yes"

    # undo steps: number -> (tag, text)
    steps = {}
    for n, txt in S["undo"]:
        m = STEP_TAG.match(txt)
        steps[n] = (m.group(1), m.group(2)) if m else (None, txt)

    def item_of(run):
        """The release or move item a run acts on; an undo run's item is its step's tag."""
        it = run.get("item", "")
        sm = re.match(r"^step (\d+)$", it)
        if sm:
            return steps.get(int(sm.group(1)), (None, ""))[0] or it
        return it

    # ---- L01 shape
    bad = []
    if not S["release.md"].strip():
        bad.append("release.md is missing or empty")
    for k in LINE_KEYS + OWN_KEYS:
        if not fm.get(k):
            bad.append(f"front matter has no {k}")
    if fm.get("slice") and fm.get("slice") != S["id"]:
        bad.append(f"slice is {fm.get('slice')}, folder is {S['id']}")
    if fm.get("status") and fm["status"] not in STATUSES:
        bad.append(f"status {fm['status']} is not one of {', '.join(STATUSES)}")
    for k in ("undo_tested", "shared_tenant", "made_up"):
        if fm.get(k) and fm[k] not in YES_NO:
            bad.append(f"{k} is {fm[k]}, not yes or no")
    heads = [h for h, _ in S["sections"]]
    for h in SECTIONS:
        if h not in heads:
            bad.append(f"no section '## {h}'")
    got = [h for h in heads if h in SECTIONS]
    if got != [h for h in SECTIONS if h in got]:
        bad.append("sections are out of order")
    for name, tb, header, none_ok in (("1", S["released"], RELEASED_HEADER, None),
                                      ("2", S["moved"], MOVED_HEADER, S["moved_none"]),
                                      ("4", S["watch"], WATCH_HEADER, S["watch_none"]),
                                      ("5", S["runs"], RUNS_HEADER, None)):
        if tb is None and not none_ok:
            bad.append(f"section {name} has no table" + (" and no 'None: <reason>' line" if name in "24" else ""))
        elif tb is not None:
            if tb["header"] != header:
                bad.append(f"section {name} columns are {' | '.join(tb['header'])}; want {' | '.join(header)}")
            for ln, _ in tb["bad"]:
                bad.append(f"section {name} line {ln}: wrong number of cells")
            for r in tb["rows"]:
                for k in header:
                    if not (r.get(k) or "").strip():
                        bad.append(f"section {name} line {r['_line']}: blank '{k}'")
    if not S["undo"]:
        bad.append("section 3 has no numbered steps")
    if PLACEHOLDER.search(S["release.md"]):
        bad.append("release.md still has a fill mark")
    if S["release-brief.md"] and PLACEHOLDER.search(S["release-brief.md"]):
        bad.append("release-brief.md still has a fill mark")
    add("L01", True, "shape: front matter keys, the 5 sections, table columns, no blank cell, no fill mark", bad)

    # ---- L02 tenant
    bad = []
    host = (fm.get("released_to") or "").strip()
    if not host or "<" in host:
        bad.append("released_to names no tenant")
    elif PROD_WORDS.search(host):
        bad.append(f"released_to {host} looks like a production or live tenant")
    if test_tenant and host and host != test_tenant:
        bad.append(f"released_to {host} is not the test tenant {test_tenant}")
    for rb, b in S["briefs"].items():
        t = b["block"].get("tenant", "")
        if t != host:
            bad.append(f"{rb} names tenant {t or 'none'}, release.md names {host or 'none'}")
    for p in ("build", "release"):
        folder = os.path.join(S["dir"], p)
        for fn in sorted(os.listdir(folder)) if os.path.isdir(folder) else []:
            if "PRODUCTION_BLOCKED" in open(os.path.join(folder, fn)).read():
                bad.append(f"{p}/{fn} holds PRODUCTION_BLOCKED: a call went to production")
    add("L02", True, "released to the test tenant, never production", bad)

    # ---- L03 every built task is released or moved
    bad = []
    named_rel = {t for r in released for t in id_list(r.get("tasks"))}
    named_move = {t for r in moved for t in id_list(r.get("tasks"))}
    for tid in sorted(named_rel | named_move):
        if tid not in tasks:
            bad.append(f"{tid}: not a task in tasks.md")
    for tid, t in tasks.items():
        side = t.get("side", "").strip()
        if side == "test":
            if tid in named_rel | named_move:
                bad.append(f"{tid}: a test task is not released; it runs after release")
            continue
        if side == MOVE_SIDE and tid not in named_move:
            bad.append(f"{tid}: a move task (side move) in no row of section 2")
            continue
        if not S["has_layer"]:
            if tid not in named_rel | named_move:
                bad.append(f"{tid}: in no row of section 1 or 2")
        elif is_data_move(t) and tid not in named_move:
            bad.append(f"{tid}: a data move task in no row of section 2")
        elif not is_data_move(t) and tid not in named_rel:
            bad.append(f"{tid}: a build task in no row of section 1")
    add("L03", True, "every built task is in section 1, every data move task in section 2", bad)

    # ---- L04 each released item: built ok, released ok, yes
    bad = []
    build_entries = {}
    for path, entries in S["build_reports"].items():
        for eid, e in (entries or {}).items():
            build_entries.setdefault(eid, []).append((path, e))
    for r in released:
        rid = r.get("id", "")
        kind = r.get("kind", "").strip()
        if kind not in ENTITY_KINDS:
            bad.append(f"{rid}: kind {kind} is not a UnifyApps Headless entity kind")
        for tid in id_list(r.get("tasks")):
            if tid in tasks and task_kind(tasks[tid]) not in (kind, ""):
                bad.append(f"{rid}: {tid} is a {task_kind(tasks[tid])} task, the row says {kind}")
        # one built thing may come from 2 briefs (for example one code app in brief.2 and brief.4)
        bpaths = report_paths(r.get("build report"))
        missing = [p for p in bpaths if p not in S["build_reports"]]
        if not bpaths or missing:
            bad.append(f"{rid}: build report {', '.join(missing) or 'none'} is not a saved report in build/")
        else:
            entries = {}
            for p in bpaths:
                for eid, e in (S["build_reports"][p] or {}).items():
                    entries.setdefault(eid, (p, e))
            for tid in id_list(r.get("tasks")):
                pe = entries.get(tid)
                if not pe:
                    bad.append(f"{rid}: {', '.join(bpaths)} has no entry for {tid}")
                elif pe[1].get("status") != "ok" or not read_back_text(pe[1]).strip():
                    bad.append(f"{rid}: {tid} is {pe[1].get('status')} in {pe[0]}, or has no read-back")
        rpath = r.get("release report", "").strip()
        if kind in NEEDS_RELEASE:
            if rpath not in S["release_reports"]:
                bad.append(f"{rid}: a {kind} needs a release report in release/; got {rpath or 'none'}")
            if not any(item_of(x) == rid and x.get("kind") == "release" and x.get("result") == "ok" for x in runs):
                bad.append(f"{rid}: no release run with result ok in section 5")
        elif rpath not in S["release_reports"] and not rpath.startswith("n/a: "):
            bad.append(f"{rid}: release report is neither a saved report nor 'n/a: <reason>'")
        yes = r.get("yes", "").strip()
        if shared and (not yes.startswith("person:") or NOT_A_YES.search(yes)):
            bad.append(f"{rid}: shared tenant, but the yes is not a person's ({yes or 'blank'})")
    add("L04", True, "each released item has an ok build report, an ok release run, and a yes", bad)

    # ---- L05 data moves: counts that add up
    bad = []
    for r in moved:
        mid = r.get("id", "")
        n = {k: to_int(r.get(k)) for k in ("before", "moved", "left", "gone", "after")}
        for k, v in n.items():
            if v is None:
                bad.append(f"{mid}: '{k}' is not a count")
        lst = list_only(r)
        dr = None if lst else dry_run_counts(r.get("dry run"))
        if lst:
            # e2e2.34: a list-only move changes no row; it saves a list. No dry run, moved 0, the file is saved.
            if n["moved"] not in (None, 0):
                bad.append(f"{mid}: list only, but moved is {n['moved']}; a list changes no row")
            if not os.path.exists(os.path.join(S["dir"], lst)):
                bad.append(f"{mid}: list only, but the list {lst} is not saved in the slice folder")
        elif not dr:
            bad.append(f"{mid}: 'dry run' is not '<rows that would change> of <rows read> (<where>)', "
                       f"or 'list only: <saved file>'")
        if None not in n.values():
            if n["moved"] + n["left"] + n["gone"] != n["before"]:
                bad.append(f"{mid}: moved {n['moved']} + left {n['left']} + gone {n['gone']} is not before "
                           f"{n['before']}")
            if n["after"] != n["left"]:
                bad.append(f"{mid}: after {n['after']} is not left {n['left']}; something else changed the rows")
            if dr and dr[1] == n["before"] and n["moved"] > dr[0]:
                bad.append(f"{mid}: moved {n['moved']} rows, but the dry run on all rows said {dr[0]}")
        if dr and dr[0] > dr[1]:
            bad.append(f"{mid}: dry run changed {dr[0]} of only {dr[1]} rows read")
        for k in ("object", "rows", "checked by"):
            if not r.get(k, "").strip():
                bad.append(f"{mid}: no '{k}'")
    add("L05", True, "each data move has before, dry run, moved, left, gone and after counts that add up", bad)

    # ---- L06 runs: in time order, each with its report; dry run before move; counts before and after
    bad = []
    last_at = None
    seen_runs = set()
    for x in runs:
        run, kind, res = x.get("run", ""), x.get("kind", ""), x.get("result", "")
        if run in seen_runs:
            bad.append(f"{run}: listed twice")
        seen_runs.add(run)
        if kind not in RUN_KINDS:
            bad.append(f"{run}: kind {kind} is not one of {', '.join(RUN_KINDS)}")
        if res not in ("ok", "failed"):
            bad.append(f"{run}: result {res} is not ok or failed")
        it = item_of(x)
        if it not in rel_ids + move_ids and not re.match(r"^(live|proof)$", it):
            bad.append(f"{run}: item {x.get('item')} is no rel, move or undo step id")
        at = parse_at(x.get("at"))
        if not at:
            bad.append(f"{run}: 'at' {x.get('at')} is not yyyy-mm-dd hh:mm")
        elif last_at and at < last_at:
            bad.append(f"{run}: at {x.get('at')} is earlier than the run above it")
        last_at = at or last_at
        rep = x.get("report", "").strip()
        entries = S["release_reports"].get(rep)
        if entries is None:
            bad.append(f"{run}: report {rep or 'none'} is not a saved UnifyApps Headless report in release/")
            continue
        e = entries.get(run)
        if not e:
            bad.append(f"{run}: {rep} has no entry with id {run}")
            continue
        if res == "ok" and (e.get("status") != "ok" or not read_back_text(e).strip()):
            bad.append(f"{run}: result ok, but {rep} says {e.get('status')} or has no read-back")
        c = to_int(x.get("count"))
        if kind in COUNTED_KINDS:
            if c is None:
                bad.append(f"{run}: a {kind} run with no count")
            elif c not in numbers_in(read_back_text(e)):
                bad.append(f"{run}: count {c} is not seen in the read-back of {rep}")
    for r in moved:
        mid = r.get("id", "")
        mine = [(i, x) for i, x in enumerate(runs) if item_of(x) == mid]
        moves = [i for i, x in mine if x.get("kind") == "move"]
        if not moves:
            bad.append(f"{mid}: no move run in section 5")
            continue
        first, last = moves[0], moves[-1]
        dry = [x for i, x in mine if i < first and x.get("kind") == "dry-run" and x.get("result") == "ok"]
        if list_only(r):
            # the list run is the move run; its count is the rows it listed, which all stay as they are
            if to_int(runs[last].get("count")) != to_int(r.get("left")):
                bad.append(f"{mid}: list only; left {r.get('left')} is not the count of the list run "
                           f"({runs[last].get('count')})")
        elif not dry:
            bad.append(f"{mid}: the move ran with no ok dry run before it")
        else:
            dr = dry_run_counts(r.get("dry run"))
            if dr and dr[0] != to_int(dry[-1].get("count")):
                bad.append(f"{mid}: 'dry run' says {dr[0]}, the dry run run counted {dry[-1].get('count')}")
        before_counts = [x for i, x in mine if i < last and x.get("kind") == "count"]
        after_counts = [x for i, x in mine if i > last and x.get("kind") == "count"]
        if not any(i < first and x.get("kind") == "count" for i, x in mine):
            bad.append(f"{mid}: no count run before the first move")
        if not after_counts:
            bad.append(f"{mid}: no count run after the last move")
        if before_counts and to_int(before_counts[-1].get("count")) != to_int(r.get("before")):
            bad.append(f"{mid}: before {r.get('before')} is not the last count before the move "
                       f"({before_counts[-1].get('count')})")
        if after_counts and to_int(after_counts[0].get("count")) != to_int(r.get("after")):
            bad.append(f"{mid}: after {r.get('after')} is not the first count after the move "
                       f"({after_counts[0].get('count')})")
        if not list_only(r) and to_int(runs[last].get("count")) != to_int(r.get("moved")):
            bad.append(f"{mid}: moved {r.get('moved')} is not the count of the last move run "
                       f"({runs[last].get('count')})")
    add("L06", True, "runs in time order with reports; a dry run before each move; counts seen in read-backs", bad)

    # ---- L07 the person's yes before a move on a shared tenant
    bad = []
    for r in moved:
        mid, yes = r.get("id", ""), r.get("yes", "").strip()
        if list_only(r) and yes.startswith("not needed: "):
            continue        # a list changes no row, so it needs no yes (it still went through L05 and L06)
        if not shared:
            if not (yes.startswith("not shared: ") or yes in S["questions"]):
                bad.append(f"{mid}: yes is neither a question id nor 'not shared: <reason>'")
            continue
        q = S["questions"].get(yes)
        if not q:
            bad.append(f"{mid}: shared tenant, but yes {yes or 'blank'} is no question in questions.md")
            continue
        if q.get("door") != "one-way":
            bad.append(f"{mid}: {yes} is not a one-way door")
        if q.get("status") != "answered" or q.get("answer", "none").strip().lower() in ("", "none"):
            bad.append(f"{mid}: {yes} is not answered by the person")
        elif q.get("answer", "").strip().lower().startswith("agent"):
            bad.append(f"{mid}: {yes} was answered by an agent")
        dr = dry_run_counts(r.get("dry run"))
        if dr and dr[0] not in numbers_in(q.get("ask", "")):
            bad.append(f"{mid}: {yes} does not tell the person the dry run count {dr[0]}")
    add("L07", True, "on a shared tenant, each move has the person's yes in questions.md, with the dry run count", bad)

    # ---- L08 undo steps
    bad = []
    nums = [n for n, _ in S["undo"]]
    if nums and nums != list(range(1, len(nums) + 1)):
        bad.append("undo steps are not numbered 1, 2, 3 ...")
    tags = [t for t, _ in steps.values()]
    for n, (t, txt) in sorted(steps.items()):
        if t is None:
            bad.append(f"step {n}: does not start with [rel.<n>], [move.<n>], [live] or [proof]")
        elif t.startswith(("rel.", "move.")) and t not in rel_ids + move_ids:
            bad.append(f"step {n}: {t} is no row of section 1 or 2")
        if not txt.strip():
            bad.append(f"step {n}: says nothing")
    for i in rel_ids + move_ids:
        if i not in tags:
            bad.append(f"{i}: no undo step")
    if "live" not in tags:
        bad.append("no [live] step for data the new version wrote while it was live")
    proof_steps = [txt for t, txt in steps.values() if t == "proof"]
    if not proof_steps:
        bad.append("no [proof] step: the proof to run after the undo")
    for txt in proof_steps:
        named = [p for p in re.findall(r"proof\.[a-z0-9-]+", txt)]
        if not named or not all(p in S["proofs"] for p in named):
            bad.append(f"[proof] step names no agreed proof row of the slice in <book>/data/proofs.json: {txt[:60]}")
    add("L08", True, "undo: one step per released item and move, one for data written while live, then a proof", bad)

    # ---- L09 undo tested before ready
    bad = []
    if fm.get("status") == "ready" and fm.get("undo_tested") != "yes":
        bad.append("status is ready, but undo_tested is not yes")
    if fm.get("undo_tested") == "yes":
        for n in sorted(steps):
            ok = [i for i, x in enumerate(runs)
                  if x.get("kind") == "undo" and x.get("item") == f"step {n}" and x.get("result") == "ok"]
            if not ok:
                bad.append(f"undo_tested is yes, but step {n} has no undo run with result ok")
                continue
            tag = steps[n][0] or ""
            if tag.startswith(("rel.", "move.")):
                want = "release" if tag.startswith("rel.") else "move"
                if not any(i < ok[0] and item_of(x) == tag and x.get("kind") == want and x.get("result") == "ok"
                           for i, x in enumerate(runs)):
                    bad.append(f"step {n}: its undo ran before any ok {want} of {tag}, so it undid nothing")
        for mid in move_ids:
            idx = [i for i, x in enumerate(runs) if x.get("kind") == "undo" and item_of(x) == mid]
            if idx and not any(i > idx[-1] and item_of(x) == mid and x.get("kind") == "count"
                               for i, x in enumerate(runs)):
                bad.append(f"{mid}: no count run after its undo, so nobody saw the old rows come back")
    add("L09", True, "undo_tested is yes before status ready, and every undo step ran ok on the test tenant", bad)

    # ---- L10 the build is back on the tenant after the undo test
    bad = []
    if fm.get("status") == "ready":
        for i in rel_ids + move_ids:
            want = "release" if i.startswith("rel.") else "move"
            events = [x for x in runs if item_of(x) == i and x.get("kind") in (want, "undo")]
            if events and events[-1].get("kind") == "undo":
                bad.append(f"{i}: the last run is the undo test; the {want} was not run again")
            elif events and events[-1].get("result") != "ok":
                bad.append(f"{i}: the last {want} after the undo test is {events[-1].get('result')}, not ok")
    add("L10", True, "status ready: after the undo test, every item was released or moved again", bad)

    # ---- L11 watch after release
    bad = []
    sources = " \n ".join(r.get("source", "") for r in watch)
    if (moved or S["read_limits"]) and not watch:
        bad.append("section 4 is None, but there are moves or read limits to watch")
    for mid in move_ids:
        if not re.search(rf"(?<![\w.]){re.escape(mid)}(?![\w])", sources):
            bad.append(f"{mid}: no watch row names it")
    for bid, care in sorted(S["read_limits"].items()):
        if not re.search(rf"(?<![\w.]){re.escape(bid)}(?![\w])", sources):
            bad.append(f"{bid}: its read limit has no watch row ({care[:50]})")
    for r in watch:
        src = r.get("source", "")
        refs = re.findall(r"\b(?:rel|move|brief)\.\d+\b", src)
        book_ids = ids_in(src)
        if not refs and not book_ids:
            bad.append(f"watch line {r['_line']}: source names no book id, rel, move or brief")
    add("L11", True, "every move and every read limit from the briefs has a watch row with a source", bad)

    # ---- L12 ids exist
    bad = []
    if not S["book"].ok:
        bad.append(f"book folder not found: {S['book_dir']}")
    for r in moved:
        cell = r.get("book", "")
        found = ids_in(cell)
        if not found:
            bad.append(f"{r.get('id')}: 'book' names no book id")
        bad += [f"{r.get('id')}: {i} is not in the book or chg.md" for i in found if not S["book"].has(i)]
    for r in watch:
        bad += [f"watch line {r['_line']}: {i} is not in the book or chg.md"
                for i in ids_in(r.get("source", "")) if not S["book"].has(i) and not i.startswith("proof.")]
        bad += [f"watch line {r['_line']}: {b} is not a brief in nebula-brief.md"
                for b in re.findall(r"\bbrief\.\d+\b", r.get("source", ""))
                if b not in S["read_limits"] and f"## {b} · " not in S["nebula-brief.md"]]
    add("L12", True, "every book id, task and brief named exists", bad)

    # ---- L13 release briefs
    bad = []
    if not S["release-brief.md"].strip():
        bad.append("release-brief.md is missing or empty")
    for h in S["brief_heads"]:
        if not re.match(r"^rb\.\d+ · \S", h):
            bad.append(f"heading '## {h}' is not '## rb.<n> · <title>'")
    run_rows = {x.get("run", ""): x for x in runs}
    for rb, b in S["briefs"].items():
        blk = b["block"]
        if blk.get("id") != rb:
            bad.append(f"{rb}: its release-brief block says id {blk.get('id') or 'none'}")
        if blk.get("agent") not in AGENTS:
            bad.append(f"{rb}: agent {blk.get('agent') or 'none'} is not a UnifyApps Headless builder agent")
        mine = id_list(blk.get("runs"))
        if not mine:
            bad.append(f"{rb}: names no runs")
        kinds = set()
        for run in mine:
            x = run_rows.get(run)
            if not x:
                bad.append(f"{rb}: run {run} is not in section 5")
                continue
            kinds.add(x.get("kind"))
            if x.get("report", "").strip() != f"release/{rb}.json":
                bad.append(f"{rb}: run {run} points at {x.get('report')}, not release/{rb}.json")
        writes = bool(kinds & set(WRITE_KINDS))
        if blk.get("writes") != ("yes" if writes else "no"):
            bad.append(f"{rb}: writes is {blk.get('writes') or 'blank'}; its runs {'do' if writes else 'do not'} write")
        if "dry-run" in kinds and "move" in kinds:
            bad.append(f"{rb}: holds a dry run and the real move; they must be two calls, with the yes between")
    for x in runs:
        m = re.match(r"^release/(rb\.\d+)\.json$", x.get("report", "").strip())
        if m and m.group(1) not in S["briefs"]:
            bad.append(f"{x.get('run')}: its report {m.group(1)} is no brief in release-brief.md")
        elif m and x.get("run") not in id_list(S["briefs"][m.group(1)]["block"].get("runs")):
            bad.append(f"{x.get('run')}: {m.group(1)} does not list it under runs")
    add("L13", True, "release briefs: one per UnifyApps Headless call, a builder agent, the same tenant; a dry run never shares "
                     "a call with its move", bad)

    # ---- L14 the released automation code is in backend/, so write-back (S9) quotes the new version
    bad = []
    autos = [r.get("id", "") for r in released if r.get("kind", "").strip() == "automation"]
    ref = (fm.get("backend_refreshed") or "").strip()
    m = REFRESHED.match(ref)
    if ref and not (m or ref == "no" or ref.startswith("n/a: ")):
        bad.append(f"backend_refreshed is '{ref}'; want 'yes <yyyy-mm-dd hh:mm>', 'no' or 'n/a: <reason>'")
    if fm.get("status") == "ready" and fm.get("made_up") != "yes":
        if autos and not m:
            bad.append(f"{', '.join(autos)}: automation released, but backend_refreshed is not 'yes <time>'; "
                       "pull them with dev-loop's sync_items.py --only (Step 9)")
        rel_at = [parse_at(x.get("at")) for x in runs if x.get("kind") == "release" and parse_at(x.get("at"))]
        if m and rel_at and parse_at(m.group(1)) < max(rel_at):
            bad.append(f"backend_refreshed {m.group(1)} is before the last release run; refresh again")
        def pulled(aid):
            """True when <backend> holds an export of this automation written on or after the refresh day."""
            files = glob.glob(os.path.join(backend, "entities", "WORKFLOW_DEFINITION", f"{aid}_*.json"))
            return any(datetime.date.fromtimestamp(os.path.getmtime(f)).isoformat() >= m.group(1)[:10] for f in files)
        if m and backend and autos and all(pulled(a) for a in autos):
            pass    # sync_items.py --only wrote each released automation's export
        elif m and backend:
            sp = os.path.join(backend, ".nebula", "sync.json")
            try:
                sync = json.load(open(sp))
            except (OSError, ValueError):
                sync = None
            if not sync:
                bad.append(f"{sp}: not found or not JSON")
            elif sync.get("status") != "ok" or (sync.get("endedAt") or "")[:10] < m.group(1)[:10]:
                bad.append(f"{sp}: last sync is {sync.get('status')} at {sync.get('endedAt')}, "
                           f"not ok on or after {m.group(1)[:10]}")
    add("L14", True, "status ready: every released automation's new code was exported into <backend>/ after the "
                     "last release", bad)

    # ---- L15 the [live] window starts when the build went live for the last time
    bad = []
    rel_at = parse_at(fm.get("released_at"))
    undo_at = [parse_at(x.get("at")) for x in runs if x.get("kind") == "undo" and parse_at(x.get("at"))]
    last_go = []
    for i in rel_ids + move_ids:
        want = "release" if i.startswith("rel.") else "move"
        ats = [parse_at(x.get("at")) for x in runs if item_of(x) == i and x.get("kind") == want
               and x.get("result") == "ok" and parse_at(x.get("at"))]
        if ats:
            last_go.append((max(ats), i))
    if runs and not rel_at:
        bad.append(f"released_at '{fm.get('released_at')}' is not a time")
    elif rel_at and last_go:
        first_live = min(last_go)
        if undo_at and rel_at <= max(undo_at):
            bad.append(f"released_at {fm.get('released_at')} is not after the undo test ({max(undo_at):%Y-%m-%d %H:%M})")
        if rel_at > first_live[0]:
            bad.append(f"released_at {fm.get('released_at')} is after {first_live[1]} went live again at "
                       f"{first_live[0]:%Y-%m-%d %H:%M}; the [live] window misses data written in between")
    add("L15", True, "released_at, where the [live] window starts, is each item's last release (after the undo test)",
        bad)

    # ---- L16 the code released is the code that was built and tested
    bad = []
    for r in released:
        rid = r.get("id", "")
        built = set()
        for p in report_paths(r.get("build report")):
            for tid in id_list(r.get("tasks")):
                e = (S["build_reports"].get(p) or {}).get(tid)
                if e:
                    built |= set(VERSION.findall(read_back_text(e)))
        if not built:
            continue
        for x in runs:
            if item_of(x) != rid or x.get("kind") != "release" or x.get("result") != "ok":
                continue
            e = (S["release_reports"].get(x.get("report", "").strip()) or {}).get(x.get("run", ""))
            if e and not built & set(VERSION.findall(read_back_text(e))):
                bad.append(f"{rid}: run {x.get('run')} released versions "
                           f"{', '.join(sorted(set(VERSION.findall(read_back_text(e))))) or 'none named'}; "
                           f"the build report tested version {', '.join(sorted(built))}")
    add("L16", True, "every release run names the version the build report tested (a re-release is the same code)", bad)

    # ---- L17 files a report or an undo step says were saved exist
    bad = []
    for folder in ("build_reports", "release_reports"):
        for path, entries in S[folder].items():
            for eid, e in (entries or {}).items():
                named = [f for f in (e.get("files") or e.get("saved") or []) if isinstance(f, str)]
                named += SLICE_PATH.findall(read_back_text(e))
                for f in named:
                    if not os.path.exists(os.path.join(S["dir"], f)):
                        bad.append(f"{path} {eid}: says it saved {f}, which is not in the slice folder")
    for n, (_, txt) in sorted(steps.items()):
        for f in SLICE_PATH.findall(txt):
            if not os.path.exists(os.path.join(S["dir"], f)):
                bad.append(f"undo step {n}: names {f}, which is not in the slice folder")
    add("L17", True, "every file a report or an undo step names (release/, build/, evidence/) exists", bad)

    # ---- L18 every one-way question is answered before the release (Step 1.2)
    bad = [f"{qid}: one-way question still {q.get('status') or 'open'}" for qid, q in sorted(S["questions"].items())
           if (q.get("door") or "").strip() == "one-way" and not answered(q)]
    add("L18", not plan, "every one-way question in questions.md is answered by a person before release", bad)

    # ---- L19 a move task names its question, and never runs before the person's answer
    bad = []
    for tid, t in tasks.items():
        if not is_data_move(t):
            continue
        qs = waits_on(t)
        if not qs:
            bad.append(f"{tid}: a data move with no one-way question in 'waits on' (a data move is always one-way)")
        if t.get("side", "").strip() != MOVE_SIDE and "side" in t:
            bad.append(f"{tid}: a data move has side '{t.get('side')}', not move")
        ran = any(x.get("kind") == "move" and tid in id_list(next((r.get("tasks") for r in moved
                  if r.get("id") == item_of(x)), "")) for x in runs)
        for q in qs:
            if ran and not answered(S["questions"].get(q, {})):
                bad.append(f"{tid}: the move ran, but {q} is not answered by the person")
    add("L19", True, "every data move task waits on a one-way question, and runs only after the person's answer", bad)

    # ---- report only
    add("R01", False, "rows left without the move (section 2 'left')",
        [f"{r.get('id')}: {r.get('left')}" for r in moved if (to_int(r.get("left")) or 0) > 0])
    add("R02", False, "rows that left the filter during the move (section 2 'gone')",
        [f"{r.get('id')}: {r.get('gone')}" for r in moved if (to_int(r.get("gone")) or 0) > 0])
    add("R03", False, "undo steps that delete rows (each needs the person's yes in UnifyApps Headless's dialog)",
        [f"step {n}" for n, (_, txt) in sorted(steps.items()) if DELETE_STEP.search(txt)])
    diff = []
    for r in moved:
        mid = r.get("id", "")
        idx = [i for i, x in enumerate(runs) if x.get("kind") == "undo" and item_of(x) == mid]
        if idx:
            later = [x for i, x in enumerate(runs) if i > idx[-1] and item_of(x) == mid and x.get("kind") == "count"]
            if later and to_int(later[0].get("count")) != to_int(r.get("before")):
                diff.append(f"{mid}: {later[0].get('count')} after undo, {r.get('before')} before")
    add("R04", False, "moves whose count after the undo test differs from the count before", diff)
    add("R05", False, "released to a shared tenant", ["shared_tenant: yes"] if shared else [])
    add("R06", False, "made up for a test run: no real build or release", ["made_up: yes"] if fm.get("made_up") == "yes" else [])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book")
    ap.add_argument("--test-tenant")
    ap.add_argument("--plan", action="store_true", help="shape only, before any run")
    ap.add_argument("--backend", help="the UnifyApps Headless solution folder (the folder in folders.backend); L14 reads "
                                      "its .nebula/sync.json")
    a = ap.parse_args()
    S = load_slice(a.slice_dir, a.book)
    results = check(S, a.test_tenant, a.backend, a.plan)
    blocked = False
    for cid, level, n, bad, what in results:
        first = "; ".join(bad[:5])
        print(f"{cid} {level} {n} {first}".rstrip())
        if level == "block" and n:
            blocked = True
    sys.exit(1 if blocked else 0)


if __name__ == "__main__":
    main()
