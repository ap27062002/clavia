#!/usr/bin/env python3
"""dev-loop pick, short path: write each slice's chg.md from batch.json, by script.

    python3 <plugin>/skills/dev-loop/scripts/write_short_slice.py --batch batch.json [--work <work>] [--book <book>] [--date YYYY-MM-DD]

write-back (S9) needs the change note. In a batch, no agent wrote it, so write-back found nothing
to read and an agent edited the book by hand. This script writes it from what pick.py already
put in batch.json, for every slice of the batch (each gap row names its slice in <book>/data/gaps.json):

  <work>/slices/<slice-id>/chg.md     a change block that names every book id the slice's gap rows
                                      fix as `changed` (the book text is kept; the code follows it)

It writes no proof file. The slice's tests are the book's proof rows (<book>/data/proofs.json) that prove its
rules. It never overwrites a file.
Exit 0 when done, 2 when batch.json or the gap rows cannot be read.
"""
import argparse
import datetime
import json
import os
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILLS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(os.path.dirname(SKILLS), "scripts"))
sys.path.insert(0, os.path.join(SKILLS, "write-prd", "book", "scripts"))
import data  # noqa: E402  (write-prd: the one reader of <book>/data/)
import settings  # noqa: E402


def slices_of(batch, gap_slices):
    """{slice id: {"tickets": [...], "gaps": [gap entries]}} in batch order."""
    out = {}
    for g in batch.get("groups", []):
        for gap in g.get("gaps", []):
            sid = gap_slices.get(gap.get("id"))
            if not sid:
                continue
            s = out.setdefault(sid, {"tickets": [], "gaps": []})
            if gap.get("ticket") and gap["ticket"] not in s["tickets"]:
                s["tickets"].append(gap["ticket"])
            if gap not in s["gaps"]:
                s["gaps"].append(gap)
    return out


def book_ids(gaps):
    out = []
    for gap in gaps:
        if gap.get("book_id") and gap["book_id"] not in out:
            out.append(gap["book_id"])
    return out


def chg_text(sid, s, date):
    ids = book_ids(s["gaps"])
    gap_ids = ", ".join(g["id"] for g in s["gaps"])
    return (f"---\nslice: {sid}\ntitle: {', '.join(s['tickets'])}: the code follows the book\n"
            f"written_by: write_short_slice.py\n---\n\n"
            f"```change\nid: chg.{date}.{sid.replace('slice.', '', 1)}\n"
            f"why: target text kept; the code must follow it (gap rows {gap_ids})\n"
            f"decisions: []\nadded: []\nchanged: [{', '.join(ids)}]\nremoved: []\n```\n")


def write_new(path, text):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)
    return True


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--batch", required=True, help="pick.py's batch.json")
    ap.add_argument("--work", help="the <work> folder (default: folders.work)")
    ap.add_argument("--book", help="the book folder, whose data/gaps.json holds the gap rows (default: folders.book)")
    ap.add_argument("--date", default=datetime.date.today().isoformat(), help="the date in the chg id")
    a = ap.parse_args(argv)
    work = a.work or str(settings.load().folder("work"))
    book = a.book or str(settings.load().folder("book"))
    try:
        with open(a.batch, encoding="utf-8") as fh:
            batch = json.load(fh)
        if not os.path.isfile(data.path(book, "gaps")):
            raise OSError(f"no gap rows: {data.path(book, 'gaps')} does not exist")
        gap_slices = {r["id"]: r.get("slice") for r in data.load(book, "gaps")}
    except (OSError, json.JSONDecodeError, data.DataError) as exc:
        print(f"write_short_slice: {exc}", file=sys.stderr)
        return 2
    for sid, s in slices_of(batch, gap_slices).items():
        sdir = os.path.join(work, "slices", sid)
        wrote = write_new(os.path.join(sdir, "chg.md"), chg_text(sid, s, a.date))
        print(f"{sid}: wrote chg.md" if wrote else f"{sid}: nothing to write (chg.md is there)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
