#!/usr/bin/env python3
"""Tracker sync numbers for doctor-prd. Runs lead-loop's reconcile twice: once on the working
copy's gaps.json and once on origin/main's. The tracker comes from tracker.json (or from
tracker-*.json when the read was split), made by the fetch-tracker agent. When that read failed,
every number here is "not checked"."""
import glob
import importlib.util
import json
import os

HERE = os.path.dirname(os.path.realpath(__file__))
_spec = importlib.util.spec_from_file_location("doctor_prd_common", os.path.join(HERE, "common.py"))
common = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(common)

CHECKS = ["missing_ticket", "ticket_no_gap_row", "drift_now", "done_open_on_main", "closed_on_main_ticket_open"]
MAIN_CHECKS = ["done_open_on_main", "closed_on_main_ticket_open"]


def _read_one(path):
    """(issues, fetched_at, problem) for one tracker file."""
    name = os.path.basename(path)
    try:
        data = common.read_json(path)
    except (OSError, json.JSONDecodeError) as e:
        return None, None, f"{name} could not be read: {e}"
    if not isinstance(data, dict):
        return None, None, f"{name} is not a JSON object"
    if "unchecked" in data:
        return None, data.get("fetched_at"), data["unchecked"]
    try:
        return data["issues"], data.get("fetched_at"), None
    except KeyError:
        return None, data.get("fetched_at"), f"{name} has no issues list"


def fill_status_keys(issues, statuses):
    """Give every issue a non-empty statusKey. Keep a real one. Else use the key in `statuses`
    (key -> id) whose id is the issue's statusId. Else "other" (a status the app does not list)."""
    key_of_id = {v: k for k, v in (statuses or {}).items()}
    for issue in issues:
        if not (isinstance(issue.get("statusKey"), str) and issue["statusKey"]):
            issue["statusKey"] = key_of_id.get(issue.get("statusId"), "other")


def read_tracker(path):
    """Read tracker.json. When it is missing, read every tracker-*.json next to it and join their
    issues; fetched_at is the earliest. One failed file makes the whole read fail:
    (None, fetched_at or None, reason)."""
    if os.path.isfile(path):
        files = [path]
    else:
        files = sorted(glob.glob(os.path.join(os.path.dirname(path), "tracker-*.json")))
    if not files:
        return None, None, "no tracker.json"
    issues, times = [], []
    for f in files:
        part, fetched_at, why = _read_one(f)
        if fetched_at:
            times.append(fetched_at)
        if part is None:
            return None, min(times) if times else None, why
        issues.extend(part)
    try:
        statuses = common.settings().load().get("atlas.statuses")
    except Exception:
        statuses = {}
    fill_status_keys(issues, statuses if isinstance(statuses, dict) else {})
    return issues, min(times) if times else None, None


def _all_not_checked(out_keys):
    out = {k: common.NOT_CHECKED for k in out_keys}
    out.update({f"{k}_first": [] for k in CHECKS})
    return out


def count_sync(root, folders, issues, today):
    """Sync numbers. "not checked" when the tracker read failed (issues is None), when there is
    no gaps.json (then `problem` says so), and, for the two main checks, when origin/main has no
    gaps.json. `total` is the number of distinct tickets and slices named by the checks."""
    rc = common.reconcile()
    work = os.path.join(root, folders["work"])
    if not os.path.isfile(os.path.join(work, "gaps", "gaps.json")):
        out = _all_not_checked(CHECKS + ["total"])
        out["problem"] = "no gaps.json"
        if issues is None:
            out.update(tickets_read=common.NOT_CHECKED, awaiting_pm=common.NOT_CHECKED,
                       awaiting_pm_oldest_days=common.NOT_CHECKED)
        else:
            out.update(tickets_read=len(issues), **awaiting_pm(rc, issues, today))
        return out
    if issues is None:
        return _all_not_checked(CHECKS + ["total", "tickets_read", "awaiting_pm", "awaiting_pm_oldest_days"])
    rows_now = rc.common.all_gaps_rows(work)
    now = rc.build_report(None, rows_now, issues, {})
    lists = {"missing_ticket": now["missing_in_atlas"], "ticket_no_gap_row": now["ticket_no_gap_row"],
             "drift_now": [f"{d['atlas_key']}: {d['rule']}" for d in now["status_drift"]]}
    main_text = common.show_on_main(root, f"{folders['work']}/gaps/gaps.json")
    if main_text is not None:
        main = rc.build_report(None, json.loads(main_text).get("rows", []), issues, {})
        lists["done_open_on_main"] = [d["atlas_key"] for d in main["status_drift"] if d["atlas_status"] == "done"]
        lists["closed_on_main_ticket_open"] = [d["atlas_key"] for d in main["status_drift"] if d["atlas_status"] != "done"]
    out = {k: len(v) for k, v in lists.items()}
    out.update({f"{k}_first": v[:20] for k, v in lists.items()})
    if main_text is None:
        out.update({k: common.NOT_CHECKED for k in MAIN_CHECKS})
        out.update({f"{k}_first": [] for k in MAIN_CHECKS})
    named = set(lists["missing_ticket"]) | set(lists["ticket_no_gap_row"])
    named |= {d.split(": ", 1)[0] for d in lists["drift_now"]}
    for k in MAIN_CHECKS:
        named |= set(lists.get(k, []))
    out["total"] = len(named)
    out["tickets_read"] = len(issues)
    out.update(awaiting_pm(rc, issues, today))
    return out


def awaiting_pm(rc, issues, today):
    waiting = [common.days_since(i.get("updatedAt"), today) for i in issues
               if rc.common.atlas_status_key(i) == "awaiting-pm"]
    return {"awaiting_pm": len(waiting),
            "awaiting_pm_oldest_days": max([w for w in waiting if w is not None], default=0)}
