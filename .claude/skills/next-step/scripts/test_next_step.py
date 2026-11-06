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


def names(p):
    return [s["step"] for s in p["steps"]]


def first(p):
    return p["steps"][0]["step"]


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
    check("a calm app is done", names(ns.pick(CALM)) == ["done"])
    check("no book yet: write the book",
          first(ns.pick(health(book__things=0, book__check_block="not checked"))) == "book")
    check("a book check that could not run counts as work on the book",
          first(ns.pick(health(book__check_block="not checked"))) == "book")
    check("questions owed come before agent work, so the person can leave",
          names(ns.pick(health(pm__ready_to_answer=3, sync__by_status={"dev-todo": 2}))) == ["questions", "build"])
    check("questions pm-loop could not read fall back to the book's open count",
          first(ns.pick(health(pm__ready_to_answer="not checked", pm__questions_open=2))) == "questions")
    check("held questions (0 ready) do not stop agent work",
          names(ns.pick(health(pm__ready_to_answer=0, pm__questions_open=2, sync__by_status={"dev-todo": 1}))) == ["build"])
    check("a tracker that could not be read comes first",
          first(ns.pick(health(run__tracker_problem="no tracker.json", pm__ready_to_answer=3))) == "tracker")
    check("gaps never scanned: scan them", first(ns.pick(health(gaps__made_at=None))) == "gaps")
    check("the book changed since the scan: scan again",
          first(ns.pick(health(unknown__book_commits_since_scan=2))) == "gaps")
    check("tickets out of step with the book: sync them", first(ns.pick(health(sync__total=1))) == "gaps")
    check("no step waits on a designer: tickets go from gaps to build",
          ns.STEP_NAMES == ["tracker", "questions", "edge", "book", "split", "proofs", "gaps", "build", "check"])
    p = ns.pick(health(proofs__features_to_write=["feat.labels", "feat.tasks"], sync__by_status={"dev-todo": 2}))
    check("features whose book is ready get their proof rows written before any build, by an agent",
          [(s["step"], s["count"], s["person"]) for s in p["steps"]] == [("proofs", 2, False), ("build", 2, False)]
          and p["steps"][0]["skill"] == "write-proofs")
    check("planted: a feature with every rule covered is not a proofs step",
          names(ns.pick(health(proofs__features_to_write=[]))) == ["done"])
    p = ns.pick(health(sync__by_status={"dev-todo": 5}))["steps"][0]
    check("Dev Todo runs dev-loop's batch mode", p["step"] == "build" and p["skill"] == "dev-loop" and p["count"] == 5)
    check("In QA runs dev-loop qa", ns.pick(health(sync__by_status={"in-qa": 2}))["steps"][0]["stage"] == "qa")
    p = ns.pick(health(gaps__made_at=None, sync__by_status={"dev-todo": 5, "in-qa": 2}))
    check("every open step is listed, with its count, in order",
          [(s["step"], s["count"]) for s in p["steps"]] == [("gaps", 1), ("build", 5), ("check", 2)])
    check("every step names a skill and a stage",
          all(s["skill"] and s["stage"] and s["why"] for s in ns.STEPS))
    check("every step is open to anyone or to groups every app has",
          all(s["for"] is None or set(s["for"]) <= set(ns._groups.BUILT_IN) for s in ns.STEPS + [ns.DONE]))


# Every kind of step at once: a product question, a feature ready for edge, gaps, Dev Todo, In QA.
BUSY = health(pm__ready_to_answer=3, pm__ready_by_group={"product": 3}, pm__features_ready_for_edge=["feat.labels"],
              sync__total=1, sync__by_status={"dev-todo": 5, "in-qa": 2})
NO_PERSON = {"tracker", "book", "split", "proofs", "gaps"}


def product_sees_only_product():
    return set(names(ns.pick(BUSY, groups=["product"]))) <= {"questions", "edge"} | NO_PERSON


def engineering_sees_only_build():
    return set(names(ns.pick(BUSY, groups=["engineering"]))) <= {"edge", "build", "check"} | NO_PERSON


def planted(step, key, value, still_holds):
    """Change one STEPS row, and return whether the check still passes (it must not)."""
    row = next(s for s in ns.STEPS if s["step"] == step)
    old = row[key]
    row[key] = value
    try:
        return still_holds()
    finally:
        row[key] = old


def test_groups():
    check("the product group sees questions, edge and the no-person steps",
          names(ns.pick(BUSY, groups=["product"])) == ["questions", "edge", "gaps"] and product_sees_only_product())
    check("planted: build open to anyone would show build to the product group",
          not planted("build", "for", None, product_sees_only_product))
    check("the engineering group sees edge, build, check and the no-person steps (anyone may open edge)",
          names(ns.pick(BUSY, groups=["engineering"])) == ["edge", "gaps", "build", "check"] and engineering_sees_only_build())
    check("planted: check open to anyone would show check to the product group",
          not planted("check", "for", None, product_sees_only_product))
    p = ns.pick(health(pm__ready_to_answer=5, pm__ready_by_group={"product": 3, "engineering": 2}), groups=["engineering"])
    check("an engineer sees only the questions their group answers",
          (p["steps"][0]["step"], p["steps"][0]["count"]) == ("questions", 2))
    check("a person in both groups sees both kinds of work",
          names(ns.pick(BUSY, groups=["product", "engineering"])) == ["questions", "edge", "gaps", "build", "check"])
    check("a group the app adds (legal) sees its questions and the no-person steps",
          names(ns.pick(health(pm__ready_to_answer=1, pm__ready_by_group={"legal": 1}, sync__by_status={"dev-todo": 2}),
                        groups=["legal"])) == ["questions"])
    check("with no groups, every open step is listed, as before",
          names(ns.pick(BUSY)) == ["questions", "edge", "gaps", "build", "check"])
    check("with nothing left, the product group accepts Done work",
          ns.pick(CALM, groups=["product"])["steps"][0]["stage"].startswith("review-done"))
    check("with nothing left, an engineer gets the page, never the product's accept review",
          ns.pick(CALM, groups=["engineering"])["steps"][0]["skill"] == "doctor-prd")


def test_book_gate():
    h = health(book__check_block=3, sync__by_status={"dev-todo": 4})
    p = ns.pick(h)
    check("no slice starts while the book has blocking lines", names(p) == ["book"])
    check("the build waits on the book, and says so", "4 tickets in Dev Todo, once the book is ready" in p["waiting"])
    lines = [{"run": "r1", "step": "book", "count": 3}]
    p = ns.pick(h, lines)
    check("a stuck book step does not let the build step start", names(p) == ["done"])
    check("done says the book is not ready", "the book is not ready" in p["waiting"][0])
    h = health(book__check_block=3, proofs__features_to_write=["feat.labels"])
    check("planted: proof rows are not written from a book that fails its check (fix from the 4a review)",
          names(ns.pick(h)) == ["book"] and "feat.labels" not in str(ns.pick(h)["steps"]))
    check("the stuck step is named", p["stuck"] == [{"step": "book", "count": 3}])


def test_skip_and_stuck():
    h = health(pm__ready_to_answer=4, sync__by_status={"dev-todo": 2})
    check("'not now' to questions leaves the build", names(ns.pick(h, skip=["questions"])) == ["build"])
    ran = [{"run": "r1", "step": "build", "count": 2}]
    p = ns.pick(health(sync__by_status={"dev-todo": 2}), ran)
    check("a step whose number did not move is left out", names(p) == ["done"] and p["stuck"][0]["step"] == "build")
    check("a step whose number moved runs again",
          names(ns.pick(health(sync__by_status={"dev-todo": 1}), ran)) == ["build"])
    # Planted fault: a stuck check that ignored the count would stop a step that is still moving.
    check("planted: stuck is about the same number, not the same step",
          not ns.is_stuck("build", 1, ran) and ns.is_stuck("build", 2, ran))


def test_waiting():
    p = ns.pick(health(sync__by_status={"dev-review": 2, "dev-blocked": 1, "awaiting-pm": 3}))
    check("done lists what waits on a person", names(p) == ["done"] and len(p["waiting"]) == 3)
    check("a status that waits on a person is never an agent step",
          not any(s["step"] in ("dev-review", "dev-blocked") for s in ns.STEPS))
    bad = health(run__tracker_problem="sign-in failed", sync__by_status="not checked")
    p = ns.pick(bad, [{"run": "r1", "step": "tracker", "count": 1}])
    check("planted: a failed tracker read ('not checked' counts) does not crash the walk", names(p) == ["done"])
    check("done says the ticket counts were not checked", "not checked: sign-in failed" in p["waiting"][0])
    edge = ns.pick(health(pm__features_ready_for_edge=["feat.labels"], sync__by_status={"dev-todo": 2}))["steps"][0]
    check("a feature whose main questions are answered asks the person to open its edge, before building on",
          edge["step"] == "edge" and edge["count"] == 1 and edge["person"] is True and "answered" in edge["why"]
          and "built" not in edge["why"])
    check("no feature ready for edge: no edge step",
          names(ns.pick(health(sync__by_status={"dev-todo": 2}))) == ["build"])
    h = health(pm__ready_to_answer=3, pm__ready_by_group={"product": 3}, sync__by_status={"dev-todo": 2})
    check("an engineer with no engineering question sees the build, not the PM's questions",
          names(ns.pick(h, groups=["engineering"])) == ["build"])
    check("with no groups, every group's questions count, as before",
          ns.pick(h)["steps"][0]["count"] == 3)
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
        check("the command line reads the log: build is stuck in r1", names(json.loads(out.stdout)) == ["done"])
        out = run("pick", "--health", hp, "--log", log, "--run", "r2")
        check("in a new run the same number is not stuck", names(json.loads(out.stdout)) == ["build"])
        bad = run("pick", "--health", hp, "--log", log, "--run", "r1", "--skip", "answers")
        check("planted: a skip that names no step is refused", bad.returncode != 0 and "no step named" in bad.stderr)
        bad = run("log", "--log", log, "--run", "r1", "--step", "fix-group", "--count", "1")
        check("planted: the log refuses a step that is not in the list", bad.returncode != 0)
        out = run("pick", "--health", hp, "--log", log, "--run", "r2", "--groups", "product")
        check("the command line passes --groups: the product group does not see the build",
              names(json.loads(out.stdout)) == ["done"])


# The Taskboard settings doctor-prd's tests use: ticket prefix TB, status names like "Dev Todo".
TASKBOARD = os.path.join(HERE, "..", "..", "doctor-prd", "fixtures", "repo", "product-book.json")


def command(h, words, tickets=None):
    """Run `pick --command` with a tracker read beside health.json; tickets: key -> status name."""
    with tempfile.TemporaryDirectory() as td:
        hp = os.path.join(td, "health.json")
        with open(hp, "w") as fh:
            json.dump(h, fh)
        if tickets is not None:
            with open(os.path.join(td, "tracker.json"), "w") as fh:
                json.dump({"fetched_at": "2026-11-03T08:00:00Z",
                           "issues": [{"key": k, "title": "t", "status": v} for k, v in tickets.items()]}, fh)
        out = subprocess.run([sys.executable, os.path.join(HERE, "next_step.py"), "pick", "--health", hp,
                              "--log", os.path.join(td, "log.jsonl"), "--run", "r1", "--command", words],
                             capture_output=True, text=True, env={**os.environ, "PRODUCT_BOOK_SETTINGS": TASKBOARD})
        return json.loads(out.stdout) if out.returncode == 0 else {"error": out.stderr}


def test_command():
    board = {"TB-12": "Dev Todo", "TB-13": "Done", "TB-14": "Dev Review", "TB-15": "In Dev"}
    p = command(CALM, "TB-12", board)
    check("--command TB-12 in Dev Todo runs dev-loop's build for that ticket",
          p.get("step") == "build" and p.get("skill") == "dev-loop" and p.get("ticket") == "TB-12")
    p = command(CALM, "TB-12", {**board, "TB-12": "Done"})
    check("planted: TB-12 in Done is never sent to the build; it goes to the accept review",
          p.get("step") == "done" and p.get("skill") == "pm-loop")
    check("a key in small letters is the same key", command(CALM, "tb-12", board).get("step") == "build")
    p = command(CALM, "TB-14", board)
    check("a ticket waiting on a person runs no step, and says what it waits on",
          p.get("step") is None and "pull requests to review" in p.get("why", ""))
    check("a ticket in a status no step works on runs nothing", command(CALM, "TB-15", board).get("step") is None)
    p = command(CALM, "TB-16", {**board, "TB-16": "Parked"})
    check("a status the settings do not name runs nothing, and names the setting",
          p.get("step") is None and "atlas.statuses" in p.get("why", ""))
    p = command(CALM, "TB-99", board)
    check("an unknown key runs nothing and says it is not in the tracker read",
          p.get("step") is None and "not in the tracker read" in p.get("why", ""))
    p = command(health(book__check_block=2), "TB-12", board)
    check("a ticket key does not start a slice while the book blocks", p.get("step") == "book")
    p = command(CALM, "TB-12", None)
    check("no tracker read: the key goes to the tracker step", p.get("step") == "tracker")
    p = command(CALM, "TB-12 breaks when a label is deleted", board)
    check("words that only start with a key are words, not a ticket",
          [c["choice"] for c in p.get("choices", [])] == ["feature", "bug"])
    p = command(CALM, "a team chat with threads", board)
    check("words give the two choices, a feature or a bug, and no menu",
          [c["step"] for c in p.get("choices", [])] == ["book", "build"] and "steps" not in p)
    p = command(health(book__things=0), "a word game for two players", board)
    check("with no book yet, the feature choice is write-prd Way 2", "Way 2" in p["choices"][0]["stage"])


SKILLS = os.path.dirname(os.path.dirname(HERE))


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def test_split():
    """The sample book (Taskboard) with task.remind grown to 11 main rules: check R39 lists it, doctor-prd's
    make_health.py puts the same list in health.json, and the split step runs write-prd Way 3 for it."""
    tb = _load("dev_loop_taskboard_book", os.path.join(SKILLS, "dev-loop", "scripts", "taskboard_book.py"))
    mh = _load("doctor_prd_make_health", os.path.join(SKILLS, "doctor-prd", "scripts", "make_health.py"))
    sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
    import check as book_check

    def listed(edits):
        """(the actions check R39 names, the book's health.json too_big_actions) for the sample book with edits."""
        book = tb.copy_book(edits)
        r39 = book_check.run(book, None, build_check=False)["R39"]["items"]
        return [line.split()[0] for line in r39], mh.too_big_actions(os.path.dirname(book), {"book": "book"})

    r39, actions = listed(tb.more_main_rules(9))
    check("the sample book with 11 main rules on task.remind: R39 and health.json name it, and only it",
          r39 == actions == ["task.remind"])
    p = ns.pick(health(book__too_big_actions=actions, sync__by_status={"dev-todo": 2}))
    split = p["steps"][0]
    check("an action R39 lists gives a split step before the build, run by an agent through write-prd Way 3",
          names(p) == ["split", "build"] and split["count"] == 1 and split["person"] is False
          and split["skill"] == "write-prd" and "Way 3" in split["stage"] and "one action per trigger" in split["stage"]
          and "fresh reviewer" in split["stage"])
    p = ns.pick(health(book__too_big_actions=actions, proofs__features_to_write=["feat.tasks"], gaps__made_at=None))
    check("the split comes before proof rows and the gap scan, so each new action gets its own slice",
          names(p) == ["split", "proofs", "gaps"])
    r39, actions = listed(tb.more_main_rules(8))
    check("planted: 10 main rules fit one ticket, so nothing is listed and there is no split step",
          r39 == actions == [] and names(ns.pick(health(book__too_big_actions=actions))) == ["done"])
    removed = (tb.TASK_REMIND, "reads: [project]\nstatus: draft\n", "reads: [project]\nstatus: removed\n")
    r39, actions = listed(tb.more_main_rules(9) + [removed])
    check("planted: a removed action is never split, however many rules it kept", r39 == actions == [])
    p = ns.pick(health(book__too_big_actions=["task.remind"], book__check_block=2))
    check("planted: no split while the book has blocking lines; the book step runs first",
          names(p) == ["book"] and any("once the book is ready" in w and "split" in w for w in p["waiting"]))
    check("a health.json from before this step (no too_big_actions) gives no split step",
          names(ns.pick(CALM)) == ["done"])


def main():
    for t in (test_order, test_groups, test_book_gate, test_skip_and_stuck, test_waiting, test_log_and_cli,
              test_command, test_split):
        t()
    if FAILS:
        print(f"\n{len(FAILS)} failed")
        sys.exit(1)
    print("\nall passed")


if __name__ == "__main__":
    main()
