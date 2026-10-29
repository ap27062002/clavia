"""Write the first draft of release.md and release-brief.md for one slice (line step S7).

Run:  python3 draft.py <slice-dir> --tenant <test tenant host> --shared <yes|no> [--force]

It reads tasks.md, nebula-brief.md and the saved build reports in build/.
It writes one section 1 row per built entity, one section 2 row per data move task,
one undo step per row plus a [live] and a [proof] step, and one watch row per move and per read limit.
Every cell a script cannot know is a <fill: ...> mark. check.py blocks until none is left.
It never overwrites a file unless --force is given.
"""
import argparse
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)

from common import (MOVED_HEADER, NEEDS_RELEASE, RELEASED_HEADER, RUNS_HEADER, WATCH_HEADER,  # noqa: E402
                    answered, is_data_move, load_slice, task_kind)


def row(cells):
    return "| " + " | ".join(c.replace("|", "\\|") for c in cells) + " |"


def table(header, rows_):
    return [row(header), "|" + "---|" * len(header)] + [row(r) for r in rows_]


def report_of(S, tids):
    """Every saved build report that holds one of these tasks, joined by ', '.
    One code app built in two briefs has two reports (for example brief.2 and brief.4)."""
    paths = [path for path, entries in sorted(S["build_reports"].items()) if entries and any(t in entries for t in tids)]
    return ", ".join(paths) if paths else "<fill: build/<brief id>.json that reports " + ", ".join(tids) + ">"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book")
    ap.add_argument("--tenant", required=True)
    ap.add_argument("--shared", required=True, choices=["yes", "no"])
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    S = load_slice(a.slice_dir, a.book)
    sid = S["id"]
    slug = sid.split(".", 1)[1] if "." in sid else sid
    if not S["tasks"]:
        sys.exit("tasks.md has no task table (id | task | side | entity ...). Send the slice back to plan-tasks.")
    # Step 1.2: no release while a one-way question is open (check.py L18)
    still_open = [q for q, d in sorted(S["questions"].items())
                  if (d.get("door") or "").strip() == "one-way" and not answered(d)]
    for q in still_open:
        print(f"warning: one-way question {q} is not answered; release waits for it (check.py L18 blocks)")

    # section 1: one row per built entity (tasks of one entity share a row)
    by_entity, order = {}, []
    moves = []
    for t in S["tasks"]:
        if t.get("side", "").strip() == "test":
            continue
        if is_data_move(t):
            moves.append(t)
            continue
        e = t.get("entity", "").strip()
        if e not in by_entity:
            by_entity[e] = []
            order.append(e)
        by_entity[e].append(t)
    released = []
    for n, e in enumerate(order, 1):
        ts = by_entity[e]
        kind = task_kind(ts[0])
        name = e.split(":", 1)[1].strip() if ":" in e else e
        rel_report = "<fill: release/<rb id>.json>" if kind in NEEDS_RELEASE else "n/a: <fill: why it is live when built>"
        released.append([f"rel.{n}", name, kind, ", ".join(t["id"] for t in ts),
                         "<fill: version or state live before>", "<fill: version or state live after>",
                         "person: <fill: name, date, where>" if a.shared == "yes" else "not shared: <fill: reason>",
                         report_of(S, [t["id"] for t in ts]), rel_report])

    moved = []
    for n, t in enumerate(moves, 1):
        e = t.get("entity", "")
        obj = e.split(":", 1)[1].strip() if ":" in e else "<fill: stored table>"
        moved.append([f"move.{n}", t.get("task", ""), obj, "<fill: the filter that picks the rows>", t["id"],
                      t.get("rows", "<fill: book id>"),
                      "<fill: q id in questions.md>" if a.shared == "yes" else "not shared: <fill: reason>",
                      "<fill: n>", "<fill: n of n (where)>", "<fill: n>", "<fill: n>", "<fill: n>", "<fill: n>",
                      "<fill: the read that counts>"])

    steps = [f"[rel.{n}] <fill: how to put {r[1]} back as it was before>" for n, r in enumerate(released, 1)]
    steps += [f"[move.{n}] <fill: how to put the moved rows back, by the ids the move saved>"
              for n, _ in enumerate(moved, 1)]
    steps += ["[live] <fill: what the new version wrote while live, how many, and what to do with each row>",
              "[proof] <fill: the proof id to run after the undo>"]

    watch = []
    for n, m in enumerate(moved, 1):
        watch.append(["<fill: the count to watch for this move>", "<fill: alarm>", "<fill: who>",
                      f"move.{n}, {m[5]}"])
    for bid, care in sorted(S["read_limits"].items()):
        watch.append(["<fill: the number that shows the limit is hit>", "<fill: alarm>", "<fill: who>",
                      f"{bid} read-limit: {care}"])

    L = ["---", f"id: release.{slug}", "kind: release", f"slice: {sid}", f"released_to: {a.tenant}",
         f"shared_tenant: {a.shared}", "released_at: <fill: yyyy-mm-dd hh:mm of the last release run>",
         "undo_tested: no", "status: draft",
         "backend_refreshed: no" if any(r[2] == "automation" for r in released)
         else "backend_refreshed: n/a: no automation released",
         "written_by: <fill: agent name>", "---", "",
         f"# Release: {sid}", "", "## 1. What was released"]
    L += table(RELEASED_HEADER, released) if released else ["<fill: no built entity found in tasks.md>"]
    L += ["", "## 2. Old data moved"]
    L += table(MOVED_HEADER, moved) if moved else ["None: no old data to move (tasks.md has no data move task)"]
    L += ["", "## 3. How to undo"] + [f"{i}. {s}" for i, s in enumerate(steps, 1)]
    L += ["", "## 4. Watch after release"]
    L += table(WATCH_HEADER, watch) if watch else ["None: <fill: reason>"]
    L += ["", "## 5. Run log"] + table(RUNS_HEADER, [])
    L.append("")

    B = ["---", f"id: release-brief.{slug}", "kind: release-brief", f"slice: {sid}", "status: draft", "---", "",
         f"# Release briefs: {sid}", "",
         "One ## heading per UnifyApps Headless agent call, in run order. Send one, read its report, then send the next.", ""]
    if moved:   # counts and dry runs come first only when there is old data to move
        B += ["## rb.1 · Count the rows each move will change, and dry-run each move", "",
              "```release-brief", "id: rb.1", "agent: ua:fde-agent", f"tenant: {a.tenant}",
              "runs: [<fill: run ids>]", "writes: no", "```", "", "### What to do", "<fill>", "",
              "### What not to touch", f"- Production: never. The tenant is {a.tenant} only.",
              "- Every row outside the move's filter.", "", "### Read-back to return", "<fill>", ""]
    else:
        B += ["<fill: one ## rb.<n> brief per release call; there is no data move, so nothing to count first>", ""]

    for name, text in (("release.md", "\n".join(L)), ("release-brief.md", "\n".join(B))):
        p = os.path.join(S["dir"], name)
        if os.path.exists(p) and not a.force:
            print(f"{name} exists; not written (use --force)")
            continue
        open(p, "w").write(text)
        print(f"wrote {name}")
    print(f"{len(released)} released items, {len(moved)} data moves, {len(steps)} undo steps, {len(watch)} watch rows")


if __name__ == "__main__":
    main()
