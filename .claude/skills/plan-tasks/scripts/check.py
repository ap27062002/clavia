#!/usr/bin/env python3
"""Checks tasks.md of one slice against its rows, its proofs (the agreed rows of <book>/data/proofs.json), read limits and size.

    python3 <plugin>/skills/plan-tasks/scripts/check.py <book-dir> <slice-dir> [--final] [--full] [--inventory <path>]

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>
--final also needs tasks-review.md from a fresh size checker, with verdict pass, and a judged: hash
equal to tasks.md now (P15).
--full prints every failing item under its line.
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.realpath(__file__)), "..", "..", "..", "scripts"))
from judged import judged_fault  # noqa: E402
from common import (AGENT_OF_KIND, BACKEND_PARTS, BACKEND_SETUP_WORDS, BACKEND_TEST_AGENT, KINDS,  # noqa: E402
                    CALLERS, MAKES_HELPER, ORACLE_PARTS, SCREEN_TEST_AGENT, SEARCHED, SIDE, entity_kind, BUILD_LAYERS, CAP,
                    LAYERS, Q_ID, SRC, TASK_ID, TASKS_HEADINGS, blank, cell_list, ids_of_kind, inventory_path,
                    names_of_kind, names_saved_file, names_writer, writers_of,
                    load_json, md, number, parse, quote_found, range_of, read, read_limits, read_tasks,
                    proof_stops, rows_to_cover, rule_limits, shape, size_from, size_value, source_aliases,
                    ANSWER_COUNT, FIGURE, OVERHEAD, OWN_TIME, READING_ID, readings, read_cases, size_check_reasons)
# P04 checks the test agent rule from the book row's cells itself. It never calls test_agents,
# the code that picks the agent (LINE.md, lesson 9: a check never calls the code it checks).

# a file path in a task cell: "in <frontend>/src/pages/Projects.tsx, ..."
FILE_IN_TASK = re.compile(r"[\w<>.-]*/[\w<>./-]*\.[A-Za-z]{1,5}\b")
# what P06 tells the planner when an item may be missing from the backend copy (SKILL.md "Sync before quoting")
SYNC_FIRST = ("If it runs on the tenant, pull it first as plan-tasks' SKILL.md 'Sync before quoting' says for its "
              "kind (dev-loop's sync_items.py for a kind it reads, the whole refresh for the rest), then run the "
              "code reader again")
SCALE_WORDS = re.compile(r"(?i)\b(paging|page|pages|tree|count query|cursor|keyset|\d+)\b")


def figure_faults(who, col, text, cost, ev, own=()):
    """Faults of one cell that cites figures: each figure needs a reading (an evidence block, by its ev. id)
    that says what it counted, with which call, what it saw and when. For a cost, the reading counts what an
    operation reads, never what it answers with; an overhead is a step's own time, never its total."""
    figures = [f for f in FIGURE.findall(text) if number(f) not in own]
    if not figures:
        return []
    ids = READING_ID.findall(text)
    if not ids:
        return [f"{who}: {col} cites {', '.join(figures)} with no reading (ev.<id> in evidence/)"]
    bad = []
    for i in ids:
        b = ev.get(i)
        if not b:
            bad.append(f"{who}: {col} cites {i}, which no evidence/ file holds")
            continue
        miss = [k for k in ("counts", "tool", "call", "seen", "at") if not b.get(k, "").strip()]
        if miss:
            bad.append(f"{who}: reading {i} has no {', '.join(miss)}")
        elif cost and ANSWER_COUNT.search(b["counts"]):
            bad.append(f"{who}: reading {i} counts what the read answers with ('{b['counts']}'); a cost "
                       "depends on what it reads")
        elif OVERHEAD.search(text) and not OWN_TIME.search(b["counts"]):
            bad.append(f"{who}: {col} names an overhead, but reading {i} counts '{b['counts']}', not a "
                       "step's own time")
    return bad


def part_of(B, rid):
    thing = rid.split("~")[0].split(".")[0]
    t = B["things"].get(thing)
    return t["rel"].split("/")[0] if t else None


def run(book, slice_dir, final=False, inventory=None):
    B = parse(book)
    R = rows_to_cover(B, book, slice_dir)
    rows, proofs = R["rows"], R["proofs"]
    path = os.path.join(slice_dir, "tasks.md")
    T = read_tasks(path)
    fm = T["fm"]
    tasks = T["tasks"]
    by_id = {t["id"]: t for t in tasks}
    size, size_faults = size_from(T, R, book)
    depth = size.get("depth")
    cap = CAP.get(depth, 3)
    items = {i["entity"]: i for i in T["items"]}
    nobuild = {r["row"]: r for r in T["nobuild"]}
    questions = set(B["questions"]) | set(R["cases"]["questions"])
    # the door of each question: cases.md (S2), questions.md (S3, one-way only), the book
    door_of = {q: (d.get("door") or "").strip() for q, d in B["questions"].items()}
    door_of.update({q: (d.get("door") or "").strip() for q, d in R["cases"]["questions"].items()})
    qp = os.path.join(slice_dir, "questions.md")
    if os.path.exists(qp):
        for d, _ in md.fenced(read(qp), "question"):
            if d.get("id"):
                questions.add(d["id"])
                door_of[d["id"]] = (d.get("door") or "one-way").strip()
    checks = []

    def add(cid, blocking, name, items_):
        checks.append((cid, blocking, name, items_))

    # P01 shape
    bad = list(T["bad"])
    for k in ("id", "kind", "slice", "change", "planned_by", "status"):
        if not fm.get(k):
            bad.append(f"front matter has no {k}")
    if fm.get("kind") and fm.get("kind") != "tasks":
        bad.append(f"kind is {fm.get('kind')}, not tasks")
    if T["headings"] != TASKS_HEADINGS:
        bad.append(f"headings are {T['headings']}, not {TASKS_HEADINGS}")
    for h, key in (("2. Build items", "items"), ("4. Rows that need no build", "nobuild"),
                   ("5. Read limits", "limits")):
        if not T[key] and h not in T["none"]:
            bad.append(f"[{h}] has no rows and no 'None: <reason>' line")
    if not tasks:
        bad.append("[3. Tasks] has no tasks")
    add("P01", True, "tasks.md has its front matter, headings and table headers", bad)

    # P17 task ids
    seen, bad = set(), []
    for t in tasks:
        if not TASK_ID.match(t["id"]):
            bad.append(f"'{t['id']}' is not task:<plain-words>")
        if t["id"] in seen:
            bad.append(f"{t['id']} is used twice")
        seen.add(t["id"])
    add("P17", True, "every task id is task:<plain-words> and used once", bad)

    named = {t["id"]: cell_list(t["rows"]) for t in tasks}
    named_proofs = {t["id"]: cell_list(t["proofs"]) for t in tasks}
    build_like = [t for t in tasks if t["layer"] in BUILD_LAYERS + ["data move"]]
    tests = [t for t in tasks if t["layer"] == "test"]

    # P02 every row has a task
    bad = []
    built = {r for t in build_like for r in named[t["id"]]}
    for rid in rows:
        if rid in nobuild:
            tt = by_id.get(nobuild[rid]["test task"])
            if not tt or tt["layer"] != "test" or rid not in named[tt["id"]]:
                bad.append(f"{rid}: section 4 names test task '{nobuild[rid]['test task']}', which does not "
                           f"exist, is not a test, or does not name the row")
        elif rid not in built:
            bad.append(f"{rid}: no build or data move task names it, and it is not in section 4")
    add("P02", True, "every row to cover has a task", bad)

    # P03 every task names rows that exist.
    #     A proof row may prove an old rule that is not a row to cover; a task that names the proof may name that rule.
    bad = []
    for t in tasks:
        if not named[t["id"]] and not named_proofs[t["id"]]:
            bad.append(f"{t['id']}: names no row and no proof")
        proof_rules = {r for pid in named_proofs[t["id"]] for r in proofs.get(pid, [])}
        for rid in named[t["id"]]:
            if rid not in rows and rid not in proof_rules:
                bad.append(f"{t['id']}: row {rid} is not a row of this slice")
        for pid in named_proofs[t["id"]]:
            if pid not in proofs:
                bad.append(f"{t['id']}: proof {pid} is not an agreed row of <book>/data/proofs.json for this slice")
    add("P03", True, "every task names at least one row or proof of this slice, and nothing else", bad)

    # P04 layer, side, entity kind and agent
    bad = []
    for t in tasks:
        k = entity_kind(t["entity"])
        if t["layer"] not in LAYERS:
            bad.append(f"{t['id']}: layer '{t['layer']}' is not one of {', '.join(LAYERS)}")
            continue
        if t["side"] != SIDE[t["layer"]]:
            bad.append(f"{t['id']}: side '{t['side']}', but a {t['layer']} task is {SIDE[t['layer']]}")
        if k not in KINDS[t["layer"]]:
            bad.append(f"{t['id']}: entity kind '{k}' is not one a {t['layer']} task may use "
                       f"({', '.join(KINDS[t['layer']])})")
        elif k == "test":
            if t["agent"] not in (SCREEN_TEST_AGENT, BACKEND_TEST_AGENT):
                bad.append(f"{t['id']}: agent '{t['agent']}' does not run tests; use {SCREEN_TEST_AGENT} or "
                           f"{BACKEND_TEST_AGENT}")
        elif t["agent"] != AGENT_OF_KIND[k]:
            bad.append(f"{t['id']}: agent '{t['agent']}' does not build {k}; use {AGENT_OF_KIND[k]}")
    # a proof's test tasks, read from the oracle, setup and action cells of its book row
    for pid, cells in R["tests"].items():
        agents = [t["agent"] for t in tests if pid in named_proofs[t["id"]]]
        if not agents:
            continue
        parts = {p.strip().lower() for p in cells["oracle"].split(",") if p.strip()}
        for p in sorted(parts - set(ORACLE_PARTS)):
            bad.append(f"{pid}: oracle part '{p}' is not one of {', '.join(ORACLE_PARTS)}")
        words = BACKEND_SETUP_WORDS.search(cells["setup"] + " " + cells["action"])
        backend = parts & BACKEND_PARTS or words
        screen = "screen" in parts or not parts
        why = "/".join(sorted(parts & BACKEND_PARTS)) or f"the setup word '{words.group(0)}'" if backend else ""
        if backend and BACKEND_TEST_AGENT not in agents:
            bad.append(f"{pid}: oracle '{cells['oracle'] or 'none'}' needs a backend test run ({why}), but its "
                       f"test tasks go only to {', '.join(sorted(set(agents)))}; add or move one to {BACKEND_TEST_AGENT}")
        if not screen and SCREEN_TEST_AGENT in agents:
            bad.append(f"{pid}: oracle '{cells['oracle']}' has no screen part; {SCREEN_TEST_AGENT} cannot prove it")
        if not backend and BACKEND_TEST_AGENT in agents:
            bad.append(f"{pid}: a screen proof whose setup needs no backend run goes to {SCREEN_TEST_AGENT}, "
                       f"not {BACKEND_TEST_AGENT}")
        if len(agents) == 2 and len(set(agents)) != 2:
            bad.append(f"{pid}: two test tasks with the same agent {agents[0]}; two tasks are one per agent")
    add("P04", True, "every task has a layer, its side, an entity kind for that layer, and the UnifyApps Headless agent of "
        "that kind; each proof's test tasks go to the test agents its oracle parts and setup need", bad)

    # P05 proofs
    bad = []
    for pid in proofs:
        owners = [t["id"] for t in tests if pid in named_proofs[t["id"]]]
        # two only when the proof needs both test agents; P04 checks the agents
        if len(owners) not in (1, 2):
            bad.append(f"{pid}: named by {len(owners)} test tasks, needs 1 (or 2, one per test agent)")
    for t in tasks:
        ps = named_proofs[t["id"]]
        if not ps:
            bad.append(f"{t['id']}: names no proof; every task names the proof it must pass")
        if t["layer"] == "test" and len(ps) > 1:
            bad.append(f"{t['id']}: names {len(ps)} proofs; one test task proves one proof")
        for pid in ps:
            proves = proofs.get(pid, [])
            if proves and not set(proves) & set(named[t["id"]]):
                bad.append(f"{t['id']}: proof {pid} proves {', '.join(proves)}, and the task names none of them in rows")
    add("P05", True, "every task names a proof that proves one of its rows; every proof has one test task, "
        "or two when it needs both test agents",
        bad)

    # P06 entity
    bad = []
    for t in tasks:
        if not entity_kind(t["entity"]):
            bad.append(f"{t['id']}: entity '{t['entity']}' is not '<kind>: <name>'")
        elif t["layer"] in BUILD_LAYERS + ["data move"]:
            it = items.get(t["entity"])
            if not it:
                bad.append(f"{t['id']}: entity '{t['entity']}' is not in section 2 (use the section 2 entity "
                           f"word for word; name a file in the task cell, not in the entity)")
            elif it["layer"] != t["layer"]:
                bad.append(f"{t['id']}: layer {t['layer']}, but {t['entity']} is {it['layer']} in section 2")
    used = {t["entity"] for t in tasks}
    inv_p = inventory_path(slice_dir, inventory)
    inv = load_json(inv_p) if os.path.exists(inv_p) else None
    if inv is None:
        bad.append(f"{inv_p} is missing: run write-prd's code reader, or pass --inventory")
    alias_map = source_aliases(inv, [book], os.path.dirname(inv_p))
    for name, it in items.items():
        if not entity_kind(name):
            bad.append(f"section 2: entity '{name}' is not '<kind>: <name>'")
        if name not in used:
            bad.append(f"section 2: no task works on {name}")
        if blank(it["source"]) or blank(it["why it is touched"]):
            bad.append(f"section 2: {name} has a blank source or reason")
        elif why := quote_found(it["source"], alias_map):
            bad.append(f"section 2: {name} source does not resolve: {why}")
        iid, kind = it["inventory id"], entity_kind(name)
        if inv is None or iid.lower().startswith("new"):
            continue
        known = ids_of_kind(inv, kind)
        if known is None:
            if not names_saved_file(it["source"], iid):
                bad.append(f"section 2: {name} names inventory id '{iid}', but no part of its source's path is that "
                           f"id; quote the item's saved file ({iid}_<version>.json) in the backend copy. {SYNC_FIRST}")
        elif iid not in known:
            bad.append(f"section 2: {name} names inventory id '{iid}', which inventory.json has no "
                       f"{kind or 'such'} entry for. Copy the id from inventory.json, or write 'new, searched: "
                       f"<pattern> in <folders>'. {SYNC_FIRST}")
    add("P06", True, "every task names its entity; every build item in section 2 has a task, an inventory id "
        "that resolves and a source quote found in its file", bad)

    # P21 an item that runs on the tenant is never new: once synced, the inventory lists it by name (#240)
    bad = []
    for name, it in items.items():
        same = names_of_kind(inv, entity_kind(name)).get(name.split(":", 1)[1].strip().replace("\\|", "|")) \
            if inv is not None and ":" in name and it["inventory id"].lower().startswith("new") else None
        if same:
            bad.append(f"section 2: {name} is marked new, but inventory.json has it as '{same}'; write that id")
    add("P21", True, "no section 2 item is marked new when the inventory has it by name", bad)

    # P18 a new helper or item names the search for one that exists
    bad = []
    for t in tasks:
        if MAKES_HELPER.search(t["task"]) and not SEARCHED.search(t["task"]):
            bad.append(f"{t['id']}: makes a new {MAKES_HELPER.search(t['task']).group(0).split()[-1]} but names no "
                       f"search; add 'searched: <pattern> in <folders>' to the task cell")
    for name, it in items.items():
        if it["inventory id"].lower().startswith("new") and not SEARCHED.search(it["inventory id"]):
            bad.append(f"section 2: {name} is new but names no search; write 'new, searched: <pattern> in <folders>'")
    add("P18", True, "every task or build item that makes something new names the search it ran for one "
        "that exists", bad)

    # P22 a change to a shared thing reaches its other users, not only the ones the book's rows name (#287).
    #     An object's other writers come from the inventory; a code app's callers only from a search of the code.
    bad = []
    built_ids = {it["inventory id"] for it in items.values()}
    for name, it in items.items():
        if entity_kind(name) != "object" or inv is None:
            continue
        cells = " ".join(t["task"] for t in tasks if t["entity"] == name)
        for wid, wname in sorted(writers_of(inv, it["inventory id"]).items()):
            if wid not in built_ids and not names_writer(cells, wid):
                bad.append(f"{name}: automation {wid} ({wname}) also writes it, and no task names it; add it to "
                           f"section 2 with a task, or write 'writers: {wid} no change, <why>' in the task cell")
    for t in build_like:
        if entity_kind(t["entity"]) == "code-app" and not CALLERS.search(t["task"]):
            bad.append(f"{t['id']}: changes code in a code app but names no search for its callers; add "
                       f"'callers: <pattern> in <folders>' to the task cell, with each caller outside the slice")
    add("P22", True, "a change to an object names every automation that writes it, and a code app task names "
        "the search it ran for every caller of the code it changes", bad)

    # P12 feature and depth
    bad = list(size_faults)
    if depth and size.get("feature part"):
        parts = {part_of(B, r) for r in rows} - {None}
        if parts and size["feature part"] not in parts:
            bad.append(f"feature {size['feature']} is in {size['feature part']}; the rows are in {sorted(parts)}")
    add("P12", True, "the feature exists, its depth is known, and it holds the slice's rows", bad)

    # P07 count and range
    bad = []
    if depth:
        lo, hi = size["range"]
        stated = range_of(size_value(T, "range"))
        if stated != (lo, hi):
            bad.append(f"size table says range '{size_value(T, 'range')}'; the size sum gives {lo} to {hi} "
                       f"(run weigh.py)")
        for m in ("rows to cover", "rows that need no build", "rows to build", "proofs", "build items",
                  "layers", "data moves", "rows per task at most"):
            if number(size_value(T, m)) != size[m]:
                bad.append(f"size table says {m} '{size_value(T, m)}'; counted {size[m]}")
        if size_value(T, "depth") != depth:
            bad.append(f"size table says depth '{size_value(T, 'depth')}'; features.md gives {depth}")
        if not lo <= len(tasks) <= hi:
            bad.append(f"{len(tasks)} tasks is outside the range {lo} to {hi}")
    add("P07", True, "the task count is inside the range the size sum gives, and the size table matches", bad)

    # P14 range changed since the first weigh
    bad = []
    first_p = os.path.join(slice_dir, "size-first.json")
    notes = dict(md_sections(path)).get("6. Notes for the person", "")
    if not os.path.exists(first_p):
        bad.append("size-first.json is missing: weigh.py was not run before the tasks were listed")
    elif depth:
        sf = load_json(first_p)
        first = tuple(sf["range"])
        moves = sf.get("moves") or []
        for m in moves:
            if not str(m.get("why", "")).strip():
                what = ", ".join(f"{k} {o} -> {n}" for k, (o, n) in (m.get("changed") or {}).items()) or "no count"
                bad.append(f"size-first.json: the range moved to {m['range'][0]} to {m['range'][1]} ({what}) with "
                           f"no why; run weigh.py --why '<why>'")
        if first != tuple(size["range"]) and not moves and not re.search(r"(?i)range changed: \S", notes):
            bad.append(f"first range {first[0]} to {first[1]}, now {size['range'][0]} to {size['range'][1]}; "
                       f"run weigh.py --why '<why>', or write a line 'range changed: <why>' in section 6")
    add("P14", True, "the range was weighed before the tasks, and any later change says why", bad)

    # P08 rows per task
    bad = []
    for t in tasks:
        n = len(named[t["id"]])
        if t["layer"] in BUILD_LAYERS + ["data move"] and n > cap:
            bad.append(f"{t['id']}: names {n} rows; at {depth} depth a build task names at most {cap}")
        if t["layer"] == "test" and not named_proofs[t["id"]] and n > 2 * cap:
            bad.append(f"{t['id']}: re-checks {n} rows; at most {2 * cap}")
    add("P08", True, "no task is too big for the feature's depth", bad)

    # P09 the same row twice on the same item. The tasks of one code app share its entity and name their file in
    # the task cell, so for a code app the item is the entity and that file (#240)
    bad, pairs = [], {}
    for t in build_like:
        files = set(FILE_IN_TASK.findall(t["task"])) if entity_kind(t["entity"]) == "code-app" else set()
        for r in named[t["id"]]:
            for f in sorted(files) or [""]:
                key = (t["entity"], f, r)
                if key in pairs:
                    bad.append(f"{r} on {t['entity']}{' in ' + f if f else ''}: {pairs[key]} and {t['id']}")
                pairs[key] = t["id"]
    add("P09", True, "no two tasks build the same row on the same item (for a code app, the same file)", bad)

    # P10 order
    bad = []
    after = {}
    for t in tasks:
        after[t["id"]] = []
        for x in cell_list(t["needs"]):
            if x not in by_id:
                bad.append(f"{t['id']}: needs '{x}', which is not a task")
            else:
                after[t["id"]].append(x)
        for x in cell_list(t["waits on"]):
            if not Q_ID.match(x) or x not in questions:
                bad.append(f"{t['id']}: waits on '{x}', which is not a question in cases.md or the book")
        # a data move rewrites stored rows: always a one-way door with the person's question (e2e2.8)
        if t["layer"] == "data move":
            qs_ = [x for x in cell_list(t["waits on"]) if Q_ID.match(x)]
            if not qs_:
                bad.append(f"{t['id']}: a data move with no one-way question in 'waits on'; goes to: make-decisions "
                           "(S3 asks it; the planner cannot add a question)")
            elif not any(door_of.get(x) == "one-way" for x in qs_):
                bad.append(f"{t['id']}: a data move waits only on two-way questions ({', '.join(qs_)}); a data move "
                           "is a one-way door; goes to: make-decisions")
    before = {}

    def ancestors(tid, path_=()):
        if tid in before:
            return before[tid]
        if tid in path_:
            bad.append(f"loop: {' -> '.join(path_ + (tid,))}")
            return set()
        out = set()
        for x in after.get(tid, []):
            out |= {x} | ancestors(x, path_ + (tid,))
        before[tid] = out
        return out

    for t in tasks:
        ancestors(t["id"])
    objs = [t for t in tasks if t["layer"] == "object"]
    for t in tasks:
        mine = set(named[t["id"]])
        if t["layer"] == "test":
            for b in build_like:
                if mine & set(named[b["id"]]) and b["id"] not in before[t["id"]]:
                    bad.append(f"{t['id']} tests rows {b['id']} builds, but does not come after it")
        elif t["layer"] != "object":
            for o in objs:
                if mine & set(named[o["id"]]) and o["id"] not in before[t["id"]]:
                    bad.append(f"{t['id']} shares rows with object task {o['id']}, but does not come after it")
    add("P10", True, "needs has no loop; objects come before what uses them; tests after what they test; q. ids "
        "exist; every data move waits on a one-way question",
        sorted(set(bad)))

    # P11 scale and read limits
    bad = []
    for t in tasks:
        s = t["scale"]
        if blank(s):
            bad.append(f"{t['id']}: scale is blank")
        elif not s.lower().startswith("none: ") and not SCALE_WORDS.search(s):
            bad.append(f"{t['id']}: scale '{s}' names no paging, tree read or number; or write 'none: <reason>'")
    found = []
    lim = read_limits(slice_dir)
    if lim is None:
        bad.append("limits.md is missing: run decide-cases scripts/find_limits.py first")
    found += [(n, w) for n, w, _ in (lim or [])]
    found += rule_limits(B, rows)
    have = {(number(r["limit"]), r["where"]) for r in T["limits"]}
    for n, w in found:
        if (n, w) not in have:
            bad.append(f"limit {n} at {w}: no row in section 5")
    for r in T["limits"]:
        h = r["handled by"]
        n = number(r["limit"])
        if h.lower().startswith("left out: ") and len(h) > len("left out: "):
            continue
        tt = by_id.get(h)
        if not tt:
            bad.append(f"limit {r['limit']} at {r['where']}: handled by '{h}', not a task or 'left out: <reason>'")
        elif n is not None and not re.search(rf"(?<![\d,]){n:,}(?![\d,])|(?<!\d){n}(?!\d)", tt["scale"]):
            bad.append(f"limit {r['limit']} at {r['where']}: {h}'s scale does not name {r['limit']}")
    add("P11", True, "every task says its scale need, and every read limit is handled or left out with a reason",
        bad)

    # P13 rows that need no build
    bad = []
    for rid, r in nobuild.items():
        if rid not in rows:
            bad.append(f"{rid}: in section 4 but not a row of this slice")
        if rid in built:
            bad.append(f"{rid}: in section 4, but a build task names it too")
        src = r["source"]
        m = re.match(r"^see (\S+)$", src)
        if m:
            if m.group(1) not in B["defs"] and m.group(1) not in rows:
                bad.append(f"{rid}: source names {m.group(1)}, which the book does not have")
        elif not SRC.fullmatch(src):
            bad.append(f"{rid}: source '{src}' is not alias:path \"quote\" or see <id>")
        elif why := quote_found(src, alias_map):
            bad.append(f"{rid}: source does not resolve: {why}")
        if blank(r["why no build"]):
            bad.append(f"{rid}: why no build is blank")
        if blank(r["input that makes it run"]):
            bad.append(f"{rid}: no input that makes the code run (a record, a route or a test); code read is not "
                       f"proof that it does the job")
    add("P13", True, "every row that needs no build says why, with a source that resolves and the input that "
        "makes it run", bad)

    # P19 a figure that drops or shrinks work names the reading it came from, and that reading counted the
    # right thing: what the operation reads (not what it answers with), and a step's own time (not its total)
    bad = []
    ev = readings(slice_dir)
    cells = [(t["id"], "scale", t["scale"][len("none: "):], True) for t in tasks if t["scale"].lower().startswith("none: ")]
    cells += [(f"limit {r['limit']}", "handled by", r["handled by"][len("left out: "):], True) for r in T["limits"]
              if r["handled by"].lower().startswith("left out: ")]
    cells += [(rid, "why no build", r["why no build"], False) for rid, r in nobuild.items()]
    for who, col, text, cost in cells:
        own = {number(who.split(" ", 1)[-1])} if who.startswith("limit ") else set()
        bad += figure_faults(who, col, text, cost, ev, own)
    add("P19", True, "every figure that drops or shrinks work cites a reading that says what it counted, under "
        "which input", bad)

    # P16 rows from chg.md and decisions exist
    bad = []
    added = set(R["chg"]["added"])
    for rid, where in rows.items():
        if where != "cases.md" and rid not in B["defs"] and rid not in added:
            bad.append(f"{rid} ({where}): not in the book and not added by chg.md")
    for did in R["missing_decisions"]:
        bad.append(f"{did}: chg.md names it, but <book>/decisions/ has no such file")
    add("P16", True, "every row from chg.md and the decisions is in the book or added by the change", bad)

    # P20 every rule to cover has an agreed proof row in the book (the one test store). A rule that waits on an
    # open question has no row yet: R04 reports it, and it blocks nothing.
    bad, waiting = proof_stops(B, R["slice_proofs"], size_value(T, "feature") or "its feature")
    add("P20", True, "every rule to cover has an agreed proof row in <book>/data/proofs.json", bad)

    # P15 fresh size check, only when the plan needs one (size_check_reasons)
    bad = []
    rp = os.path.join(slice_dir, "tasks-review.md")
    cp = os.path.join(slice_dir, "cases.md")
    need = size_check_reasons(slice_dir, T, read_cases(cp)["rows"] if os.path.exists(cp) else None)
    if not need and not os.path.exists(rp):
        pass
    elif not os.path.exists(rp):
        bad.append(f"tasks-review.md is missing; this plan needs a fresh size check: {need[0]}")
    else:
        rv = md.front_matter(read(rp))
        if rv.get("verdict") != "pass":
            bad.append(f"verdict is '{rv.get('verdict')}', not pass")
        if str(rv.get("task_count")) != str(len(tasks)):
            bad.append(f"review saw {rv.get('task_count')} tasks; tasks.md has {len(tasks)}")
        if depth and range_of(str(rv.get("range"))) != tuple(size["range"]):
            bad.append(f"review saw range '{rv.get('range')}'; now {size['range'][0]} to {size['range'][1]}")
        stale = judged_fault(rv.get("judged"), [path])
        if stale:
            bad.append(stale)
        if not rv.get("reviewed_by") or rv.get("reviewed_by") == fm.get("planned_by"):
            bad.append("reviewed_by is blank or is the planner; the size checker must be a fresh agent")
        if not (rv.get("cost") or "").strip():
            bad.append("tasks-review.md has no cost: (reader runs, tokens, minutes), so nobody can weigh the round "
                       "against what it settled")
        goes = (rv.get("goes_to") or "").strip()
        if goes and goes != "none":
            bad.append(f"the size checker sends the slice back to {goes}: only that step can fix it "
                       "(LINE.md lesson 7); the review rounds start again after it")
    # every round's findings: a fault that rests on a figure cites the reading that settles it, and the
    # renamed files of older rounds keep the reviewer's figure beside it
    for name in sorted(os.listdir(slice_dir)):
        if re.fullmatch(r"tasks-review(?:-round-\d+)?\.md", name):
            for ln in dict(md_sections(os.path.join(slice_dir, name))).get("3. Send back", "").splitlines():
                if ln.strip() and not ln.lstrip().startswith(("None:", "<!--", "|---", "| id")):
                    bad += figure_faults(f"{name} send-back", "line", ln, True, ev)
    add("P15", final, "a fresh size checker passed this exact plan (its judged: hash matches tasks.md)", bad)

    # reports
    proved = {r for rs in proofs.values() for r in rs}
    add("R01", False, "rows to build that no proof proves",
        [r for r in rows if r not in nobuild and r not in proved and shape(r) == "rule"])
    add("R02", False, "depth only proposed; the person has not chosen it",
        [size["feature"]] if size.get("depth how") == "proposed" else [])
    add("R03", False, "tasks that wait on a person's answer",
        [f"{t['id']} waits on {x}" for t in tasks for x in cell_list(t["waits on"])])
    add("R04", False, "rules with no proof row yet, waiting on an open question", waiting)
    add("R05", False, "rules the slice touches whose row the proofs step does not write for it now: they stop nothing",
        [f"{r}: {why}" for r, why in R["slice_proofs"]["not_needed"].items()])
    return checks, len(tasks), size


def md_sections(path):
    from common import sections
    return sections(read(path))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--final", action="store_true")
    ap.add_argument("--full", action="store_true")
    ap.add_argument("--inventory", help="the code reader's inventory.json (default: <work>/inventory.json, two "
                    "folders above the slice folder)")
    a = ap.parse_args()
    checks, n, size = run(a.book, a.slice_dir, a.final, a.inventory)
    failed = False
    for cid, blocking, name, items in checks:
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {'; '.join(items[:5])}".rstrip()
              + ("" if items else f"   ({name})"))
        if a.full and len(items) > 5:
            for x in items[5:]:
                print(f"    {x}")
        if blocking and items:
            failed = True
    if size.get("range"):
        print(f"tasks {n}  range {size['range'][0]} to {size['range'][1]}  depth {size.get('depth')}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
