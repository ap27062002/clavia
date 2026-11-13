"""A review that runs in rounds, and its way out (LINE.md lesson 6).

A fresh reviewer writes <name>.md with `round: <n>` in its front matter. From round 2 on, it first renames
the last round's file to <name>-round-<n - 1>.md beside it, so every earlier round is kept. A review runs at
most `last` rounds. A blocking finding blocks, except in the last round: one the main session handed to the
person, as a row under "## Open findings" with a what and a why left open, does not block, and the step names
it. After the step passes, close() moves the review and its rounds into agreed/, so the next review starts
again at round 1.

write-proofs' `agree`, make-decisions' D16 and write-prd's `open_findings.py` read this. Each step closes a passed review, so the next one starts
at round 1: write-proofs' `agree` right after it agrees the rows, and make-decisions' `blind_doors.py` (step 5)
when the next review starts, because review-pack still reads the passed review's Open findings (#244). Standard
library only, like judged.py: each caller reads its own review file and passes the round, its open blocking
findings and its Open findings rows.
"""
import datetime
import os


def round_of(value):
    """(the round number, faults) from the `round:` value of a review's front matter."""
    try:
        return int((value or "").strip()), []
    except ValueError:
        return 0, [f"front matter round '{(value or '').strip()}' is not a number"]


def earlier_rounds(path, rnd):
    """The paths of the rounds before round rnd: <name>-round-<n>.md beside the review, n from 1 to rnd - 1."""
    stem = os.path.splitext(path)[0]
    return [f"{stem}-round-{n}.md" for n in range(1, rnd)]


def round_faults(path, rnd, last, blocking, handed, hand_how, earlier=None):
    """(faults, {finding id: its Open findings row} for each blocking finding the last round hands to the person).
    blocking: the ids of the review's blocking findings still open. handed: {finding id: row} of its
    "Open findings" table (finding | what | why left open). hand_how: what the main session does to hand a
    finding to the person, said in the fault after the last round. earlier: the paths of the earlier rounds,
    for a review whose rounds are named another way (write-prd's review/round-<n>.md); by default
    earlier_rounds(path, rnd)."""
    name = os.path.basename(path)
    faults = []
    if rnd > last:
        faults.append(f"{name}: round {rnd}; a review runs at most {last} rounds. After round {last}, {hand_how}")
    faults += [f"{name}: round {rnd}, but {os.path.basename(f)} is missing: each new round first renames the "
               f"last one to it" for f in (earlier_rounds(path, min(rnd, last)) if earlier is None else earlier)
               if not os.path.isfile(f)]
    passed = {}
    for fid in blocking:
        h = handed.get(fid)
        if not h:
            faults.append(f"{name}: blocking finding {fid} is still open"
                          + (f"; after round {last}, {hand_how}" if rnd >= last else ""))
        elif rnd != last:
            faults.append(f"{name}: {fid} is handed to the person in round {rnd}; only round {last} may do that. "
                          "Fix it and run the next round")
        elif not (h.get("what") or "").strip() or not (h.get("why left open") or "").strip():
            faults.append(f"{name}: Open findings {fid} needs a what and a why left open")
        else:
            passed[fid] = h
    faults += [f"{name}: Open findings names {fid}, which is not an open blocking finding of this round"
               for fid in sorted(set(handed) - set(blocking))]
    return faults, passed


def close(path, rnd):
    """After the step passes: move the review and its earlier rounds into <dir>/agreed/<name>.<date>/, so the
    next review starts again at round 1. Returns the new folder."""
    stem = os.path.splitext(os.path.basename(path))[0]
    base = os.path.join(os.path.dirname(os.path.abspath(path)), "agreed", f"{stem}.{datetime.date.today().isoformat()}")
    dest, n = base, 1
    while os.path.exists(dest):
        n += 1
        dest = f"{base}.{n}"
    os.makedirs(dest)
    for f in earlier_rounds(path, rnd) + [path]:
        if os.path.isfile(f):
            os.rename(f, os.path.join(dest, os.path.basename(f)))
    return dest
