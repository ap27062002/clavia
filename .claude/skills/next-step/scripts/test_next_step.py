#!/usr/bin/env python3
"""Tests for next_step.py, with planted faults on small Taskboard health files.

    python3 test_next_step.py

Exit 0 only when every pick is right and every planted fault is caught.
"""
import copy
import importlib.util
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
_spec = importlib.util.spec_from_file_location("next_step", os.path.join(HERE, "next_step.py"))
ns = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ns)

FAILS = []


def check(name, cond):
    print(f"{'ok  ' if cond else 'FAIL'} {name}")
    if not cond:
        FAILS.append(name)


# A Taskboard app with a ready book, scanned gaps and nothing left to do.
CALM = {
    "run": {"tracker_problem": None},
    "book": {"things": 4, "check_block": 0},
    "pm": {"ready_to_answer": 0},
    "gaps": {"made_at": "2026-10-29"},
    "unknown": {"book_commits_since_scan": 0},
    "sync": {"total": 0, "by_status": {"done": 6}},
}


def health(**changes):
    h = copy.deepcopy(CALM)
    for dotted, value in changes.items():
        cur = h
        *path, last = dotted.split("__")
        for part in path:
            cur = cur.setdefault(part, {})
        cur[last] = value
    return h


def test_order():
    check("a calm app is done", ns.pick(CALM)["step"] == "done")
    check("no book yet: write the book",
          ns.pick(health(book__things=0, book__check_block="not checked"))["step"] == "book")
    check("a book check that could not run counts as work on the book",
          ns.pick(health(book__check_block="not checked"))["step"] == "book")
    check("questions owed come before agent work, so the person can leave",
          ns.pick(health(pm__ready_to_answer=3, sync__by_status={"dev-todo": 2}))["step"] == "questions")
    check("questions pm-loop could not read fall back to the book's open count",
          ns.pick(health(pm__ready_to_answer="not checked", pm__questions_open=2))["step"] == "questions")
    check("held questions (0 ready) do not stop agent work",
          ns.pick(health(pm__ready_to_answer=0, pm__questions_open=2, sync__by_status={"dev-todo": 1}))["step"] == "build")
    check("a tracker that could not be read comes first",
          ns.pick(health(run__tracker_problem="no tracker.json", pm__ready_to_answer=3))["step"] == "tracker")
    check("gaps never scanned: scan them", ns.pick(health(gaps__made_at=None))["step"] == "gaps")
    check("the book changed since the scan: scan again",
          ns.pick(health(unknown__book_commits_since_scan=2))["step"] == "gaps")
    check("tickets out of step with the book: sync them", ns.pick(health(sync__total=1))["step"] == "gaps")
    check("Design Todo comes before Dev Todo",
          ns.pick(health(sync__by_status={"design-todo": 1, "dev-todo": 5}))["step"] == "design")
    p = ns.pick(health(sync__by_status={"dev-todo": 5}))
    check("Dev Todo runs dev-loop's batch mode", p["step"] == "build" and p["skill"] == "dev-loop" and p["count"] == 5)
    check("In QA runs dev-loop qa", ns.pick(health(sync__by_status={"in-qa": 2}))["stage"] == "qa")
    check("every step names a skill and a stage",
          all(s["skill"] and s["stage"] and s["why"] for s in ns.STEPS))


def test_book_gate():
    h = health(book__check_block=3, sync__by_status={"dev-todo": 4})
    check("no slice starts while the book has blocking lines", ns.pick(h)["step"] == "book")
    lines = [{"run": "r1", "step": "book", "count": 3}]
    p = ns.pick(h, lines)
    check("a stuck book step does not let the build step start", p["step"] == "done")
    check("done says the book is not ready", "the book is not ready" in p["waiting"][0])
    check("the stuck step is named", p["stuck"] == [{"step": "book", "count": 3}])


def test_skip_and_stuck():
    h = health(pm__ready_to_answer=4, sync__by_status={"dev-todo": 2})
    check("'not now' to questions moves on to the build", ns.pick(h, skip=["questions"])["step"] == "build")
    ran = [{"run": "r1", "step": "build", "count": 2}]
    p = ns.pick(health(sync__by_status={"dev-todo": 2}), ran)
    check("a step whose number did not move is skipped", p["step"] == "done" and p["stuck"][0]["step"] == "build")
    check("a step whose number moved runs again",
          ns.pick(health(sync__by_status={"dev-todo": 1}), ran)["step"] == "build")
    # Planted fault: a stuck check that ignored the count would stop a step that is still moving.
    check("planted: stuck is about the same number, not the same step",
          not ns.is_stuck("build", 1, ran) and ns.is_stuck("build", 2, ran))


def test_waiting():
    p = ns.pick(health(sync__by_status={"dev-review": 2, "dev-blocked": 1, "awaiting-pm": 3}))
    check("done lists what waits on a person", p["step"] == "done" and len(p["waiting"]) == 3)
    check("a status that waits on a person is never an agent step",
          not any(s["step"] in ("dev-review", "dev-blocked") for s in ns.STEPS))
    bad = health(run__tracker_problem="sign-in failed", sync__by_status="not checked")
    p = ns.pick(bad, [{"run": "r1", "step": "tracker", "count": 1}])
    check("planted: a failed tracker read ('not checked' counts) does not crash the walk", p["step"] == "done")
    check("done says the ticket counts were not checked", "not checked: sign-in failed" in p["waiting"][0])
    edge = ns.pick(health(pm__features_ready_for_edge=["feat.labels"], sync__by_status={"dev-todo": 2}))
    check("a feature whose main part is done asks the person to open its edge, before building on",
          edge["step"] == "edge" and edge["count"] == 1 and edge["person"] is True)
    check("no feature ready for edge: no edge step",
          ns.pick(health(sync__by_status={"dev-todo": 2}))["step"] == "build")
    h = health(pm__ready_to_answer=3, pm__ready_by_group={"product": 3}, sync__by_status={"dev-todo": 2})
    check("an engineer with no engineering question goes on to build while the PM's questions wait",
          ns.pick(h, groups=["engineering"])["step"] == "build")
    check("the PM, in the product group, gets the questions step",
          ns.pick(h, groups=["product"])["step"] == "questions")
    check("with no groups, every group's questions count, as before",
          ns.pick(h)["step"] == "questions")
    p = ns.pick(health(pm__ready_to_answer=3), skip=["questions"])
    check("done lists the questions the person said not now to",
          any("not now" in w and w.startswith("3 ") for w in p["waiting"]))
    check("'not checked' never counts as a number", ns.num("not checked") is None and ns.num(True) is None)


def test_log_and_cli():
    with tempfile.TemporaryDirectory() as td:
        log = os.path.join(td, "next-step", "log.jsonl")
        ns.add_line(log, "r1", "start", 0, True, at="2026-11-02T09:00:00")
        ns.add_line(log, "r1", "build", 2, False, at="2026-11-02T09:05:00")
        ns.add_line(log, "r2", "start", 0, True, at="2026-11-03T09:00:00")
        check("the log keeps each run apart", [l["step"] for l in ns.read_log(log, "r1")] == ["start", "build"])
        hp = os.path.join(td, "health.json")
        with open(hp, "w") as fh:
            json.dump(health(sync__by_status={"dev-todo": 2}), fh)
        run = lambda *a: subprocess.run([sys.executable, os.path.join(HERE, "next_step.py"), *a],
                                        capture_output=True, text=True)
        out = run("pick", "--health", hp, "--log", log, "--run", "r1")
        check("the command line reads the log: build is stuck in r1", json.loads(out.stdout)["step"] == "done")
        out = run("pick", "--health", hp, "--log", log, "--run", "r2")
        check("in a new run the same number is not stuck", json.loads(out.stdout)["step"] == "build")
        bad = run("pick", "--health", hp, "--log", log, "--run", "r1", "--skip", "answers")
        check("planted: a skip that names no step is refused", bad.returncode != 0 and "no step named" in bad.stderr)
        bad = run("log", "--log", log, "--run", "r1", "--step", "fix-group", "--count", "1")
        check("planted: the log refuses a step that is not in the list", bad.returncode != 0)


def main():
    for t in (test_order, test_book_gate, test_skip_and_stuck, test_waiting, test_log_and_cli):
        t()
    if FAILS:
        print(f"\n{len(FAILS)} failed")
        sys.exit(1)
    print("\nall passed")


if __name__ == "__main__":
    main()
