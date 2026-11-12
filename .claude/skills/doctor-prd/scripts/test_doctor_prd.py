#!/usr/bin/env python3
"""Fixture tests for doctor-prd, with planted faults on a tiny Taskboard repo.

    python3 test_doctor_prd.py

Exit 0 only when every number is right and every planted fault is caught.
"""
import datetime
import importlib.util
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")
TODAY = datetime.date(2026, 10, 30)
FOLDERS = {"book": "prd", "work": "prd-work", "as_built": "prd-as-built"}

FAILS = []


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


def _git(root, *args):
    env = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@t", GIT_COMMITTER_NAME="t",
               GIT_COMMITTER_EMAIL="t@t", GIT_AUTHOR_DATE="2026-10-20T10:00:00",
               GIT_COMMITTER_DATE="2026-10-20T10:00:00")
    subprocess.run(["git", *args], cwd=root, check=True, capture_output=True, env=env)


def make_repo():
    """A scratch git repo from fixtures/repo, with origin/main set to its first commit.
    STATUS.md is in the first commit; a second commit then changes prd-work/, so STATUS.md
    is out of date by one commit."""
    td = tempfile.mkdtemp(prefix="doctor-prd-test-")
    root = os.path.join(td, "repo")
    shutil.copytree(os.path.join(FIXTURES, "repo"), root)
    _git(root, "init", "-q")
    _git(root, "add", "-A")
    _git(root, "commit", "-q", "-m", "start")
    _git(root, "update-ref", "refs/remotes/origin/main", "HEAD")
    with open(os.path.join(root, "prd-work", "notes", "later.md"), "w") as fh:
        fh.write("later\n")
    _git(root, "add", "-A")
    _git(root, "commit", "-q", "-m", "Nightly review: feat.tasks, 2026-10-28")
    os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(root, "product-book.json")
    tracker = os.path.join(td, "tracker.json")
    shutil.copy(os.path.join(FIXTURES, "tracker.json"), tracker)
    return root, tracker


def test_common():
    root, _ = make_repo()
    common = _load("doctor_prd_common", os.path.join(HERE, "common.py"))
    check("main commit is read", len(common.main_commit(root)) >= 7)
    check("a file on origin/main is read", '"made_at"' in (common.show_on_main(root, "prd-work/gaps/gaps.json") or ""))
    check("a missing file on origin/main is None", common.show_on_main(root, "nope.md") is None)
    sha, day = common.last_commit(root, "prd-work/STATUS.md")
    check("last commit of a file has a date", day == "2026-10-20")
    check("one commit after STATUS.md touched prd-work", common.commits_after(root, sha, "prd-work") == 1)
    check("days since", common.days_since("2026-10-20T10:00:00Z", TODAY) == 10)
    rows = common.md_table(common.read_text(os.path.join(root, "prd/generated/questions.md")), "question")
    check("md_table reads 3 rows", len(rows) == 3 and rows[0]["door"] == "one-way")
    check("reconcile loads", hasattr(common.reconcile(), "build_report"))


def test_count_book():
    root, tracker = make_repo()
    common = _load("doctor_prd_common", os.path.join(HERE, "common.py"))
    cb = _load("doctor_prd_count_book", os.path.join(HERE, "count_book.py"))
    gaps = common.read_json(os.path.join(root, "prd-work/gaps/gaps.json"))["rows"]
    issues = common.read_json(tracker)["issues"]
    check_out = "K01 block 2 task.create label.rename\nK07 report 0\nK09 report 3 a b c\n"
    out = cb.count_book(root, FOLDERS, check_out, gaps, issues)
    b = out["book"]
    check("book: rules from coverage", b["rules"] == 4 and b["rules_unknown"] == 1 and b["rules_conflict"] == 1)
    check("book: open questions", b["questions_open"] == 2 and b["one_way_open"] == 1)
    check("book: check.py block and report lines with items", b["check_block"] == 1 and b["check_report"] == 1)
    check("book: per part rows", len(b["per_part"]) == 2)
    tasks = [f for f in out["features"] if f["id"] == "feat.tasks"][0]
    check("feature: tasks has 1 thing and 1 action", tasks["things"] == 1 and tasks["actions"] == 1)
    check("feature: tasks has 1 unknown rule (planted)", tasks["rules"].get("unknown") == 1)
    check("feature: tasks gaps by severity", tasks["gaps"] == {"one-way-door": 1, "privacy": 1})
    check("feature: tasks tickets from open and closed slices", tasks["tickets_done"] == 1 and tasks["tickets_open"] == 1)
    check("feature: tasks slices are open or closed ones", tasks["slices"] == 3)
    check("feature: tasks proofs", (tasks["proofs_pass"], tasks["proofs_fail"], tasks["proofs_not_run"]) == (1, 0, 1))
    labels = [f for f in out["features"] if f["id"] == "feat.labels"][0]
    check("feature: labels has no slices and no proofs", labels["slices"] == 0 and labels["proofs_pass"] == 0
          and labels["proofs_not_run"] == 0)
    no_tracker = cb.count_book(root, FOLDERS, check_out, gaps, None)
    check("feature: no tracker -> not checked", no_tracker["features"][0]["tickets_open"] == "not checked")


def test_count_work():
    root, _ = make_repo()
    cw = _load("doctor_prd_count_work", os.path.join(HERE, "count_work.py"))
    out = cw.count_work(root, FOLDERS, TODAY)
    g = out["gaps"]
    check("gaps: by status", (g["confirmed"], g["candidate"], g["dropped"]) == (2, 1, 2))
    check("gaps: serious counts one-way-door and privacy", g["serious"] == 2)
    check("gaps: by part", g["by_part"] == {"part-2-tasks": 2})
    check("findings: 2 bugs and 1 gap", out["findings"]["by_part"]["part-2-tasks"] == {"bug": 2, "gap": 1})
    check("pm answers in last 7 days", out["pm_answers_7_days"] == 1)
    tmp = tempfile.mkdtemp()
    os.makedirs(os.path.join(tmp, "pm"))
    with open(os.path.join(tmp, "pm", "answers.md"), "w") as f:
        f.write("| question | who | date | answer |\n|---|---|---|---|\n"
                "| q.today | the PM | 2026-10-30 | yes |\n| q.future | the PM | 2026-11-02 | yes |\n")
    check("pm answers: today counts, future does not", cw.pm_answers_7_days(tmp, TODAY) == 1)
    shutil.rmtree(tmp)
    check("proofs: 1 pass, 2 not run", (out["proofs"]["pass"], out["proofs"]["not_run"]) == (1, 2))
    check("skill-todo open lines", out["skill_todo_open"] == 1)
    stale = {s["file"]: s for s in out["stale_files"]}
    check("STATUS.md is out of date (planted)", stale.get("prd-work/STATUS.md", {}).get("commits_since") == 1)


def test_count_sync_reads_edge_tickets():
    """Doctor must see an edge ticket with no issue, and must not count one filing holds back on purpose."""
    root, tracker = make_repo()
    cs = _load("doctor_prd_count_sync", os.path.join(HERE, "count_sync.py"))
    issues, _, _ = cs.read_tracker(tracker)
    gaps = os.path.join(root, "prd-work", "gaps", "gaps.json")
    with open(gaps) as fh:
        data = json.load(fh)
    edge = {"id": "g-edge", "kind": "rule-differs", "book_id": "task.create.r.edge", "part": "part-2-tasks",
            "severity": "normal", "slice": "slice.task-edge", "level": "edge", "status": "confirmed", "reason": "",
            "feature": "feat.tasks.scope.create"}
    data["rows"].append(edge)
    with open(gaps, "w") as fh:
        json.dump(data, fh)
    out = cs.count_sync(root, FOLDERS, issues, TODAY)
    check(f"planted: an edge ticket with no issue is a book gap with no ticket (got {out['missing_ticket_first']})",
          "slice.task-edge" in out["missing_ticket_first"])
    page = os.path.join(root, "prd", "part-2-tasks", "feature-tasks.md")
    with open(page) as fh:
        lines = [line for line in fh.read().splitlines() if not line.startswith("depth:")]
    lines.insert(1, "depth: small")
    with open(page, "w") as fh:
        fh.write("\n".join(lines) + "\n")
    out = cs.count_sync(root, FOLDERS, issues, TODAY)
    check(f"planted: an edge ticket held back at depth small is not counted as missing (got {out['missing_ticket_first']})",
          "slice.task-edge" not in out["missing_ticket_first"])


def test_count_unknown():
    root, _ = make_repo()
    cu = _load("doctor_prd_count_unknown", os.path.join(HERE, "count_unknown.py"))
    out = cu.count_unknown(root, FOLDERS, TODAY, "2026-10-20T10:00:00Z")
    check("inventory is 11 days old", out["inventory_days"] == 11)
    check("as-built age from its last commit", out["as_built_days"] == 10)
    check("comment has no page (planted)", out["things_no_page"] == 1)
    check("comment.add has no page; task.export is not written", out["actions_no_page"] == 1)
    nightly = {n["feature"]: n["last_review"] for n in out["nightly"]}
    check("feat.tasks had a nightly review", nightly.get("feat.tasks") == "2026-10-20")
    check("feat.labels never had one", nightly.get("feat.labels") is None and out["features_never_reviewed"] == 1)


def test_count_sync():
    root, tracker = make_repo()
    cs = _load("doctor_prd_count_sync", os.path.join(HERE, "count_sync.py"))
    issues, fetched_at, why = cs.read_tracker(tracker)
    check("tracker is read", len(issues) == 3 and fetched_at and why is None)
    out = cs.count_sync(root, FOLDERS, issues, TODAY)
    check("1: privacy gap with no ticket (planted)", out["missing_ticket_first"] == ["slice.task-archive"])
    check("2: ticket with no gap row", out["ticket_no_gap_row_first"] == ["TB-3"])
    check("3: drift on the working copy", out["drift_now"] == 2)
    check("4: done in tracker, open on main (planted)", out["done_open_on_main"] == 1)
    check("5: closed on main, ticket open", out["closed_on_main_ticket_open"] == 1)
    check("total counts distinct tickets and slices", out["total"] == 4)
    check("awaiting PM for 20 days", out["awaiting_pm"] == 1 and out["awaiting_pm_oldest_days"] == 20)
    bad = os.path.join(os.path.dirname(tracker), "bad.json")
    with open(bad, "w") as fh:
        json.dump({"unchecked": "the tracker refused the call"}, fh)
    issues, _, why = cs.read_tracker(bad)
    check("a failed read is None with a reason", issues is None and "refused" in why)
    out = cs.count_sync(root, FOLDERS, None, TODAY)
    check("a failed read is not checked, never 0 (planted)", out["total"] == "not checked" and out["drift_now"] == "not checked")


def test_make_health():
    root, tracker = make_repo()
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    check_out = "K01 block 0\n"
    h = mh.make_health(root, FOLDERS, TODAY, tracker, check_out, "git:abc files:12345678")
    t = h["tiles"]
    check("tiles: one-way doors", t["one_way_doors_open"] == 1)
    check("tiles: unknown or conflict rules", t["rules_unknown_or_conflict"] == 2)
    check("tiles: serious gaps", t["serious_gaps"] == 2)
    check("tiles: tracker drift", t["tracker_drift"] == 4)
    check("run: no main problem", h["run"]["main_problem"] is None)
    check("tiles: days since scan", t["days_since_gap_scan"] == 10)
    check("run: tracker read time", h["run"]["tracker_read_at"] == "2026-10-30T08:00:00Z")
    check("run: skill version", h["run"]["skill_version"].startswith("git:"))
    check("lookup walks lists", mh.lookup(h, "features.0.things") == 1)
    check("first run has no last", h["last"] == {})
    check("book: no action is too big for one ticket, so the split step has nothing", h["book"]["too_big_actions"] == [])
    # task.r.has-title is a rule on the task thing page with no action; it needs its row too (#282)
    check("proofs: a feature whose rules all have a proof row is not listed to write",
          h["proofs"]["features_to_write"] == [] and h["pm"]["features_ready_for_edge"] == [])
    page = os.path.join(root, "prd", "proofs.md")
    with open(page) as fh:
        kept = fh.read()
    with open(page, "w") as fh:
        fh.write(kept.replace("| task.create.r.needs-project |", "| task.create.r.due-date-in-past |"))
    h3 = mh.make_health(root, FOLDERS, TODAY, tracker, check_out, "git:abc files:12345678")
    check("planted: a decided feature whose rule lost its proof row is listed to write",
          h3["proofs"]["features_to_write"] == ["feat.tasks"])
    with open(page, "w") as fh:
        fh.write(kept)
    # A second run reads the first run's numbers as `last`.
    work = os.path.join(root, "prd-work")
    os.makedirs(os.path.join(work, "doctor", "2026-10-28"))
    old = dict(h, tiles=dict(h["tiles"], serious_gaps=5))
    with open(os.path.join(work, "doctor", "2026-10-28", "health.json"), "w") as fh:
        json.dump(old, fh)
    h2 = mh.make_health(root, FOLDERS, TODAY, tracker, check_out, "git:abc files:12345678")
    check("second run: last date", h2["last"].get("run", {}).get("date") == "2026-10-28")
    check("second run: last tile value", mh.lookup(h2["last"], "tiles.serious_gaps") == 5)


def _health_and_jobs():
    root, tracker = make_repo()
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    h = mh.make_health(root, FOLDERS, TODAY, tracker, "K01 block 0\n", "git:abc files:12345678")
    with open(os.path.join(FIXTURES, "jobs.json")) as fh:
        jobs = json.load(fh)
    return root, h, jobs


def test_build_page():
    _, h, jobs = _health_and_jobs()
    bp = _load("doctor_prd_build_page", os.path.join(HERE, "build_page.py"))
    mh_lookup = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py")).lookup
    page = bp.build_page(h, jobs, "Taskboard")
    check("page has a title", "<title>Taskboard book health</title>" in page)
    check("page shows the serious gaps tile", 'data-k="tiles.serious_gaps">2<' in page)
    check("page lists the jobs", "privacy gap on task archive" in page)
    check("page has all 10 sections", page.count('<section') == 10)
    check("page shows the steps the person took", 'data-k="progress.person_steps">' in page)
    check("page shows tickets by status", 'data-k="sync.by_status.dev-todo">' in page)
    check("page names the main commit", h["run"]["main_commit"] in page)
    check("same input, same page", page == bp.build_page(h, jobs, "Taskboard"))
    h["last"] = {"tiles": {"serious_gaps": 5}}
    keys = re.findall(r'data-k="([^"]+)"', page)
    check("every data-k key resolves", keys and all(mh_lookup(h, k) is not None for k in keys))
    check("by_severity privacy has a span", 'data-k="gaps.by_severity.privacy"' in page)
    check("stale file count has a span", 'data-k="stale_files.0.commits_since"' in page)
    check("page shows a change from the last run", "\u22123" in bp.build_page(h, jobs, "Taskboard"))


def test_checks():
    _, h, jobs = _health_and_jobs()
    bp = _load("doctor_prd_build_page", os.path.join(HERE, "build_page.py"))
    ck = _load("doctor_prd_check", os.path.join(HERE, "check.py"))
    skill = os.path.dirname(HERE)
    page = bp.build_page(h, jobs, "Taskboard")

    def failing(health, jobs_, page_):
        return {r["id"] for r in ck.run_checks(health, jobs_, page_, "Taskboard", skill) if r["items"] and r["kind"] == "block"}

    check("a clean run has no block", failing(h, jobs, page) == set())
    check("D1: a page number that differs is caught (planted)",
          "D1" in failing(h, jobs, page.replace('data-k="tiles.serious_gaps">2<', 'data-k="tiles.serious_gaps">0<')))
    check("D2: a hand-edited page is caught (planted)", "D2" in failing(h, jobs, page.replace("</main>", "<p>x</p></main>")))
    bad_jobs = {"jobs": [dict(jobs["jobs"][0], number={"key": "tiles.serious_gaps", "value": 99})]}
    check("D3: a job number not in health.json is caught (planted)",
          "D3" in failing(h, bad_jobs, bp.build_page(h, bad_jobs, "Taskboard")))
    h_bad = json.loads(json.dumps(h))
    h_bad["run"]["tracker_read_at"] = None
    h_bad["run"]["tracker_problem"] = "refused"
    h_bad["sync"]["total"] = 0
    check("D4: a failed tracker read shown as 0 is caught (planted)",
          "D4" in failing(h_bad, jobs, bp.build_page(h_bad, jobs, "Taskboard")))
    check("D5: the skill's own files name no tool or app",
          [r for r in ck.run_checks(h, jobs, page, "Taskboard", skill) if r["id"] == "D5"][0]["items"] == [])


def test_split_tracker_files():
    _, tracker = make_repo()
    cs = _load("doctor_prd_count_sync", os.path.join(HERE, "count_sync.py"))
    folder = tempfile.mkdtemp()
    data = json.load(open(tracker))
    with open(os.path.join(folder, "tracker-1.json"), "w") as fh:
        json.dump({"fetched_at": "2026-10-30T09:00:00Z", "issues": data["issues"][:2]}, fh)
    with open(os.path.join(folder, "tracker-2.json"), "w") as fh:
        json.dump({"fetched_at": "2026-10-30T08:30:00Z", "issues": data["issues"][2:]}, fh)
    issues, fetched_at, why = cs.read_tracker(os.path.join(folder, "tracker.json"))
    check("split tracker files join to 3 issues", issues is not None and len(issues) == 3 and why is None)
    check("split tracker files: earliest fetch time", fetched_at == "2026-10-30T08:30:00Z")
    with open(os.path.join(folder, "tracker-3.json"), "w") as fh:
        fh.write("{not json")
    issues, _, why = cs.read_tracker(os.path.join(folder, "tracker.json"))
    check("a broken tracker file makes the read None with a reason (planted)", issues is None and bool(why))
    with open(os.path.join(folder, "tracker.json"), "w") as fh:
        json.dump(["not", "a", "dict"], fh)
    issues, _, why = cs.read_tracker(os.path.join(folder, "tracker.json"))
    check("a tracker.json that is not a dict is None with a reason", issues is None and bool(why))
    shutil.rmtree(folder)


def test_status_names():
    root, tracker = make_repo()
    cs = _load("doctor_prd_count_sync", os.path.join(HERE, "count_sync.py"))
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    rc = cs.common.reconcile().common
    folder = tempfile.mkdtemp()
    rows = [
        {"key": "TB-7", "title": "Closed", "status": "Done", "customFields": {"Book id": "slice.task-create"}, "updatedAt": "2026-10-25T08:00:00Z", "assignees": []},
        {"key": "TB-8", "title": "Backlog", "status": "Backlog", "customFields": {}, "updatedAt": "2026-10-22T08:00:00Z", "assignees": []},
    ]
    with open(os.path.join(folder, "tracker-1.json"), "w") as fh:
        json.dump({"fetched_at": "2026-10-30T09:00:00Z", "issues": rows}, fh)
    path = os.path.join(folder, "tracker.json")
    issues, _, why = cs.read_tracker(path)
    check("a list-tool row's status name reads as its key", issues is not None and rc.ticket_status_key(issues[0]) == "done")
    check("a status name the app does not list is unknown:<name>", issues is not None and rc.ticket_status_key(issues[1]) == "unknown:Backlog")
    try:
        h = mh.make_health(root, FOLDERS, TODAY, path, "K01 block 0\n", "git:abc files:12345678")
        ok = "tiles" in h
    except Exception as e:
        print(f"  {type(e).__name__}: {e}")
        ok = False
    check("make_health does not crash on an unknown status or a ticket with no Book id", ok)
    shutil.rmtree(folder)



def test_old_settings_name_their_fix():
    """PLANTED: settings from before names replaced ids. The health step stops, and the stop names every
    setting to change and the tracker read that finds each name, so the person fixes them in one pass."""
    root, tracker = make_repo()
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    path = os.environ["PRODUCT_BOOK_SETTINGS"]
    with open(path) as fh:
        s = json.load(fh)
    s["atlas"]["statuses"]["done"] = "e_0123456789abcdef01234567"
    s["atlas"]["fields"]["severity"] = "e_1111222233334444aaaabbbb"
    with open(path, "w") as fh:
        json.dump(s, fh)
    try:
        mh.make_health(root, FOLDERS, TODAY, tracker, "K01 block 0\n", "git:abc")
        said = "no stop"
    except SystemExit as stop:
        said = str(stop)
    check(f"old settings: the stop names both settings, how to find each name, and the command that moves them "
          f"({said[:80]}...)",
          "atlas.statuses.done" in said and "atlas.fields.severity" in said
          and "fetch_statuses" in said and "fetch_custom_fields" in said and "sync_atlas.py names --reads" in said)


def test_no_origin_main():
    root, tracker = make_repo()
    _git(root, "update-ref", "-d", "refs/remotes/origin/main")
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    h = mh.make_health(root, FOLDERS, TODAY, tracker, "K01 block 0\n", "git:abc")
    s = h["sync"]
    check("no origin/main: main checks not checked (planted)",
          s["done_open_on_main"] == "not checked" and s["closed_on_main_ticket_open"] == "not checked")
    check("no origin/main: main lists empty", s["done_open_on_main_first"] == [] and s["closed_on_main_ticket_open_first"] == [])
    check("no origin/main: total counts the working copy only", s["total"] == 4)
    check("no origin/main: main_problem is set", bool(h["run"]["main_problem"]))
    ck = _load("doctor_prd_check", os.path.join(HERE, "check.py"))
    check("D4: clean when main checks are not checked", ck.d4(h) == [])
    h["sync"]["done_open_on_main"] = 0
    check("D4: main problem shown as 0 is caught (planted)", "done_open_on_main" in ck.d4(h))


def test_missing_book_files():
    root, tracker = make_repo()
    shutil.rmtree(os.path.join(root, "prd", "generated"))
    os.remove(os.path.join(root, "prd-work", "inventory.json"))
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    h = mh.make_health(root, FOLDERS, TODAY, tracker, "", "git:abc")
    nc = "not checked"
    b, t = h["book"], h["tiles"]
    check("no coverage.md: book numbers not checked (planted)",
          all(b[k] == nc for k in ("things", "actions", "rules", "rules_unknown", "rules_conflict", "questions_total"))
          and b["per_part"] == [])
    check("no questions.md: open questions not checked (planted)",
          all(b[k] == nc for k in ("questions_open", "one_way_open", "two_way_open")))
    check("empty check output: check counts not checked (planted)", b["check_block"] == nc and b["check_report"] == nc)
    check("tiles from missing files are not checked",
          all(t[k] == nc for k in ("one_way_doors_open", "rules_unknown_or_conflict", "open_questions")))
    check("no inventory.json: no-page counts not checked (planted)",
          h["unknown"]["things_no_page"] == nc and h["unknown"]["actions_no_page"] == nc)
    bp = _load("doctor_prd_build_page", os.path.join(HERE, "build_page.py"))
    ck = _load("doctor_prd_check", os.path.join(HERE, "check.py"))
    page = bp.build_page(h, {"jobs": []}, "Taskboard")
    check("missing files: page shows not checked tiles", 'data-k="tiles.open_questions">not checked<' in page)
    check("missing files: D1 is clean", ck.d1(h, page) == [])


def test_no_gaps_file():
    root, tracker = make_repo()
    os.remove(os.path.join(root, "prd-work", "gaps", "gaps.json"))
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    h = mh.make_health(root, FOLDERS, TODAY, tracker, "K01 block 0\n", "git:abc")
    nc = "not checked"
    g = h["gaps"]
    check("no gaps.json: gap counts not checked (planted)",
          all(g[k] == nc for k in ("confirmed", "candidate", "dropped", "serious")) and g["made_at"] is None)
    check("no gaps.json: tiles", h["tiles"]["serious_gaps"] == nc and h["tiles"]["days_since_gap_scan"] is None)
    check("no gaps.json: sync not checked with a problem",
          h["sync"]["total"] == nc and h["sync"]["missing_ticket"] == nc and h["sync"]["problem"] == "no gaps.json")
    f = h["features"][0]
    check("no gaps.json: features gaps empty, slices not checked", f["gaps"] == {} and f["slices"] == nc)
    bp = _load("doctor_prd_build_page", os.path.join(HERE, "build_page.py"))
    ck = _load("doctor_prd_check", os.path.join(HERE, "check.py"))
    page = bp.build_page(h, {"jobs": []}, "Taskboard")
    check("no gaps.json: page shows a dash for days since scan", 'data-k="tiles.days_since_gap_scan">—<' in page)
    check("no gaps.json: D1 is clean", ck.d1(h, page) == [])


def test_doctor_folder_is_not_stale():
    root, _ = make_repo()
    os.makedirs(os.path.join(root, "prd-work", "doctor", "2026-10-29"))
    with open(os.path.join(root, "prd-work", "doctor", "2026-10-29", "health.json"), "w") as fh:
        fh.write("{}\n")
    _git(root, "add", "-A")
    _git(root, "commit", "-q", "-m", "a doctor run")
    cw = _load("doctor_prd_count_work", os.path.join(HERE, "count_work.py"))
    stale = {s["file"]: s for s in cw.stale_files(root, "prd-work")}
    check("a doctor run commit does not make STATUS.md older", stale.get("prd-work/STATUS.md", {}).get("commits_since") == 1)


def test_page_rules():
    _, h, jobs = _health_and_jobs()
    bp = _load("doctor_prd_build_page", os.path.join(HERE, "build_page.py"))
    ck = _load("doctor_prd_check", os.path.join(HERE, "check.py"))
    h["last"] = {"features": [{"things": 7}], "tiles": {"serious_gaps": 5}}
    page = bp.build_page(h, jobs, "Taskboard")
    after = page.split('data-k="features.0.things">', 1)[1].split("</td>", 1)[0]
    check("list rows show no change", '<span class="d' not in after)
    check("tiles still show a change", "\u22123" in page)
    check("page shows the not written count", 'data-k="unknown.not_written">1<' in page)
    check("page shows gaps by kind", 'data-k="gaps.by_kind.access"' in page)
    check("page shows proofs per feature", 'data-k="features.0.proofs_pass"' in page)
    check("page names the PM wait plainly", "Oldest wait since last update (days)" in page)
    no_number = {"jobs": [{"what": "x", "skill": "lead-loop", "why_first": "y"}]}
    try:
        page2 = bp.build_page(h, no_number, "Taskboard")
        items = ck.d3(h, no_number)
    except (KeyError, TypeError) as e:
        page2, items = None, [f"crash {e!r}"]
    check("D3: a job with no number is an item, not a crash (planted)",
          page2 is not None and len(items) == 1 and not items[0].startswith("crash"))


def test_last_run_skips_broken():
    root, tracker = make_repo()
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    work = os.path.join(root, "prd-work")
    for day, text in (("2026-10-27", json.dumps({"run": {}, "tiles": {"serious_gaps": 9}})), ("2026-10-28", "{broken")):
        os.makedirs(os.path.join(work, "doctor", day))
        with open(os.path.join(work, "doctor", day, "health.json"), "w") as fh:
            fh.write(text)
    last = mh.last_run(work, TODAY)
    check("last run skips a broken health.json (planted)", last.get("run", {}).get("date") == "2026-10-27"
          and last["tiles"]["serious_gaps"] == 9)


def test_progress_and_next_step_numbers():
    """The three numbers each version is measured by, and the counts /next-step picks from."""
    root, tracker = make_repo()
    work = os.path.join(root, "prd-work")
    os.makedirs(os.path.join(work, "next-step"))
    with open(os.path.join(work, "next-step", "log.jsonl"), "w") as fh:
        fh.write('{"run": "r1", "step": "start", "count": 0, "person": true}\n')
        fh.write('{"run": "r1", "step": "build", "count": 2, "person": false}\n')
        fh.write('{"run": "r1", "step": "questions", "count": 3, "person": true}\n')
    sd = os.path.join(work, "slices", "slice.task-create")
    os.makedirs(sd)
    with open(os.path.join(sd, "questions.md"), "w") as fh:
        fh.write("```question\nid: q.a\nstatus: answered\nanswer: keep it (person: Ann, 2026-10-29)\n```\n"
                 "```question\nid: q.b\nstatus: open\nanswer: none\n```\n"
                 "```question\nid: q.c\nstatus: answered\nanswer: decided by the agent\n```\n")
    with open(os.path.join(sd, "proof-results.md"), "w") as fh:
        fh.write("| proof | round | result | evidence | kind | rule | bug |\n|---|---|---|---|---|---|---|\n"
                 "| p1 | 1 | pass | e | new | r | none |\n"
                 "| p2 | 1 | fail | e | new | r | bug: bug.x |\n"
                 "| p2 | 2 | pass | e | new | r | none |\n"
                 "| p3 | 1 | not-run | e | new | r | not-run: waits |\n")
    mh = _load("doctor_prd_make_health", os.path.join(HERE, "make_health.py"))
    h = mh.make_health(root, FOLDERS, TODAY, tracker, "K01 block 0\n", "git:abc")
    p = h["progress"]
    check("progress: steps a person took are the log lines marked person", p["person_steps"] == 2)
    check("progress: questions asked are answer rows plus slice answers by a person", p["questions_asked"] == 3)
    check("progress: a proof that passed only in round 2 is not a first-time pass (planted)",
          p["proofs_first_time"] == 1 and p["proofs_run"] == 2)
    check("sync: tickets per status key", isinstance(h["sync"]["by_status"], dict)
          and sum(h["sync"]["by_status"].values()) == h["sync"]["tickets_read"])
    check("pm: ready_to_answer is a number or not checked with a reason",
          isinstance(h["pm"]["ready_to_answer"], int)
          or (h["pm"]["ready_to_answer"] == "not checked" and h["pm"]["ready_problem"]))
    bad = os.path.join(root, "tracker-bad.json")
    with open(bad, "w") as fh:
        json.dump({"unchecked": "sign-in failed", "fetched_at": "2026-10-30T08:00:00Z"}, fh)
    h2 = mh.make_health(root, FOLDERS, TODAY, bad, "K01 block 0\n", "git:abc")
    check("sync: a failed tracker read makes by_status not checked", h2["sync"]["by_status"] == "not checked")


def test_one_answer_counts_once():
    """One question id held by 2 slices, answered once (#246, the review of PR 257): one PM row, and an
    older version's copy of the same answer in both slices' questions.md. Answered again after it came
    back: a second row. It is one question asked."""
    cw = _load("doctor_prd_count_work", os.path.join(HERE, "count_work.py"))
    work = tempfile.mkdtemp()
    os.makedirs(os.path.join(work, "pm"))
    with open(os.path.join(work, "pm", "answers.md"), "w") as fh:
        fh.write("| question | who | date | answer |\n|---|---|---|---|\n"
                 "| q.task-reminder | Ann | 2026-10-29 | cancel |\n| q.task-reminder | Ann | 2026-10-30 | send |\n")
    for s in ("slice.task-create", "slice.task-move"):
        os.makedirs(os.path.join(work, "slices", s))
        with open(os.path.join(work, "slices", s, "questions.md"), "w") as fh:
            fh.write("```question\nid: q.task-reminder\nstatus: answered\nanswer: cancel (person: Ann, 2026-10-29)\n```\n")
    check("progress: one question answered once, held by 2 slices and answered again, counts once (planted)",
          cw.questions_asked(work) == 1)
    shutil.rmtree(work)


def main():
    for name, fn in sorted(globals().items()):
        if name.startswith("test_") and callable(fn):
            fn()
    print(f"\n{len(FAILS)} failed" if FAILS else "\nall passed")
    sys.exit(1 if FAILS else 0)


if __name__ == "__main__":
    main()
