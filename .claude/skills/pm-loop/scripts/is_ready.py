"""`/pm-loop is-ready <TICKET>` -- Stage 2 of pm-loop (SKILL.md). Answers yes or no to "can a dev
start this ticket today", against the 9 "ready" points in the book rules ("Nothing is
built until the book is ready"). A script decides what it can read from files; what no file can
answer is reported as "needs a person", never guessed as yes (LINE.md rule 3: "a script decides
done... an agent's word is never enough").

    python3 is_ready.py --work <work> --book <book> --slice <slice-id>

Three of the nine points have a direct file test today: point 3 (every ripple-kind gap of the
slice is fixed, not left open), point 7 (a one-way door has a decision naming a real person,
never "agent"), and point 8 (every rule the slice touches has an agreed row in the book's
data/proofs.json, read by review_done.slice_rows). The other six --
who_may/started_from, every case has a rule, part-way coverage, history/privacy, what the
screen shows, and check.py's own blocking count -- need either the action page's prose or a
check.py run; this script names them as "needs a person to check" rather than assuming pass.
"""
import argparse
import glob
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, HERE)
import common  # noqa: E402
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts"))
import data  # noqa: E402  (the one reader of <book>/data/gaps.json)
import review_done  # noqa: E402  (the one reader of a slice's rows in the book's data/proofs.json)

READS_PROSE = (
    "1, 2, 4, 5, 6: who_may/started_from, every case's rule, part-way rows, history/privacy, "
    "and what the screen shows all live in the action page's prose -- no script reads prose "
    "for truth; a person must read <book>/.../<action>.md"
)


def decision_for_slice(book, slice_id):
    """The first decision file naming this slice, with its decided_by. None if none names it."""
    for path in sorted(glob.glob(os.path.join(book, "decisions", "*.md"))):
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
        if f"slice: {slice_id}" not in text and f"`{slice_id}`" not in text:
            continue
        match = re.search(r"decided_by:\s*(.+)", text)
        return {"path": path, "decided_by": (match.group(1).strip() if match else None)}
    return None


def cmd_run(args):
    gap_rows = common.fix_group_common.levels.slice_rows(
        data.load(args.book, "gaps"), args.slice, ("confirmed", "fixed"))
    if not gap_rows:
        sys.exit(f"no confirmed or fixed gap rows for {args.slice} in {data.path(args.book, 'gaps')}")

    needs_pm = common.fix_group_common.slice_needs_pm(gap_rows)
    severity = common.fix_group_common.slice_severity(gap_rows)

    hard_fail = []  # points this script can truly check, and did not pass
    notes = []      # everything else worth saying, pass or not

    # Point 7: a one-way door is decided by a named person, never an agent.
    if needs_pm:
        dec = decision_for_slice(args.book, args.slice)
        if dec is None:
            hard_fail.append(
                f"7. no decision in {args.book}/decisions/ names {args.slice} "
                f"(severity {severity}) -- the PM has not answered yet"
            )
        elif not dec["decided_by"] or dec["decided_by"].strip().lower() in ("agent", "none", ""):
            hard_fail.append(
                f"7. {dec['path']} has no real decided_by -- a one-way door needs a named "
                "person, never an agent (the book rules)"
            )
        else:
            notes.append(f"7. decided by {dec['decided_by']} ({dec['path']})")
    else:
        notes.append("7. no one-way door in this slice's gaps")

    # Point 3: every ripple row of this slice is fixed, not left open.
    open_ripples = [r for r in gap_rows if r["kind"] == "ripple-differs" and r["status"] != "fixed"]
    if open_ripples:
        hard_fail.append(
            f"3. {len(open_ripples)} ripple row(s) still open: "
            f"{', '.join(r['book_id'] for r in open_ripples[:5])}"
        )
    else:
        notes.append("3. no open ripple rows")

    # Point 8: every rule the slice touches has an agreed row in the book's data/proofs.json.
    found = review_done.slice_rows(args.book, os.path.join(args.work, "slices", args.slice))
    why_not = review_done.not_ready(found)
    if why_not:
        hard_fail.append(f"8. {why_not}; run the proofs step for the feature first "
                         "(a rule that waits on a question gets its row once it is answered)")
    else:
        notes.append(f"8. every rule of the slice has an agreed row: {', '.join(found['proofs'])}")

    # Point 9: check.py's own blocking count, when the caller already ran it this session.
    if args.check_blocking is None:
        notes.append(
            "9. check.py not run this session -- pass --check-blocking <n> once you have, "
            f"or run `python3 <plugin>/skills/write-prd/book/scripts/check.py {args.book}` "
            "(add --changed <page path> for a fast look at one page while you fix it; "
            "the plain command above, with no flags, is the one that must be 0 here)"
        )
    elif args.check_blocking != 0:
        hard_fail.append(f"9. check.py reported {args.check_blocking} blocking, not 0")
    else:
        notes.append("9. check.py: 0 blocking")

    notes.append(READS_PROSE)

    ready = len(hard_fail) == 0
    print(f"{args.slice}: {'yes' if ready else 'no'}")
    if hard_fail:
        print("missing:")
        for m in hard_fail:
            print(f"  - {m}")
    print("notes:")
    for n in notes:
        print(f"  - {n}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", required=True)
    ap.add_argument("--book", required=True)
    ap.add_argument("--slice", required=True)
    ap.add_argument("--check-blocking", type=int, default=None)
    ap.set_defaults(func=cmd_run)
    args = ap.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
