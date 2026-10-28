#!/usr/bin/env python3
"""dev-loop pick, short path: write each slice's chg.md and proof.md from batch.json, by script.

    python3 <plugin>/skills/dev-loop/scripts/write_short_slice.py --batch batch.json [--work <work>] [--date YYYY-MM-DD]

write-back (S9) needs both files. In a batch, no agent wrote them, so write-back found nothing
to read and an agent edited the book by hand. This script writes them from what pick.py already
put in batch.json, for every slice of the batch (each gap row names its slice in gaps.json):

  <work>/slices/<slice-id>/chg.md     a change block that names every book id the slice's gap rows
                                      fix as `changed` (the book text is kept; the code follows it)
  <work>/slices/<slice-id>/proof.md   one row per rule, in templates/proof.md's columns. The test
                                      is run_tests.py --rule <rule>; `expected` is the gap row's
                                      target_says and `fail if` is its code_does

It never overwrites a file. It writes no proof.md when the slice has proofs.md (the full line
wrote it) or when its size.json says "full".
Exit 0 when done, 2 when batch.json or gaps.json cannot be read.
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
import settings  # noqa: E402
from ids import shape  # noqa: E402  (write-prd)

PROVEN_SHAPES = ("rule", "ripple", "partway")   # write-back's common.PROVEN_SHAPES


def cell(v):
    return str(v or "").replace("|", "\\|").replace("\n", " ").strip()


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


def proof_text(sid, s):
    lines = [f"---\nslice: {sid}\nkind: proof-short-path\nwritten_by: write_short_slice.py\n---\n",
             "# Proof (short path)\n",
             f"Written from batch.json. One row per rule the gap rows {', '.join(g['id'] for g in s['gaps'])} fix.\n",
             "| id | rule | oracle | setup | action | expected | fail if |", "|---|---|---|---|---|---|---|"]
    for rid in book_ids(s["gaps"]):
        if shape(rid) not in PROVEN_SHAPES:
            continue
        gap = next(g for g in s["gaps"] if g.get("book_id") == rid)
        lines.append(f"| proof.{rid.replace('.', '-')} | {rid} | run | the setup steps of {rid}'s test rows "
                     f"(tests/automations/) | run_tests.py --rule {rid} | {cell(gap.get('target_says'))} "
                     f"| the code still does: {cell(gap.get('code_does'))} |")
    return "\n".join(lines) + "\n"


def size_says_full(slice_dir):
    p = os.path.join(slice_dir, "size.json")
    if not os.path.isfile(p):
        return False
    with open(p, encoding="utf-8") as fh:
        return json.load(fh).get("decision") == "full"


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
    ap.add_argument("--date", default=datetime.date.today().isoformat(), help="the date in the chg id")
    a = ap.parse_args(argv)
    work = a.work or str(settings.load().folder("work"))
    try:
        with open(a.batch, encoding="utf-8") as fh:
            batch = json.load(fh)
        with open(os.path.join(work, "gaps", "gaps.json"), encoding="utf-8") as fh:
            gap_slices = {r["id"]: r.get("slice") for r in json.load(fh).get("rows", [])}
    except (OSError, json.JSONDecodeError) as exc:
        print(f"write_short_slice: {exc}", file=sys.stderr)
        return 2
    for sid, s in slices_of(batch, gap_slices).items():
        sdir = os.path.join(work, "slices", sid)
        did = []
        if write_new(os.path.join(sdir, "chg.md"), chg_text(sid, s, a.date)):
            did.append("chg.md")
        full = os.path.exists(os.path.join(sdir, "proofs.md")) or size_says_full(sdir)
        if not full and write_new(os.path.join(sdir, "proof.md"), proof_text(sid, s)):
            did.append("proof.md")
        print(f"{sid}: wrote {', '.join(did)}" if did else f"{sid}: nothing to write (files there, or full line)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
