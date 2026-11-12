#!/usr/bin/env python3
"""Run every agreed row of the book's proofs page, with no person: the nightly run (lead-loop N4).

    python3 all_rows.py plan   --book <book> --out <dir> [--slice <slice-dir>]
    python3 all_rows.py cases  --book <book> --cases <cases.json>
    python3 all_rows.py record --book <book> --work <work> --date <yyyy-mm-dd> \\
        [--executions <executions.json>] [--results <results.json>] [--report <report.json>] [--root <repo root>]

Which runner checks which part of a row is plan-tasks' test_agents (LINE.md lesson 3):
- a `screen:` part runs as a Test Studio case. Test Studio checks only what is on the screen.
- a `stored:`, `api:` or `run:` part runs as dev-loop's backend test rows (`run_tests.py --mode deployed`),
  found by the row's rules.

plan   writes <out>/plan.json and <out>/cases-to-make.md. cases-to-make.md is the case source for UnifyApps
       Headless's create loop: one scenario per agreed row that needs a screen case and has `test case: none
       yet`. The row is the approved scenario, so nothing is asked. Its title starts with the proof id.
       plan.json lists `make` (those rows), `run` (the case ids to run), `backend` (rows with a backend part)
       and `waiting` (draft rows: waiting, not failing; LINE.md lesson 12).
cases  reads fetch_test_cases' reply and writes each case id into the `test case` cell of the row whose
       proof id the case name holds. A row that has a case keeps it.
record reads run_test_cases' executions (fetch_run_executions, failedOnly false) and run_tests.py's
       results.json. It writes the night's report, <work>/proof-runs/<date>.md (committed, so the evidence
       exists on any machine), and each run row's `last run` as `<pass or fail> <date> <report path>`.
       A row passes only when every part it needs passed. A not-run row keeps its `last run`.
       Each failed row gets one `bug` line in <work>/findings/<part>.md (LINE.md rule 12), once: scan-gaps
       seeds it, a confirmer checks the code, and it becomes a gap row and a ticket the normal way.
       The report also says how many screen rows ran and how many wait for a Test Studio case. When no
       screen row ran and some wait, --report gets one N4 failure with the cost: how many rows wait, and
       for how many nights in a row (read from the earlier reports in the same folder). The usual cause is
       a one-time step only a person can do (the create loop's run contract), so it must not look like a
       new problem each night. results.json's `leaked` (records a row's cleanup left on the tenant) goes
       into --report's `leaked`, so the PR names them.
It never changes a row's expected, setup or action.
"""
import argparse
import importlib.util
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
from common import (AGREED, NO_CASE_YET, parse, read_book_rows, rules_of_row, set_cells,  # noqa: E402
                    slice_proofs, split_list)

SKILLS = os.path.dirname(os.path.dirname(HERE))


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


PLAN = _load("plan_tasks_common", os.path.join(SKILLS, "plan-tasks", "scripts", "common.py"))
FINDINGS = _load("lead_loop_code_findings", os.path.join(SKILLS, "lead-loop", "scripts", "code_findings.py"))

PASSED = {"PASSED", "SUCCESS"}
FAILED = {"FAILED", "ERROR", "TIMED_OUT", "CANCELLED"}
FAILED_TEXT = "failed in the nightly run"
PROOF_IN_NAME = re.compile(r"\bproof\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*")


def needs(row):
    """(screen, backend): which runners a row needs, by plan-tasks' one rule."""
    agents = PLAN.test_agents(row.get("oracle", ""), row.get("setup", ""), row.get("action", ""))
    return PLAN.SCREEN_TEST_AGENT in agents, PLAN.BACKEND_TEST_AGENT in agents


def case_of(row):
    c = (row.get("test case") or "").strip()
    return "" if c in ("", NO_CASE_YET) else c


def rows_in_scope(book, slice_dir=None):
    rows = read_book_rows(os.path.join(book, "proofs.md"))
    if slice_dir:
        keep = set(slice_proofs(parse(os.path.abspath(book)), book, slice_dir)["proofs"])
        rows = {p: r for p, r in rows.items() if p in keep}
    return rows


def plan(book, slice_dir=None):
    out = {"make": [], "run": [], "backend": [], "waiting": [], "by_oracle": {}}
    for pid, r in sorted(rows_in_scope(book, slice_dir).items()):
        if r.get("status", "").strip() != AGREED:
            out["waiting"].append(pid)
            continue
        screen, backend = needs(r)
        key = ", ".join(sorted(PLAN.oracle_parts(r.get("oracle")))) or "screen"
        out["by_oracle"][key] = out["by_oracle"].get(key, 0) + 1
        if screen and case_of(r):
            out["run"].append(case_of(r))
        elif screen:
            out["make"].append({"proof": pid, "setup": r["setup"], "action": r["action"],
                                "expected": r["expected"], "proves": r["proves"]})
        if backend:
            out["backend"].append(pid)
    return out


def scenario_text(m):
    """One scenario of the create loop's case source, in the row's own words."""
    unq = lambda s: (s or "").strip().strip('"')  # noqa: E731
    return (f"## {m['proof']} ({m['proof']})\n\n"
            f"- Setup: {unq(m['setup'])}\n- Action: {unq(m['action'])}\n- Expected: {unq(m['expected'])}\n"
            f"- Proves: {m['proves']}\n")


def write_plan(book, out_dir, slice_dir=None):
    p = plan(book, slice_dir)
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "plan.json"), "w", encoding="utf-8") as fh:
        json.dump(p, fh, indent=1)
    head = ("# Cases to make\n\nEach scenario is an agreed row of the book's proofs page, word for word. The row is the "
            "approved scenario. Name each case with its title, which starts with the proof id.\n\n")
    with open(os.path.join(out_dir, "cases-to-make.md"), "w", encoding="utf-8") as fh:
        fh.write(head + "\n".join(scenario_text(m) for m in p["make"]))
    return p


# ---------------------------------------------------------------- MCP replies, read at the boundary

def rows_of(reply):
    """The rows of a Test Studio reply: a list, or {objects: [...]}, or {rows: [...]}, each row maybe {columns}."""
    if isinstance(reply, dict) and isinstance(reply.get("content"), list):   # the raw MCP reply: one text item
        reply = json.loads(reply["content"][0].get("text") or "null")
    if isinstance(reply, dict):
        reply = reply.get("objects") or reply.get("rows") or reply.get("executions") or []
    if not isinstance(reply, list):
        raise ValueError("the reply holds no list of rows")
    return [r.get("columns", r) if isinstance(r, dict) else {} for r in reply]


def load(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def write_cases(book, cases_json):
    """Write each case id into the row whose proof id its name holds. Returns {proof id: case id} written."""
    page = os.path.join(book, "proofs.md")
    rows = read_book_rows(page)
    got = {}
    for c in rows_of(load(cases_json)):
        cid = str(c.get("id") or c.get("ID") or "").strip()
        m = PROOF_IN_NAME.search(str(c.get("name") or c.get("NAME") or ""))
        if cid and m and m.group(0) in rows and m.group(0) not in got and not case_of(rows[m.group(0)]):
            got[m.group(0)] = cid
    if got:
        set_cells(page, {pid: {"test case": cid} for pid, cid in got.items()})
    return got


# ---------------------------------------------------------------- record

def screen_result(row, executions):
    """(result, what) of a row's Test Studio case in tonight's run."""
    cid = case_of(row)
    if not cid:
        return "not-run", "no Test Studio case yet"
    mine = [e for e in executions if str(e.get("TEST_CASE_ID") or "") == cid]
    if not mine:
        return "not-run", f"case {cid} is not in tonight's run"
    statuses = {str(e.get("STATUS") or "").upper() for e in mine}
    where = "; ".join(f"case {cid} run {e.get('TEST_SUITE_RUN_ID') or '?'} execution {e.get('ID') or '?'} "
                      f"{e.get('STATUS')}" for e in mine)
    if statuses & FAILED:
        why = next((str(e.get("ERROR_SUMMARY")) for e in mine if e.get("ERROR_SUMMARY")), "")
        return "fail", where + (f": {why[:200]}" if why else "")
    if statuses <= PASSED:
        return "pass", where
    return "not-run", where + " (not settled)"


def backend_result(B, row, results):
    """(result, what) of the backend test rows that name one of the row's rules."""
    rules = set(rules_of_row(B, row)) | set(split_list(row.get("proves")))
    mine = [r for r in results if r.get("rule") in rules]
    if not mine:
        return "not-run", "no backend test row names " + ", ".join(sorted(rules_of_row(B, row)) or ["its rules"])
    bad = [r for r in mine if r.get("status") != "pass"]
    what = f"{len(mine) - len(bad)} of {len(mine)} backend test rows passed"
    if bad:
        return "fail", what + ": " + "; ".join(f"{r.get('id')} {r.get('status')}" for r in bad)[:300]
    return "pass", what


def combine(parts):
    results = [r for r, _ in parts]
    if "fail" in results:
        return "fail"
    return "pass" if results and all(r == "pass" for r in results) else "not-run"


def part_of(B, row):
    for rule in rules_of_row(B, row):
        f = (B["rules"].get(rule) or {}).get("_file", "")
        if "/" in f:
            return f.split("/")[0]
    return "proofs"


def add_finding(work, part, date, pid, row, report_path):
    """One bug line per failed row, once while it is open. Returns True when it wrote one."""
    findings = os.path.join(work, "findings")
    os.makedirs(findings, exist_ok=True)
    path = os.path.join(findings, f"{part}.md")
    key = f"{pid} {FAILED_TEXT}"
    if os.path.exists(path) and key in open(path, encoding="utf-8").read():
        return False
    expected = re.sub(r"\s+", " ", (row.get("expected") or "").strip().strip('"'))
    line = (f"- **bug** {FINDINGS._new_id(findings, date, 'bug', key)} · {key} of {date}; proves "
            f"{row.get('proves', '').strip()}; expected {expected} ({report_path})")
    FINDINGS._append(path, line)
    return True


SCREEN_LINE = re.compile(r"^screen rows: (\d+) ran · (\d+) wait for a Test Studio case$", re.M)


def nights_without_screen(folder, date):
    """(nights, first date): the earlier reports in a row, newest first, where no screen row ran and some waited."""
    names = sorted((n for n in os.listdir(folder) if re.fullmatch(r"\d{4}-\d{2}-\d{2}\.md", n) and n[:10] < date),
                   reverse=True) if os.path.isdir(folder) else []
    nights, first = 0, date
    for name in names:
        with open(os.path.join(folder, name), encoding="utf-8") as fh:
            m = SCREEN_LINE.search(fh.read())
        if not m or m.group(1) != "0" or m.group(2) == "0":
            break
        nights, first = nights + 1, name[:10]
    return nights, first


def record(book, work, date, executions_json=None, results_json=None, report_json=None, root="."):
    B = parse(os.path.abspath(book))
    page = os.path.join(book, "proofs.md")
    rows = read_book_rows(page)
    executions = rows_of(load(executions_json)) if executions_json else []
    run_tests_json = load(results_json) if results_json else {}
    results = run_tests_json.get("results", [])
    report_path = os.path.relpath(os.path.join(os.path.realpath(work), "proof-runs", f"{date}.md"),
                                  os.path.realpath(root))
    table, cells, findings, counts = [], {}, 0, {"rows_pass": 0, "rows_fail": 0, "rows_not_run": 0,
                                                    "rows_waiting": 0, "screen_rows_run": 0, "screen_rows_no_case": 0}
    for pid, r in sorted(rows.items()):
        if r.get("status", "").strip() != AGREED:
            counts["rows_waiting"] += 1
            table.append((pid, "waiting", "draft row: not agreed yet"))
            continue
        screen, backend = needs(r)
        parts = ([screen_result(r, executions)] if screen else []) + \
                ([backend_result(B, r, results)] if backend else [])
        if screen and parts[0][0] in ("pass", "fail"):
            counts["screen_rows_run"] += 1
        elif screen and not case_of(r):
            counts["screen_rows_no_case"] += 1
        result = combine(parts)
        counts[{"pass": "rows_pass", "fail": "rows_fail"}.get(result, "rows_not_run")] += 1
        table.append((pid, result, " / ".join(w for _, w in parts)))
        if result in ("pass", "fail"):
            cells[pid] = {"last run": f"{result} {date} {report_path}"}
        if result == "fail":
            findings += add_finding(work, part_of(B, r), date, pid, r, report_path)
    full = os.path.join(root, report_path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as fh:
        fh.write(f"---\ndate: {date}\nkind: proof-run\n---\n\n# Proof rows run on {date}\n\n"
                 f"pass {counts['rows_pass']} · fail {counts['rows_fail']} · not run {counts['rows_not_run']} · "
                 f"waiting {counts['rows_waiting']}\n\nscreen rows: {counts['screen_rows_run']} ran · "
                 f"{counts['screen_rows_no_case']} wait for a Test Studio case\n\n"
                 f"| proof | result | what was seen |\n|---|---|---|\n")
        for pid, result, what in table:
            fh.write(f"| {pid} | {result} | {what.replace('|', '/')} |\n")
    if cells:
        set_cells(page, cells)
    counts["findings_from_rows"] = findings
    if report_json:
        failure = None
        if counts["screen_rows_run"] == 0 and counts["screen_rows_no_case"]:
            before, first = nights_without_screen(os.path.dirname(full), date)
            failure = {"step": "N4", "what": (
                f"no screen row ran, night {before + 1} in a row (since {first}): {counts['screen_rows_no_case']} "
                f"agreed rows wait for a Test Studio case. The usual cause is no run contract: run "
                f"/ua:app-test-create-loop once by hand, so it writes tests/<app slug>/run-contract.md")}
        set_counts(report_json, counts, failure, run_tests_json.get("leaked") or [])
    return counts, report_path


def set_counts(path, counts, failure=None, leaked=()):
    """Set (not add) the night's row counts and leaked records in report.json, so a second record of one
    night counts once. The failure is added once."""
    rep = load(path) if os.path.exists(path) else {}
    rep.setdefault("counts", {}).update(counts)
    rep["leaked"] = list(leaked)
    failures = rep.setdefault("failures", [])
    failures[:] = [f for f in failures if not (f.get("step") == "N4" and "no screen row ran" in f.get("what", ""))]
    if failure:
        failures.append(failure)
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(rep, fh, indent=1)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("plan")
    p.add_argument("--book", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--slice", help="only the agreed rows of this slice (prove, S8)")
    c = sub.add_parser("cases")
    c.add_argument("--book", required=True)
    c.add_argument("--cases", required=True, help="fetch_test_cases' reply, saved as JSON")
    r = sub.add_parser("record")
    r.add_argument("--book", required=True)
    r.add_argument("--work", required=True)
    r.add_argument("--date", required=True)
    r.add_argument("--executions", help="fetch_run_executions' reply (failedOnly false), saved as JSON")
    r.add_argument("--results", help="run_tests.py --mode deployed's results.json")
    r.add_argument("--report", help="the night's report.json; counts are added to it")
    r.add_argument("--root", default=".")
    a = ap.parse_args(argv)
    if a.cmd == "plan":
        got = write_plan(a.book, a.out, a.slice)
        print(f"cases to make: {len(got['make'])} · case ids to run: {len(got['run'])} · rows with a backend part: "
              f"{len(got['backend'])} · waiting (draft): {len(got['waiting'])}")
        for k, n in sorted(got["by_oracle"].items()):
            print(f"  agreed rows with oracle {k}: {n}")
        return 0
    if a.cmd == "cases":
        got = write_cases(a.book, a.cases)
        print(f"wrote {len(got)} case ids")
        for pid, cid in sorted(got.items()):
            print(f"  {pid}: {cid}")
        return 0
    if not a.executions and not a.results:
        ap.error("record needs --executions, --results, or both")
    counts, path = record(a.book, a.work, a.date, a.executions, a.results, a.report, a.root)
    print(f"pass {counts['rows_pass']} · fail {counts['rows_fail']} · not run {counts['rows_not_run']} · "
          f"waiting {counts['rows_waiting']} · new findings {counts['findings_from_rows']} · report {path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
