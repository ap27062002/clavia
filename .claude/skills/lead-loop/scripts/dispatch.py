#!/usr/bin/env python3
"""Stage 5 of lead-loop: dispatch. Lists Atlas sub-issues in Dev Todo or Design Todo with no
owner yet, grouped by their Area custom field, so a person can hand them out. It only
suggests — it never calls `update_issue` to set an assignee (the book rules: a one-way door like
"who works on what" is a person's call, and lead-loop.md section 5 says dispatch "relays",
never assigns).

    python3 dispatch.py --atlas-issues issues.json [--out dispatch.md]

issues.json: the same `fetch_issues` shape `reconcile.py` reads, plus whatever the real tool
gives for an assignee (`assigneeId`, or this script's own fixture shorthand `assignee`) and
for Area (`area`, or the raw `customFieldValues` entry for `ATLAS_AREA_FIELD`).

Prints `{by_area: {<area or "(no area)">: [{"key", "title", "status"}]}, total}`.
"""
import argparse
import importlib.util
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))


def _load_common():
    spec = importlib.util.spec_from_file_location("lead_loop_common", os.path.join(HERE, "common.py"))
    mod = importlib.util.module_from_spec(spec)
    sys.modules["lead_loop_common"] = mod
    spec.loader.exec_module(mod)
    return mod


common = _load_common()

READY_STATUSES = {"dev-todo", "design-todo"}


def area_of(issue):
    if issue.get("area"):
        return issue["area"]
    for f in issue.get("customFieldValues", []):
        if f.get("customFieldId") == common.fix_group_common.ATLAS_AREA_FIELD:
            opts = f.get("optionIds") or []
            return opts[0] if opts else None
    return None


def has_owner(issue):
    if "assignee" in issue:
        return bool(issue["assignee"])
    return bool(issue.get("assigneeId"))


def build(atlas_issues):
    by_area = {}
    for issue in atlas_issues:
        status = common.atlas_status_key(issue)
        if status not in READY_STATUSES:
            continue
        if has_owner(issue):
            continue
        area = area_of(issue) or "(no area)"
        by_area.setdefault(area, []).append({
            "key": issue.get("key"), "title": issue.get("title"), "status": status,
        })
    total = sum(len(v) for v in by_area.values())
    return {"by_area": by_area, "total": total}


def to_markdown(report):
    lines = [f"# Ready to dispatch — {report['total']} ticket(s) with no owner", ""]
    for area, rows in sorted(report["by_area"].items()):
        lines.append(f"## {area} ({len(rows)})")
        for r in rows:
            lines.append(f"- `{r['key']}` [{r['status']}] {r['title']}")
        lines.append("")
    if not report["by_area"]:
        lines.append("Nothing ready — every Dev Todo / Design Todo ticket already has an owner.")
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--atlas-issues", required=True)
    ap.add_argument("--out")
    args = ap.parse_args()

    atlas_issues = common.read_json(args.atlas_issues)
    report = build(atlas_issues)
    print(json.dumps(report, indent=2))
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(to_markdown(report) + "\n")


if __name__ == "__main__":
    main()
