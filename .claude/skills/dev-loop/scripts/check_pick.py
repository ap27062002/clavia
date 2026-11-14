#!/usr/bin/env python3
"""dev-loop pick's own check: did the Atlas-side part of 'pick' actually happen for real.

    python3 <plugin>/skills/dev-loop/scripts/check_pick.py --slice-dir <dir> --issue-status <status name> --assignee-count <n>
        --batch-plan <batch-plan.json> --ticket <TB-123> [--size-json <size.json>] [--batch-json <batch.json>]

A script count, not an agent's word (LINE.md rule 3). Checks:
  P1: today.md exists in slice-dir with front matter slice_kind set.
  P2: chg.md exists.
  P3: the Atlas issue's status is "In Dev" (or further along: Dev Testing, Dev Review, Done,
      Dev Blocked are also acceptable — pick may have been followed by a later stage already).
  P4: at least one assignee (assignee-count >= 1).
  P5 (with --size-json): today.md's own slice_kind agrees with size_slice.py's saved decision
      -- a plan's claimed sizing is checked against the sizing script's real answer, never
      trusted from memory (a plan stated this twice from memory and was wrong twice).
  P6 (with --batch-json and --ticket): the ticket is actually present somewhere in pick.py's
      saved batch.json (a group's "tickets" list, or "ungrouped") -- a plan cannot claim to have
      been grouped by a run that never placed it anywhere.
  P7: the ticket is in one batch of batch_plan.py's saved output, and (with --size-json) that
      batch's path is size_slice.py's answer for this slice. Required: in legal-brain PR #624 the
      batch plan was skipped, 14 tickets of both paths went into one PR, and check_pr_slice.py
      refused it only at the end, so 9 short slices then ran the full line.
A copy this check is not given (no --size-json, or no --batch-json) is not checked --
unchecked, never guessed as agreeing or disagreeing.
Prints one line per check, PASS or FAIL <why>. Exit 1 if any FAIL.
"""
import argparse
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.append(os.path.join(SKILLS, "write-prd", "book", "scripts"))
import md  # noqa: E402  (write-prd)

ACCEPTABLE_STATUSES = {"In Dev", "Dev Testing", "Dev Review", "Done", "Dev Blocked"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slice-dir", required=True)
    ap.add_argument("--issue-status", required=True)
    ap.add_argument("--assignee-count", required=True, type=int)
    ap.add_argument("--size-json", default=None, help="size_slice.py's saved --out file for this slice")
    ap.add_argument("--batch-json", default=None, help="pick.py's saved --out batch.json")
    ap.add_argument("--ticket", required=True, help="this slice's own ticket key")
    ap.add_argument("--batch-plan", required=True, help="batch_plan.py's saved stdout JSON")
    args = ap.parse_args()

    fails = []
    slice_kind = ""

    today_path = os.path.join(args.slice_dir, "today.md")
    if not os.path.isfile(today_path):
        fails.append("P1 FAIL: today.md missing in " + args.slice_dir)
    else:
        fm = md.front_matter(open(today_path).read())
        slice_kind = fm.get("slice_kind", "").strip()
        if not slice_kind:
            fails.append("P1 FAIL: today.md has no slice_kind")
        else:
            print("P1 PASS: today.md exists, slice_kind=" + slice_kind)

    chg_path = os.path.join(args.slice_dir, "chg.md")
    if not os.path.isfile(chg_path):
        fails.append("P2 FAIL: chg.md missing in " + args.slice_dir)
    else:
        print("P2 PASS: chg.md exists")

    if args.issue_status not in ACCEPTABLE_STATUSES:
        fails.append(f"P3 FAIL: issue status '{args.issue_status}' is not one of {sorted(ACCEPTABLE_STATUSES)}")
    else:
        print(f"P3 PASS: issue status is {args.issue_status}")

    if args.assignee_count < 1:
        fails.append("P4 FAIL: 0 assignees")
    else:
        print(f"P4 PASS: {args.assignee_count} assignee(s)")

    if args.size_json:
        if not os.path.isfile(args.size_json):
            fails.append(f"P5 FAIL: --size-json given but {args.size_json} does not exist")
        else:
            saved = json.load(open(args.size_json))
            want = {"short": "short", "full": "full"}.get(saved.get("decision"), saved.get("decision"))
            if not slice_kind:
                pass  # P1 already failed for this; do not double-report
            elif slice_kind != want:
                fails.append(f"P5 FAIL: today.md says slice_kind={slice_kind!r}, but "
                             f"size_slice.py's own saved decision is {want!r} ({args.size_json})")
            else:
                print(f"P5 PASS: slice_kind matches size_slice.py's saved decision ({want})")

    if args.batch_json:
        if not os.path.isfile(args.batch_json):
            fails.append(f"P6 FAIL: --batch-json given but {args.batch_json} does not exist")
        else:
            batch = json.load(open(args.batch_json))
            placed = any(args.ticket in (g.get("tickets") or []) for g in batch.get("groups") or [])
            if not placed:
                placed = any(row.get("ticket") == args.ticket for row in batch.get("ungrouped") or [])
            if not placed:
                fails.append(f"P6 FAIL: {args.ticket} is not in pick.py's own saved {args.batch_json} "
                             "(not in any group, not in ungrouped) -- the plan claims a grouping "
                             "pick.py's real run never made")
            else:
                print(f"P6 PASS: {args.ticket} is present in pick.py's saved batch.json")

    if not os.path.isfile(args.batch_plan):
        fails.append(f"P7 FAIL: {args.batch_plan} does not exist; run batch_plan.py and save its output first")
    else:
        batches = [b for b in json.load(open(args.batch_plan)).get("batches") or []
                   if args.ticket in (b.get("tickets") or [])]
        size_path = (json.load(open(args.size_json)).get("decision")
                     if args.size_json and os.path.isfile(args.size_json) else None)
        if len(batches) != 1:
            fails.append(f"P7 FAIL: {args.ticket} is in {len(batches)} batches of {args.batch_plan}; "
                         "it must be in exactly 1")
        elif size_path and batches[0].get("path") != size_path:
            fails.append(f"P7 FAIL: {args.ticket}'s batch is {batches[0].get('path')!r}, but "
                         f"size_slice.py said {size_path!r}")
        else:
            print(f"P7 PASS: {args.ticket} is in 1 {batches[0].get('path')} batch of the batch plan")

    for f in fails:
        print(f)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
