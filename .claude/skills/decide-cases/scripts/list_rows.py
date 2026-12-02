"""Step 1 of decide-cases: list every grid row a change touches.

Run:  python3 list_rows.py <book-dir> <slice-dir> [--inventory <inventory.json>]

Reads <slice-dir>/chg.md and the book. Writes <slice-dir>/cases.md:
- the actions the change touches, and why;
- one row per required grid pair, with what the book says today;
- one row per id kept inside JSON that points at a touched thing (inventory json_id_paths; default
  <book>-work/inventory.json): a filter's rule tree, a header id in a transition rule (P10);
- answer, reason, door and source left as "todo" for the case decider. The source is never the row's own id:
  the decider writes a code quote or 'see <another id>' (C10).

Safe to run again. Rows that already have an answer keep it. "book says" is refreshed from the book.
Rows the agents added (row kind "other") and the questions section are kept.
It also writes <slice-dir>/hard-parts.md and <slice-dir>/finders/ the first time, from the templates.
"""
import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (CASES_HEADINGS, REQUIRED_FINDERS, finder_agents, required_finders, risk_of, ROW_HEADER, SECTION_OF, SKILL, TODO, TOUCHED_HEADER,  # noqa: E402
                    all_touched, json_rows, load_inventory, parse, read, read_cases, read_change, read_prompts,
                    required_rows, work_dir, write_row)

NONE_LINES = {
    "3. Ripple rows": "None: no touched action has a link to answer.",
    "4. Part-way rows": "None: no touched action is on a thing that people part way through reach.",
    "5. Step kind rows": "None: no touched action edits a list of kinds that has an outside effect.",
    "6. History rows": "None: no history rule names a touched action, and no trigger listens to what it writes.",
    "7. Other rows": "None: no other rows yet. The hard-part judge adds them.",
}


def build_rows(B, chg, old, inv=None):
    touched = all_touched(B, chg, old)
    rows, req_ids = {}, []
    for a, t in touched.items():
        for rid, kind, end, says in required_rows(B, a, t["facts"]) + json_rows(inv, a, t["facts"]["thing"]):
            req_ids.append(rid)
            prev = (old or {}).get("rows", {}).get(rid)
            if prev:
                r = dict(prev)
                r["book says"] = says
                r["row kind"], r["other end"] = kind, end
            else:
                src = TODO   # never 'see <its own id>': that made C10 pass on every row (e2e2.26)
                r = {"id": rid, "row kind": kind, "other end": end, "book says": says, "answer": TODO,
                     "reason": TODO, "question": "none", "door": TODO, "source": src}
            rows[rid] = r
    for rid, prev in (old or {}).get("rows", {}).items():   # rows the agents added, or rows no longer required
        if rid not in rows:
            rows[rid] = dict(prev)
    return touched, rows, req_ids


def render(chg, slice_id, touched, rows, old):
    old = old or {"sections": {}, "fm": {}}
    fm = old["fm"]
    out = ["---", f"id: cases.{slice_id.replace('slice.', '', 1)}", "kind: cases",
           f"slice: {slice_id}", f"change: {chg['id']}", f"status: {fm.get('status', 'draft')}", "---", "",
           f"# Cases: {slice_id}", ""]
    s1 = old["sections"].get(CASES_HEADINGS[0], "").strip() or chg["why"] or TODO
    out += [f"## {CASES_HEADINGS[0]}", s1, ""]
    out += [f"## {CASES_HEADINGS[1]}", "| " + " | ".join(TOUCHED_HEADER) + " |", "|" + "---|" * len(TOUCHED_HEADER)]
    for a, t in touched.items():
        f = t["facts"]
        out.append(f"| {a} | {f['thing']} | {f['verb']} | {t['why']} | {'yes' if f['in_book'] else 'no'} |")
    out.append("")
    for h in CASES_HEADINGS[2:7]:
        mine = [r for r in rows.values() if SECTION_OF.get(r.get("row kind"), "7. Other rows") == h]
        out.append(f"## {h}")
        if mine:
            out += ["| " + " | ".join(ROW_HEADER) + " |", "|" + "---|" * len(ROW_HEADER)]
            out += [write_row(r) for r in mine]
        else:
            out.append(NONE_LINES[h])
        out.append("")
    s8 = old["sections"].get(CASES_HEADINGS[7], "").strip() or "None: no questions yet."
    out += [f"## {CASES_HEADINGS[7]}", s8, ""]
    return "\n".join(out)


def first_hard_parts(slice_dir, slice_id, chg_id):
    path = os.path.join(slice_dir, "hard-parts.md")
    os.makedirs(os.path.join(slice_dir, "finders"), exist_ok=True)
    for f in required_finders(slice_dir):
        fp = os.path.join(slice_dir, "finders", f"{f}.md")
        if not os.path.exists(fp):
            t = read(os.path.join(SKILL, "templates", "finder.md"))
            t = t.replace("<source>", f).replace("<slice-id>", slice_id)
            with open(fp, "w") as fh:
                fh.write(t)
    if os.path.exists(path):
        return
    t = read(os.path.join(SKILL, "templates", "hard-parts.md"))
    t = t.replace("<slice-id>", slice_id).replace("<chg-id>", chg_id)
    t = re.sub(r"<!-- PROMPT ROWS -->", "\n".join(f"| {p} | {TODO} |" for p in read_prompts()), t)
    with open(path, "w") as fh:
        fh.write(t)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--inventory", help="the code reader's inventory.json (default <book>-work/inventory.json)")
    a = ap.parse_args(argv)
    chg_path = os.path.join(a.slice_dir, "chg.md")
    if not os.path.exists(chg_path):
        sys.exit(f"no chg.md in {a.slice_dir}. Run check-today (S1) first.")
    B = parse(a.book)
    chg = read_change(chg_path)
    cases_path = os.path.join(a.slice_dir, "cases.md")
    old = read_cases(cases_path) if os.path.exists(cases_path) else None
    slice_id = (old or {}).get("fm", {}).get("slice") or "slice." + os.path.basename(
        os.path.abspath(a.slice_dir)).replace("slice.", "", 1)
    inv = load_inventory(a.inventory or os.path.join(work_dir(a.book), "inventory.json"))
    touched, rows, req = build_rows(B, chg, old, inv)
    with open(cases_path, "w") as fh:
        fh.write(render(chg, slice_id, touched, rows, old))
    first_hard_parts(a.slice_dir, slice_id, chg["id"])
    todo = sum(1 for r in rows.values() if r["answer"] == TODO)
    kinds = {}
    for rid in req:
        kinds[rows[rid]["row kind"]] = kinds.get(rows[rid]["row kind"], 0) + 1
    print(f"actions touched: {len(touched)} ({', '.join(touched)})")
    print(f"required rows: {len(req)}  by kind: {kinds}")
    print(f"rows still todo: {todo}")
    n = finder_agents(len(req), a.slice_dir)
    risk = risk_of(a.slice_dir)
    if not risk:
        print("finder agents to start: 1 (a light slice: no door word, screen or part-way row in chg.md, no door gap row, and no "
              "delete, step kind or personal history row in cases.md, so one code finder writes finders/code.md and "
              "hard-parts.md, with no judge and no review)")
    else:
        print(f"finder agents to start: {n}" + (" (one finder reads all five sources in turn and writes each file)"
                                               if n == 1 else " (one per source)") + f"; risk: {risk[0]}")
    print(f"wrote {cases_path}")
    new_verbs = [x for x, t in touched.items() if t['facts']['verb'] == TODO]
    if new_verbs:
        print(f"new actions with no verb yet: {new_verbs}. Fill the verb in the table, then run this again.")


if __name__ == "__main__":
    main()
