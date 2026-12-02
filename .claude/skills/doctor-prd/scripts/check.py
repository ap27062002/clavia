#!/usr/bin/env python3
"""doctor-prd's own checks. A block stops the publish.

    python3 check.py --date 2026-10-30 [--repo .]

D1 block   every data-k number on the page equals health.json
D2 block   page.html equals a fresh build_page.py build
D3 block   every job has a number and an owner, its number is in health.json with the same value,
           and there are at most 10 jobs
D4 block   a failed tracker read shows "not checked" on every sync number, never 0; with no
           origin/main <book>/data/gaps.json, the two main checks show "not checked"
D5 report  no app, tool or ticket name inside the skill's own files (fixtures are left out)
D6 report  health.json carries a skill_version
"""
import argparse
import glob
import html
import importlib.util
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _load(name):
    spec = importlib.util.spec_from_file_location(f"doctor_prd_{name}", os.path.join(HERE, f"{name}.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


common = _load("common")
lookup = _load("make_health").lookup
build_page = _load("build_page").build_page

SPAN_RE = re.compile(r'data-k="([^"]+)">([^<]*)<')
# Words that name one platform or one app. A skill names the job, not the tool.
NAMED_RE = re.compile(r"\b(Atlas|Nebula|UnifyApps|Test Studio|Marketwise|Marketo|MAR-\d+)\b")
SYNC_KEYS = ["missing_ticket", "ticket_no_gap_row", "drift_now", "done_open_on_main",
             "closed_on_main_ticket_open", "total"]
MAIN_KEYS = ["done_open_on_main", "closed_on_main_ticket_open"]


def d1(health, page):
    bad = []
    for key, shown in SPAN_RE.findall(page):
        v = lookup(health, html.unescape(key))
        want = str(v) if v is not None else "—"
        if html.unescape(shown) != want:
            bad.append(f"{key}: page {shown}, health {want}")
    return bad


def d2(health, jobs, page, app_name):
    return [] if page == build_page(health, jobs, app_name) else ["page.html differs from a fresh build"]


def d3(health, jobs):
    items = jobs.get("jobs", [])
    bad = [f"{len(items)} jobs, at most 10"] if len(items) > 10 else []
    for i, j in enumerate(items, 1):
        number = j.get("number") if isinstance(j, dict) else None
        if not isinstance(number, dict) or "key" not in number or "value" not in number:
            bad.append(f"job {i}: no number with a key and a value")
            continue
        if not isinstance(j.get("owner"), str) or not j.get("owner"):
            bad.append(f"job {i}: no owner")
        key, value = number["key"], number["value"]
        if lookup(health, key) != value:
            bad.append(f"{key}: job says {value}, health {lookup(health, key)}")
    return bad


def d4(health):
    run, sync = health["run"], health["sync"]
    bad = []
    if not run.get("tracker_read_at") or run.get("tracker_problem"):
        bad += [k for k in SYNC_KEYS if sync.get(k) != common.NOT_CHECKED]
    if run.get("main_problem"):
        bad += [k for k in MAIN_KEYS if sync.get(k) != common.NOT_CHECKED and k not in bad]
    return bad


def d5(skill_dir):
    bad = []
    for path in glob.glob(os.path.join(skill_dir, "**", "*"), recursive=True):
        if not path.endswith((".md", ".py", ".html", ".json")):
            continue
        if f"{os.sep}fixtures{os.sep}" in path or f"{os.sep}__pycache__{os.sep}" in path or path.endswith("check.py"):
            continue
        for i, line in enumerate(common.read_text(path).splitlines(), 1):
            if NAMED_RE.search(line):
                bad.append(f"{os.path.relpath(path, skill_dir)}:{i}")
    return bad


def d6(health):
    return [] if health["run"].get("skill_version") else ["no skill_version"]


def run_checks(health, jobs, page, app_name, skill_dir):
    return [
        {"id": "D1", "kind": "block", "items": d1(health, page)},
        {"id": "D2", "kind": "block", "items": d2(health, jobs, page, app_name)},
        {"id": "D3", "kind": "block", "items": d3(health, jobs)},
        {"id": "D4", "kind": "block", "items": d4(health)},
        {"id": "D5", "kind": "report", "items": d5(skill_dir)},
        {"id": "D6", "kind": "report", "items": d6(health)},
    ]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--date", required=True)
    ap.add_argument("--repo", default=".")
    a = ap.parse_args()
    root = os.path.abspath(a.repo)
    s = common.settings().load(root)
    run = os.path.join(root, s.get("folders.work"), "doctor", a.date)
    health = common.read_json(os.path.join(run, "health.json"))
    jobs = common.read_json(os.path.join(run, "jobs.json"))
    page = common.read_text(os.path.join(run, "page.html"))
    res = run_checks(health, jobs, page, s.get("app.name") or "App", common.SKILL)
    for r in res:
        print(f"{r['id']} {r['kind']} {len(r['items'])} {' '.join(r['items'][:5])}".rstrip())
    sys.exit(1 if any(r["kind"] == "block" and r["items"] for r in res) else 0)


if __name__ == "__main__":
    main()
