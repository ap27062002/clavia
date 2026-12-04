#!/usr/bin/env python3
"""Join every doctor-prd count into one health.json for a run, and copy the last run's
numbers into `last` so the page can show what changed.

    python3 make_health.py --date 2026-10-30 [--repo .]

Reads <work>/doctor/<date>/tracker.json and check.txt. Writes <work>/doctor/<date>/health.json.
"""
import argparse
import datetime
import glob
import importlib.util
import json
import os
import subprocess

HERE = os.path.dirname(os.path.realpath(__file__))


def _load(name):
    spec = importlib.util.spec_from_file_location(f"doctor_prd_{name}", os.path.join(HERE, f"{name}.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


common = _load("common")
count_book = _load("count_book")
count_work = _load("count_work")
count_unknown = _load("count_unknown")
count_sync = _load("count_sync")

SOURCES = {
    "book": "<book>/generated/coverage.md, <book>/generated/questions.md, write-prd check.py and levels.py",
    "features": "<book>/part-0-front/features.md, each feature page, <book>/data/gaps.json, tracker.json",
    "gaps": "<book>/data/gaps.json, its last commit for the scan date",
    "findings": "<book>/data/findings.json",
    "proofs": "<book>/data/proofs.json and runs.json",
    "unknown": "<work>/inventory.json, book page ids, git log",
    "pm": "<book>/generated/questions.md, <book>/data/answers.json, tracker.json; ready_to_answer from pm-loop next_questions.py",
    "sync": "tracker.json (or tracker-*.json) and lead-loop reconcile, on the working copy and on origin/main",
    "stale_files": "git log",
    "progress": "<work>/next-step/log.jsonl, <book>/data/answers.json, <work>/slices/*/questions.md and proof-results.md",
}


def lookup(health, key):
    """Value at a dotted key. A number part picks a list item, like `features.0.things`."""
    cur = health
    for part in key.split("."):
        if isinstance(cur, list):
            cur = cur[int(part)] if part.isdigit() and int(part) < len(cur) else None
        elif isinstance(cur, dict):
            cur = cur.get(part)
        else:
            return None
    return cur


def last_run(work, today):
    """health.json of the newest run before today that parses, without its own `last`.
    {} on a first run."""
    runs = sorted(p for p in glob.glob(os.path.join(work, "doctor", "*", "health.json"))
                  if os.path.basename(os.path.dirname(p)) < today.isoformat())
    for path in reversed(runs):
        try:
            prev = common.read_json(path)
        except (OSError, ValueError):
            continue
        if not isinstance(prev, dict):
            continue
        prev.pop("last", None)
        prev["run"] = dict(prev.get("run") or {}, date=os.path.basename(os.path.dirname(path)))
        return prev
    return {}


def gap_rows(book):
    """Every row of <book>/data/gaps.json, or None when there is no such file."""
    return common.rows(book, "gaps")


def add_up(*values):
    """The sum, or "not checked" when any value is "not checked"."""
    if any(v == common.NOT_CHECKED for v in values):
        return common.NOT_CHECKED
    return sum(values)


def main_problem(root, folders, main_commit):
    """A short reason when origin/main or its gaps.json cannot be read, else None."""
    if not main_commit:
        return "no origin/main"
    if common.show_on_main(root, f"{folders['book']}/data/gaps.json") is None:
        return "no gaps.json on origin/main"
    return None


def ready_to_answer(root, folders):
    """(questions a person can answer now, how many each group answers, open main questions by feature,
    answered questions not verified yet, problem). Uses pm-loop's own
    picker, so the number is the one the session cards will show: returned answers plus ready questions."""
    nq = common.load("doctor_prd_next_questions", os.path.join(common.SKILLS, "pm-loop", "scripts", "next_questions.py"))
    try:
        p = nq.pick(os.path.join(root, folders["book"]), os.path.join(root, folders["work"], "pm"))
    except (OSError, ValueError, KeyError) as e:
        return common.NOT_CHECKED, {}, {}, common.NOT_CHECKED, f"pm-loop next_questions.py could not read the book: {e}"
    return p["ready_count"], p.get("by_group", {}), p.get("open_main_by_feature", {}), len(p.get("waiting", [])), None


def decided_features(root, folders, open_main_by_feature):
    """(features ready for edge, features whose proof rows must be written), from write-prd's levels.py and
    the book's proof rows. Both start from the features whose main questions are all answered: one at depth
    small may open its edge; one with a rule that needs a proof row (prove's needs_row) and has none gets its
    rows written."""
    book = os.path.join(root, folders["book"])
    levels = common.load("doctor_prd_levels", os.path.join(common.SKILLS, "write-prd", "book", "scripts", "levels.py"))
    depths = levels.feature_depths(book)
    decided = levels.features_main_decided(depths, open_main_by_feature)
    ready = levels.features_ready_for_edge(depths, open_main_by_feature)
    if not decided:
        return ready, []
    prove = common.prove()
    B = prove.parse(book)
    rows = prove.read_book_rows(book)
    proven = {rid for r in rows.values() for rid in prove.rules_of_row(B, r)}
    pages = levels.feature_pages(B)
    unproven = {levels.feature_of_block(B, rid, pages) for rid in B["rules"]
                if rid not in proven and prove.needs_row(B, rid, pages)}
    return ready, sorted(f for f in decided if f in pages and f in unproven)


def too_big_actions(root, folders):
    """The actions with more main rules than one ticket may reach, from write-prd's levels.py: the list
    check.py R39 shows. /next-step's split step splits each one. [] with no book yet."""
    book = os.path.join(root, folders["book"])
    if not os.path.isdir(book):
        return []
    levels = common.load("doctor_prd_levels", os.path.join(common.SKILLS, "write-prd", "book", "scripts", "levels.py"))
    return sorted(levels.too_big_actions(common.prove().parse(book)))


def make_health(root, folders, today, tracker_path, check_output, skill_version):
    work_dir = os.path.join(root, folders["work"])
    issues, fetched_at, why = count_sync.read_tracker(tracker_path)
    work = count_work.count_work(root, folders, today)
    book = count_book.count_book(root, folders, check_output, gap_rows(os.path.join(root, folders["book"])), issues)
    unknown = count_unknown.count_unknown(root, folders, today, work["gaps"]["made_at"])
    sync = count_sync.count_sync(root, folders, issues, today)
    b = dict(book["book"], too_big_actions=too_big_actions(root, folders))
    tiles = {
        "one_way_doors_open": b["one_way_open"],
        "rules_unknown_or_conflict": add_up(b["rules_unknown"], b["rules_conflict"]),
        "serious_gaps": work["gaps"]["serious"],
        "open_questions": b["questions_open"],
        "tracker_drift": sync["total"],
        "days_since_gap_scan": common.days_since(work["gaps"]["made_at"], today),
    }
    ready, ready_by_group, open_main, answered_waiting, ready_problem = ready_to_answer(root, folders)
    for_edge, to_write = ([], []) if ready_problem else decided_features(root, folders, open_main)
    pm = {"questions_open": b["questions_open"], "ready_to_answer": ready, "ready_by_group": ready_by_group,
          "answered_waiting": answered_waiting,
          "ready_problem": ready_problem, "features_ready_for_edge": for_edge,
          "one_way_open": b["one_way_open"],
          "two_way_open": b["two_way_open"], "answers_7_days": work["pm_answers_7_days"],
          "awaiting_pm": sync["awaiting_pm"], "awaiting_pm_oldest_days": sync["awaiting_pm_oldest_days"]}
    main_commit = common.main_commit(root)
    return {
        "run": {"date": today.isoformat(), "main_commit": main_commit,
                "main_problem": main_problem(root, folders, main_commit),
                "tracker_read_at": fetched_at, "tracker_problem": why,
                "tickets_read": sync["tickets_read"], "skill_version": skill_version},
        "tiles": tiles, "book": b, "features": book["features"], "gaps": work["gaps"],
        "findings": work["findings"], "proofs": dict(work["proofs"], features_to_write=to_write),
        "unknown": unknown, "pm": pm,
        "sync": sync, "stale_files": work["stale_files"], "skill_todo_open": work["skill_todo_open"],
        "progress": work["progress"],
        "sources": SOURCES, "last": last_run(work_dir, today),
    }


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--date", required=True)
    ap.add_argument("--repo", default=".")
    a = ap.parse_args()
    root = os.path.abspath(a.repo)
    s = common.settings().load(root)
    folders = {k: s.get(f"folders.{k}") for k in ("book", "work", "as_built")}
    run = os.path.join(root, folders["work"], "doctor", a.date)
    version = subprocess.run(
        ["python3", os.path.join(common.SKILLS, "check-today", "scripts", "skill_version.py"), "now"],
        capture_output=True, text=True).stdout.strip()
    health = make_health(root, folders, datetime.date.fromisoformat(a.date),
                         os.path.join(run, "tracker.json"), common.read_text(os.path.join(run, "check.txt")), version)
    path = os.path.join(run, "health.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(health, fh, indent=1, ensure_ascii=False)
        fh.write("\n")
    print(path)


if __name__ == "__main__":
    main()
