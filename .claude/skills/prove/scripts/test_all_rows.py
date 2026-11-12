"""Test all_rows.py, the nightly run of every agreed row, on the Taskboard sample book, with planted faults.
The Test Studio replies are fakes in the shapes the app-testing MCP answers: fetch_test_cases rows
({id, name}) and fetch_run_executions rows ({columns: {ID, TEST_CASE_ID, STATUS, TEST_SUITE_RUN_ID}}),
once as plain JSON and once as the raw MCP reply (one text item).

Run:  python3 test_all_rows.py
Exit code 1 if any test fails.
"""
import importlib.util
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
from common import done, read_book_rows, run_of, set_cells  # noqa: E402

FIX = os.path.join(HERE, "fixtures")
SEED = os.path.join(os.path.dirname(os.path.dirname(HERE)), "scan-gaps", "scripts", "seed.py")
DATE = "2026-11-03"
EXTRA = [
    '| proof.task-board-shows-label | task.r.labels-kept | "task T1 names label L1" | '
    '"actor.member Ben opens screen.task-board" | "screen: T1 shows L1; stored: T1 still names L1; '
    'fail if: T1 shows no label" | screen, stored | agreed | not run | none yet | n/a: written from the book |',
    '| proof.label-rename-draft | label.delete.r.in-use | "label L1" | "actor.member Ben renames L1" | '
    '"screen: L1 shows its new name; fail if: the old name shows" | screen | draft | not run | none yet | '
    'n/a: written from the book |',
    '| proof.label-rename-unique | label.rename.r.unique | "labels L1 and L2" | "actor.member Ben renames L2 to L1 on '
    'screen.labels" | "screen: the dialog says L1 is taken; fail if: two labels are named L1" | screen | agreed | '
    'not run | none yet | n/a: written from the book |',
]
fails = []


def ok(name, cond, detail=""):
    print(f"{'ok  ' if cond else 'FAIL'} {name}{(': ' + str(detail)[:200]) if detail and not cond else ''}")
    if not cond:
        fails.append(name)


def fresh():
    root = tempfile.mkdtemp(prefix="all-rows-test-")
    shutil.copytree(os.path.join(FIX, "book"), os.path.join(root, "book"))
    shutil.copytree(os.path.join(FIX, "book-work"), os.path.join(root, "book-work"))
    page = os.path.join(root, "book", "proofs.md")
    with open(page) as fh:
        text = fh.read().rstrip("\n")
    with open(page, "w") as fh:
        fh.write(text + "\n" + "\n".join(EXTRA) + "\n")
    return root, os.path.join(root, "book"), os.path.join(root, "book-work")


def run(*args):
    p = subprocess.run([sys.executable, os.path.join(HERE, "all_rows.py"), *args], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def dump(root, name, data):
    path = os.path.join(root, name)
    with open(path, "w") as fh:
        json.dump(data, fh)
    return path


def rows(book):
    return read_book_rows(os.path.join(book, "proofs.md"))


def test_plan():
    root, book, work = fresh()
    out = os.path.join(root, "night")
    code, text = run("plan", "--book", book, "--out", out)
    p = json.load(open(os.path.join(out, "plan.json")))
    made = [m["proof"] for m in p["make"]]
    ok("plan: an agreed screen row with no case is a case to make", "proof.label-delete-names-tasks" in made, made)
    ok("plan: a screen and stored row is a case to make and a backend row",
       "proof.task-board-shows-label" in made and "proof.task-board-shows-label" in p["backend"], p)
    ok("planted: a stored-only row gets no Test Studio case", "proof.task-labels-kept" not in made, made)
    ok("planted: a draft row is waiting, never made or run", p["waiting"] == ["proof.label-rename-draft"]
       and "proof.label-rename-draft" not in made, p["waiting"])
    src = open(os.path.join(out, "cases-to-make.md")).read()
    ok("plan: the case source holds the row's expected word for word",
       "## proof.label-delete-names-tasks" in src and "the dialog says Can't delete L1 and lists T1 and T2" in src, src)
    ok("plan: prints the count by oracle", code == 0 and "agreed rows with oracle screen: 2" in text, text)
    sd = os.path.join(work, "slices", "slice.label-delete-in-use")
    run("plan", "--book", book, "--out", out, "--slice", sd)
    p = json.load(open(os.path.join(out, "plan.json")))
    ok("planted: --slice leaves out a row the slice does not prove",
       "proof.label-rename-unique" not in [m["proof"] for m in p["make"]] and "proof.label-rename-draft" not in p["waiting"]
       and "proof.label-delete-names-tasks" in [m["proof"] for m in p["make"]], p)


def test_cases():
    root, book, work = fresh()
    reply = [{"id": "tc-1", "name": "TB-001 | proof.label-delete-names-tasks"},
             {"id": "tc-9", "name": "TB-009 | Login works"},
             {"id": "tc-2", "name": "TB-002 | proof.task-board-shows-label"}]
    code, text = run("cases", "--book", book, "--cases", dump(root, "cases.json", reply))
    r = rows(book)
    ok("cases: the case id goes into the row its name names", r["proof.label-delete-names-tasks"]["test case"] == "tc-1", r)
    ok("cases: a case with no proof id in its name changes no row", "tc-9" not in text, text)
    again = [{"id": "tc-7", "name": "TB-007 | proof.label-delete-names-tasks"}]
    raw = {"content": [{"type": "text", "text": json.dumps({"objects": again})}]}
    run("cases", "--book", book, "--cases", dump(root, "cases2.json", raw))
    ok("planted: a row that has a case keeps it", rows(book)["proof.label-delete-names-tasks"]["test case"] == "tc-1",
       rows(book)["proof.label-delete-names-tasks"])
    out = os.path.join(root, "night")
    run("plan", "--book", book, "--out", out)
    p = json.load(open(os.path.join(out, "plan.json")))
    ok("cases: a row with a case is now run, not made", sorted(p["run"]) == ["tc-1", "tc-2"] and [m["proof"] for m in p["make"]] == ["proof.label-rename-unique"], p)
    return root, book, work


def execution(case, status, run_id="run-1", ex="ex-1", why=""):
    return {"columns": {"ID": ex, "TEST_CASE_ID": case, "STATUS": status, "TEST_SUITE_RUN_ID": run_id,
                        "ERROR_SUMMARY": why}}


def test_record():
    root, book, work = test_cases()
    executions = dump(root, "executions.json", {"objects": [
        execution("tc-1", "PASSED", ex="ex-1"),
        execution("tc-2", "FAILED", ex="ex-2", why="no text L1 on the page")]})
    results = dump(root, "results.json", {"results": [
        {"id": "t1", "rule": "label.delete.r.in-use", "status": "pass"},
        {"id": "t2", "rule": "task.r.labels-kept", "status": "fail", "why": "T1 names no label after the save"}]})
    report = os.path.join(work, "nightly", DATE, "report.json")
    code, text = run("record", "--book", book, "--work", work, "--date", DATE, "--executions", executions,
                     "--results", results, "--report", report, "--root", root)
    r = rows(book)
    res = {pid: run_of(row["last run"])[0] for pid, row in r.items()}
    ok("record: a passed case is a pass", res["proof.label-delete-names-tasks"] == "pass", res)
    ok("record: a backend row whose test rows passed is a pass", res["proof.label-delete-refused"] == "pass", res)
    ok("record: a failed backend test row fails the row", res["proof.task-labels-kept"] == "fail", res)
    ok("planted: a row with a passing screen part and a failing stored part fails",
       res["proof.task-board-shows-label"] == "fail", res)
    ok("planted: a rule with no backend test row is not run, and keeps its last run",
       r["proof.task-open-keeps"]["last run"] == "not run", r["proof.task-open-keeps"])
    ok("planted: a draft row is not touched", r["proof.label-rename-draft"]["last run"] == "not run")
    evidence = run_of(r["proof.label-delete-names-tasks"]["last run"])[2]
    ok("record: the evidence is the night's report, from the repo root",
       evidence == f"book-work/proof-runs/{DATE}.md" and os.path.isfile(os.path.join(root, evidence)), evidence)
    ok("record: done holds for a passed row from the repo root, for a slice released that night",
       done({"p": r["proof.label-delete-names-tasks"]}, root, DATE)[0])
    rep = open(os.path.join(root, evidence)).read()
    ok("record: the report names the Test Studio run and execution of each case",
       "run run-1 execution ex-1 PASSED" in rep and "no text L1 on the page" in rep, rep)
    ok("planted (#281): a failed backend test row keeps its why in the report",
       "t2 fail (T1 names no label after the save)" in rep, rep)
    ok("record (#281): the report says what ran tonight",
       "Test Studio: 2 executions read · backend: 2 test rows read" in rep, rep)
    counts = json.load(open(report))["counts"]
    ok("record: counts go into report.json", counts.get("rows_pass") == 2 and counts.get("rows_fail") == 2
       and counts.get("rows_not_run") == 2 and counts.get("rows_waiting") == 1, counts)
    findings = os.path.join(work, "findings", "part-1-work.md")
    text1 = open(findings).read() if os.path.exists(findings) else ""
    ok("record: each failed row gets one bug line in its part's findings file",
       text1.count("failed in the nightly run") == 2 and "proof.task-labels-kept failed" in text1, text1)
    ok("planted (#281): a bug line keeps what was seen, so its reviewer knows why the row failed",
       "seen 0 of 1 backend test rows passed: t2 fail (T1 names no label after the save)" in text1
       and "no text L1 on the page" in text1, text1)
    run("record", "--book", book, "--work", work, "--date", DATE, "--executions", executions,
        "--results", results, "--report", report, "--root", root)
    ok("planted: a second record of the same night adds no bug line",
       open(findings).read().count("failed in the nightly run") == 2)
    ok("planted: a second record of the same night counts once", json.load(open(report))["counts"]["rows_pass"] == 2)
    code = ("import json, sys, seed; print(json.dumps([[r['kind'], r['code_does']] for r in seed.rows(sys.argv[1])]))")
    seeded = json.loads(subprocess.run([sys.executable, "-c", code, findings], capture_output=True, text=True,
                                       cwd=os.path.dirname(SEED)).stdout or "[]")
    ok("record: scan-gaps seeds each bug line as a candidate naming the row's rule (the one way in)",
       len(seeded) == 2 and all(k == "rule-differs" for k, _ in seeded)
       and any("task.r.labels-kept" in w and "proof.task-labels-kept" in w for _, w in seeded), seeded)


def test_record_unsettled():
    root, book, work = test_cases()
    executions = dump(root, "executions.json", [execution("tc-1", "RUNNING")])
    code, text = run("record", "--book", book, "--work", work, "--date", DATE, "--executions", executions,
                     "--root", root)
    r = rows(book)
    ok("planted: a case still running is not a pass", r["proof.label-delete-names-tasks"]["last run"] == "not run", r)
    ok("planted: a case missing from the run is not a pass", r["proof.task-board-shows-label"]["last run"] == "not run")
    ok("planted (#281): with no backend results, a backend row says it was planned but did not run",
       "planned but did not run (record got no --results)" in open(os.path.join(work, "proof-runs", f"{DATE}.md")).read())
    ok("planted (#281): a backend run the plan holds and record did not get makes record exit 1",
       code == 1 and "backend: planned but did not run" in text, text)


def pr_body_of(report):
    spec = importlib.util.spec_from_file_location(
        "pr_body", os.path.join(os.path.dirname(os.path.dirname(HERE)), "lead-loop", "scripts", "pr_body.py"))
    pb = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pb)
    rep = json.load(open(report))
    rep.update(date=DATE, feature="label")
    _, text, draft = pb.body(rep)
    return text, draft


def test_record_planned_but_did_not_run():
    """#281: a crash night. The plan holds 2 case ids and 4 backend rows, and record got no run file.
    That is a night that was planned but did not run, never a night with nothing to run."""
    root, book, work = test_cases()
    report = os.path.join(work, "nightly", DATE, "report.json")
    code, text = run("record", "--book", book, "--work", work, "--date", DATE, "--report", report, "--root", root)
    path = os.path.join(work, "proof-runs", f"{DATE}.md")
    rep = open(path).read() if os.path.exists(path) else ""
    ok("planted: a crash night still writes the night's report", bool(rep), text)
    ok("planted: the report says at the top that the plan was not run",
       rep.index("**Test Studio: planned but did not run: the plan has 2 case ids to run") < rep.index("pass 0")
       if "**Test Studio: planned but did not run" in rep else False, rep)
    ok("planted: the report names the backend run as planned but not run",
       "**backend: planned but did not run: the plan has 4 rows with a backend part" in rep, rep)
    ok("planted: a crash night never prints the words of a night with nothing to run",
       "nothing to run tonight" not in rep and "nothing to run tonight" not in text, rep)
    ok("planted: each row says why it did not run",
       "case tc-1: planned but did not run (record got no --executions)" in rep, rep)
    ok("planted: record exits 1 and prints each missed run",
       code == 1 and "Test Studio: planned but did not run" in text and "backend: planned but did not run" in text, text)
    failures = json.load(open(report)).get("failures") if os.path.exists(report) else None
    ok("planted: report.json gets an N4 failure for each missed run",
       [f["step"] for f in failures or [] if "planned but did not run" in f["what"]] == ["N4", "N4"], failures)
    body, draft = pr_body_of(report)
    ok("planted: the nightly PR is a draft, and its body says the night did not run",
       draft and "**Failed steps**" in body and "step N4: Test Studio: planned but did not run" in body, body)
    executions = dump(root, "executions.json", [execution("tc-1", "PASSED"), execution("tc-2", "PASSED", ex="ex-2")])
    results = dump(root, "results.json", {"results": []})
    run("record", "--book", book, "--work", work, "--date", DATE, "--executions", executions, "--results", results,
        "--report", report, "--root", root)
    ok("planted: a second record that got both runs drops the failures",
       json.load(open(report)).get("failures") == [], json.load(open(report)))


def test_record_nothing_planned():
    """#281: a night with nothing planned stays clean: no failure, and the report says there was nothing to run."""
    root, book, work = fresh()
    set_cells(os.path.join(book, "proofs.md"), {pid: {"status": "draft"} for pid in rows(book)})
    report = os.path.join(work, "nightly", DATE, "report.json")
    code, text = run("record", "--book", book, "--work", work, "--date", DATE, "--report", report, "--root", root)
    rep = open(os.path.join(work, "proof-runs", f"{DATE}.md")).read()
    ok("record: a night with nothing planned exits 0", code == 0, text)
    ok("record: its report says there was nothing to run, for both runs",
       "Test Studio: nothing to run tonight · backend: nothing to run tonight" in rep, rep)
    rep_json = json.load(open(report))
    ok("record: a night with nothing planned adds no failure", not rep_json.get("failures"), rep_json)
    body, draft = pr_body_of(report)
    ok("record: a night with nothing planned leaves the PR ready", not draft, body)


def test_record_why_on_one_line():
    """#281: a backend test row's why may be a whole traceback. The report row and the bug line stay one line each."""
    root, book, work = test_cases()
    executions = dump(root, "executions.json", [execution("tc-1", "PASSED"), execution("tc-2", "PASSED", ex="ex-2")])
    results = dump(root, "results.json", {"results": [
        {"id": "t2", "rule": "task.r.labels-kept", "status": "fail",
         "why": "Traceback (most recent call last):\n  File x\n| KeyError: 'labels'"}]})
    run("record", "--book", book, "--work", work, "--date", DATE, "--executions", executions, "--results", results,
        "--root", root)
    rep = open(os.path.join(work, "proof-runs", f"{DATE}.md")).read()
    line = [ln for ln in rep.splitlines() if ln.startswith("| proof.task-labels-kept |")]
    ok("planted: a multi-line why stays on the row's one report line",
       len(line) == 1 and len(re.split(r"(?<!\\)\|", line[0])) == 5
       and "Traceback (most recent call last): File x \\| KeyError: 'labels'" in line[0], line or rep)
    ok("planted: no report line starts with the why's later lines",
       not any(ln.startswith(("  File x", "| KeyError")) for ln in rep.splitlines()), rep)
    findings = open(os.path.join(work, "findings", "part-1-work.md")).read()
    bug = [ln for ln in findings.splitlines() if "proof.task-labels-kept failed" in ln]
    ok("planted: the bug line keeps the whole why on its one line",
       len(bug) == 1 and "Traceback (most recent call last): File x | KeyError: 'labels'" in bug[0], bug or findings)
    ok("planted: no findings line starts with the why's later lines",
       not any(ln.startswith(("  File x", "| KeyError")) for ln in findings.splitlines()), findings)


def test_no_screen_case_for_nights():
    """#289: with no run contract, no case is ever made. The night said the same plain failure each
    time, with no cost and no age, so it looked new every night and nobody acted for weeks."""
    root, book, work = fresh()
    results = dump(root, "results.json", {"results": [], "leaked": [
        {"row": "t9", "ticket": "TB-9", "leak": 'cleanup step 1 did not run to the end: timeout; saved: {"tid": "T7"}'}]})
    whats = []
    for day in ("2026-11-01", "2026-11-02", "2026-11-03"):
        report = os.path.join(work, "nightly", day, "report.json")
        run("record", "--book", book, "--work", work, "--date", day, "--results", results, "--report", report,
            "--root", root)
        got = json.load(open(report))
        whats.append([f["what"] for f in got.get("failures", []) if f.get("step") == "N4"])
    waiting = got["counts"].get("screen_rows_no_case")
    ok("planted: no case made, so the screen rows wait and none ran",
       waiting and got["counts"].get("screen_rows_run") == 0, got["counts"])
    ok("planted: each night names the cost and how many nights in a row, from the earlier reports",
       [len(w) for w in whats] == [1, 1, 1] and "night 1 in a row" in whats[0][0] and "night 3 in a row (since 2026-11-01)" in whats[2][0]
       and f"{waiting} agreed rows wait" in whats[2][0] and "/ua:app-test-create-loop" in whats[2][0], whats)
    run("record", "--book", book, "--work", work, "--date", "2026-11-03", "--results", results, "--report", report,
        "--root", root)
    ok("a second record of one night adds the failure once",
       len([f for f in json.load(open(report))["failures"] if f["step"] == "N4"]) == 1)
    ok("planted #292: records a cleanup left on the tenant go into report.json, with the saved ids",
       got.get("leaked") and '"tid": "T7"' in got["leaked"][0]["leak"], got.get("leaked"))
    root2, book2, work2 = test_cases()
    report2 = os.path.join(work2, "nightly", DATE, "report.json")
    executions = dump(root2, "executions.json", [execution("tc-1", "PASSED")])
    run("record", "--book", book2, "--work", work2, "--date", DATE, "--executions", executions, "--report", report2,
        "--root", root2)
    ok("a night where a screen row ran adds no such failure",
       not [f for f in json.load(open(report2)).get("failures", []) if "no screen row ran" in f["what"]])


def test_skill_names_the_step():
    lead = open(os.path.join(os.path.dirname(os.path.dirname(HERE)), "lead-loop", "SKILL.md")).read()
    ok("lead-loop's nightly mode runs all_rows.py plan, cases and record",
       all(f"all_rows.py {c}" in lead for c in ("plan", "cases", "record")))


if __name__ == "__main__":
    test_plan()
    test_record()
    test_record_unsettled()
    test_record_planned_but_did_not_run()
    test_record_nothing_planned()
    test_record_why_on_one_line()
    test_no_screen_case_for_nights()
    test_skill_names_the_step()
    print(f"\n{len(fails)} failed" if fails else "\nall passed")
    sys.exit(1 if fails else 0)
