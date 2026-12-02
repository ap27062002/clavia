#!/usr/bin/env python3
"""Checks a gap list: the full list's folder (its rows in <book>/data/gaps.json), or another folder's gaps.json.

    python3 scripts/check.py <gaps-dir or gaps.json> [--draft] [--full]
    python3 scripts/check.py <gaps-dir>/done/<part>.json      checks one agent's rows alone

Given one done/<part>.json, it takes the book, as-built book and inventory from candidates.json
beside done/, and checks only that file's rows. A confirm agent runs it before join.py.
G12 is stricter here than on the list: a row being written must name its feature. G15 runs only here: a row
being written quotes the text of its rule; on the list, R4 lists the same rows and blocks nothing.

Given a list, G14 also runs join.py on a copy of candidates.json and done/ in a temp folder,
and blocks when the list or gaps.md is not what join.py writes. A row closed by hand fails it:
close a row in its done/<part>.json and run join.py.

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing ids>
A row's id is a key, not a label: it keeps the kind find.py first gave it, so no check compares the id with
`kind`. A confirmer changes `kind` and keeps the id; a renamed id leaves its candidate open, and G7 blocks it.
--draft turns G7 (rows still to check) into a report, for use between steps.
--full prints every failing item under its line.
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
import os
import shutil
import sys
import tempfile

import join

from common import (LEVELS, SRC, STATUSES, aliases, data, folder_head, inventory_ids, is_slice_id, list_book,
                    list_rows, live_features, load_json, parse, questions_skipped, quote_found, row_problems,
                    rows_with_no_feature, target_not_in_rule)

BLANK = ("", "-", "n/a", "unknown")


def old_id_hint(T, i):
    """When a missing book id is an old id, the page whose old_ids holds it, and its live id."""
    if i not in T["old_ids"]:
        return ""
    live = T["live_id_of"].get(i)
    return f" (an old id on {sorted(T['old_ids'][i])[0]}" + (f"; use {live})" if live else ")")


def load(path):
    """(head, rows, one_part). The full list's folder: its head from candidates.json, its rows from
    <book>/data/gaps.json. A folder's own gaps.json holds both. A done/<part>.json holds rows only (a list, or
    {"rows": [...]}); its head comes from candidates.json (or gaps.json) in the gaps folder above done/.
    A done row with no feature key takes its candidate's, the same as in join.py."""
    if os.path.isdir(path):
        if list_book(path):
            try:
                return folder_head(path), list_rows(path), False
            except data.DataError as e:
                sys.exit(f"refused: {e}")
        path = os.path.join(path, "gaps.json")
    got = load_json(path)
    if isinstance(got, dict) and "book" in got:
        return got, got.get("rows", []), False
    rows = got.get("rows", []) if isinstance(got, dict) else got
    gaps_dir = os.path.dirname(os.path.dirname(os.path.abspath(path)))
    for name in ("candidates.json", "gaps.json"):
        p = os.path.join(gaps_dir, name)
        if os.path.exists(p):
            head = load_json(p)
            found = {r.get("id"): r for r in head.get("rows", []) if "feature" in r}
            rows = [dict(r, feature=found[r.get("id")]["feature"]) if "feature" not in r and r.get("id") in found else r
                    for r in rows]
            return {k: v for k, v in head.items() if k != "rows"}, rows, True
    sys.exit(f"{path}: no candidates.json or gaps.json in {gaps_dir}, so the book is not known. Run find.py first.")


def candidate_says(gaps_path):
    """{row id: target_says} of the candidates find.py wrote from the book in this run: candidates.json in the
    gaps folder, beside gaps.json, or in the gaps folder above done/."""
    here = os.path.abspath(gaps_path) if os.path.isdir(gaps_path) else os.path.dirname(os.path.abspath(gaps_path))
    for d in (here, os.path.dirname(here)):
        p = os.path.join(d, "candidates.json")
        if os.path.exists(p):
            return {r.get("id"): r.get("target_says") for r in load_json(p).get("rows", [])}
    return {}


def target_problems(T, rows, cand_says):
    """G15 and R4: each confirmed row whose target_says is not find.py's own words for it, and does not quote
    the text of its rule (#303)."""
    return [f"{r['id']}: {why}" for r in rows if r.get("status") == "confirmed"
            and (r.get("target_says") or "") != (cand_says.get(r.get("id")) or "")
            for why in [target_not_in_rule(T, r.get("book_id"), r.get("target_says"))] if why]


def join_differs(gaps_path):
    """G14: how the list and gaps.md differ from what join.py builds from candidates.json and done/.
    Only for a gaps folder or a gaps.json with candidates.json beside it; a done/<part>.json alone has nothing
    to join. The full list's rows are read from <book>/data/gaps.json; its head is candidates.json itself."""
    is_dir = os.path.isdir(gaps_path)
    gaps_dir = os.path.abspath(gaps_path) if is_dir else os.path.dirname(os.path.abspath(gaps_path))
    cand = os.path.join(gaps_dir, "candidates.json")
    if not (is_dir or os.path.basename(gaps_path) == "gaps.json") or not os.path.exists(cand):
        return []
    book = list_book(gaps_dir)
    name = "data/gaps.json" if book else "gaps.json"
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copy(cand, tmp)
        if os.path.isdir(os.path.join(gaps_dir, "done")):
            shutil.copytree(os.path.join(gaps_dir, "done"), os.path.join(tmp, "done"))
        join.join(tmp)
        want = load_json(os.path.join(tmp, "gaps.json"))
        with open(os.path.join(tmp, "gaps.md")) as fh:
            want_md = fh.read()
    try:
        have = {"rows": list_rows(gaps_dir)} if book else load_json(os.path.join(gaps_dir, "gaps.json"))
    except (OSError, ValueError, data.DataError) as e:
        return [f"{name}: cannot be read ({e})"]
    out = []
    head_keys = [] if book else sorted(k for k in set(have) | set(want) if k != "rows" and have.get(k) != want.get(k))
    if head_keys:
        out.append(f"gaps.json: {', '.join(head_keys)} differ from join.py's output")
    have_rows = {r.get("id"): r for r in have.get("rows", [])}
    want_rows = {r["id"]: r for r in want["rows"]}
    for rid in sorted(set(have_rows) | set(want_rows), key=str):
        h, w = have_rows.get(rid), want_rows.get(rid)
        if w is None:
            out.append(f"{rid}: in {name}, but join.py does not make it")
        elif h is None:
            out.append(f"{rid}: join.py makes it, but {name} does not have it")
        elif h != w:
            keys = sorted(k for k in set(h) | set(w) if h.get(k) != w.get(k))
            said = [f"status '{h.get('status')}' in {name}, '{w.get('status')}' from join.py"] if "status" in keys else []
            out.append(f"{rid}: {', '.join(said + [k for k in keys if k != 'status'])} differ from join.py's output")
    md = os.path.join(gaps_dir, "gaps.md")
    if not os.path.exists(md):
        out.append("gaps.md: missing")
    else:
        with open(md) as fh:
            if fh.read() != want_md:
                out.append("gaps.md: differs from join.py's output")
    return out


def run(gaps_path, draft=False):
    head, rows, one_part = load(gaps_path)
    T = parse(head["book"])
    A = parse(head["as_built"]) if head.get("as_built") else None
    inv = load_json(head["inventory"]) if head.get("inventory") else {}
    known = set(T["defs"]) | set(T["actions"]) | set(T["things"]) | inventory_ids(inv)
    if A:
        known |= set(A["defs"]) | set(A["actions"]) | set(A["things"])
    slices = {k for k in T["defs"] if k.startswith("slice.")}
    inv_dir = os.path.dirname(head["inventory"]) if head.get("inventory") else "."
    alias_map = aliases(inv, [head["book"], head.get("as_built")], inv_dir)
    conf = [r for r in rows if r.get("status") == "confirmed"]
    # A row being written must quote the live book (G15). On the whole list an old row may predate the check,
    # so R4 lists it and blocks nothing: a copy may not add blocking items to an app's list.
    not_quoted = target_problems(T, conf, candidate_says(gaps_path))

    def blank(v):
        return (v or "").strip().lower() in BLANK or (v or "").strip().lower().startswith("unknown:")

    # A row with no feature key on the whole list is old, and R3 lists it: a copy may not add blocking items to an
    # app's list (README, "Changing a skill"). In one done file it is a row being written, so it must name one (#198).
    homes = live_features(T)
    g12, features_of = [], {}
    for r in conf:
        if "feature" not in r:
            if one_part:
                g12.append(f"{r['id']}: no feature key: name its home feature")
            continue
        f = (r["feature"] or "").strip()
        if not f:
            g12.append(f"{r['id']}: no feature")
            continue
        if f not in homes:
            g12.append(f"{r['id']}: feature '{f}' is not a row marked in, in section 2 of a live feature page")
        features_of.setdefault(r.get("slice"), set()).add(f)
    g12 += [f"{s}: its rows name {len(fs)} features ({', '.join(sorted(fs))}); a slice has one"
            for s, fs in sorted(features_of.items()) if len(fs) > 1]

    seen, dup = set(), []
    for r in rows:
        if r.get("id") in seen:
            dup.append(r.get("id"))
        seen.add(r.get("id"))

    # A book with no slices.md yet (a new target book): the suggested ids are the slice ids
    # until write-back adds slices.md (skills/LINE.md). Nothing to report then.
    if "slices.md" in T["files"]:
        r2_name = "slices named by confirmed rows that the target book's slices.md does not have yet"
        r2_items = sorted({r["slice"] for r in conf if is_slice_id(r.get("slice")) and r["slice"] not in slices})
    else:
        r2_name = "the book has no slices.md yet, so the suggested slice ids stand as the slice ids (LINE.md)"
        r2_items = []

    checks = [
        ("G1", True, "every confirmed row has a book id the target book, the as-built book or the inventory has",
         [f"{r['id']}: '{r.get('book_id')}'" + old_id_hint(T, r.get("book_id")) for r in conf if r.get("book_id") not in known]),
        ("G2", True, "every confirmed row has a source quote: alias:path \"quote\"",
         [f"{r['id']}: '{r.get('source')}'" for r in conf if "G2" in row_problems(r)]),
        ("G3", True, "every row's kind is from the list",
         [f"{r.get('id')}: '{r.get('kind')}'" for r in rows if "G3" in row_problems(r)]),
        ("G4", True, "every row's severity is from the list",
         [f"{r.get('id')}: '{r.get('severity')}'" for r in rows if "G4" in row_problems(r)]),
        ("G5", True, "every confirmed row names a slice id: slice.<thing>-<slug>",
         [f"{r['id']}: '{r.get('slice')}'" for r in conf if "G5" in row_problems(r)]),
        ("G6", True, "every row id is used once", dup),
        ("G7", not draft, "no row is still a candidate",
         [r["id"] for r in rows if r.get("status") == "candidate"]),
        ("G8", True, "every row's status is from the list, every dropped row has a reason, and that reason "
                     "is not just the as-built text find.py already quoted (that argues for the gap, not against it)",
         [f"{r.get('id')}: status '{r.get('status')}'" for r in rows if r.get("status") not in STATUSES] +
         [f"{r['id']}: no reason" for r in rows if r.get("status") == "dropped" and blank(r.get("reason"))] +
         [f"{r['id']}: reason copies the as-built text" for r in rows if r.get("status") == "dropped"
          and not blank(r.get("reason"))
          and ((r.get("reason") or "").strip().lower().startswith("as-built [")
               or (r.get("reason") or "").strip() == (r.get("code_does") or "").strip())]),
        ("G9", True, "every confirmed row says what the target says and what the code does",
         [r["id"] for r in conf if blank(r.get("target_says")) or blank(r.get("code_does"))]),
        ("G10", True, "every confirmed one-way-door row says in its reason what cannot be undone: "
                      "'cannot undo: <what is sent or lost for good>'",
         [r["id"] for r in conf if "G10" in row_problems(r)]),
        ("G11", True, "every checked row of questions answers each one in its reason or code_does: a <screen>.not-ok-answer "
                      "row (refused:, failed:, no status:, new scope:, dialog input:) and a <control>.control-matches-save "
                      "row (offers:, accepts:, refuses:, promises:); n/a with why is an answer",
         [f"{r['id']}: skips {', '.join(questions_skipped(r))}" for r in rows if questions_skipped(r)]),
        ("G12", True, "every confirmed row names its home feature: a row marked in, in the In and out table of a "
                      "live feature page; every row of one slice names the same one; on one done file, a row with no "
                      "feature key fails too", g12),
        ("G13", True, "every row's level is main, edge or blank (find.py copies it from the row's rule; "
                      "blank lets the row's kind decide)",
         [f"{r.get('id')}: level '{r.get('level')}'" for r in rows
          if (r.get("level") or "").strip() not in ("",) + LEVELS]),
        ("G14", True, "the list (data/gaps.json, or a folder's own gaps.json) and gaps.md are what join.py builds from candidates.json and done/: nobody edits "
                      "them by hand; to close or change a row, change it in its done/<part>.json and run join.py",
         join_differs(gaps_path)),
        ("G15", one_part, "every confirmed row on one done file whose book_id is a live rule quotes that rule: its "
                          "target_says is find.py's own words for it, or holds 5 words in a row from the rule's own "
                          "text (its heading and sentence) and no number the rule lacks (1,000 is 1000, fifty is 50). "
                          "It does not judge a wrong fact told in the rule's words, or a rule silent on the case: "
                          "the reviewer reads those",
         not_quoted if one_part else []),
        ("R4", False, "confirmed rows on the whole list whose target_says does not quote their rule: "
                      "read the rule again, and quote it or drop the row as a book question",
         [] if one_part else not_quoted),
        ("R2", False, r2_name, r2_items),
        ("R3", False, "confirmed rows with no feature key, from before rows named a feature: confirm them again to "
                      "give each one", rows_with_no_feature(conf)),
        ("R1", False, "source quotes not found again in their file",
         [f"{r['id']}: {why}" for r in conf for why in [quote_found(r.get("source"), alias_map)]
          if why and SRC.fullmatch((r.get("source") or "").strip())]),
    ]
    return checks


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gaps")
    ap.add_argument("--draft", action="store_true")
    ap.add_argument("--full", action="store_true")
    args = ap.parse_args()
    target = args.gaps
    if os.path.basename(target) == "gaps.json" and list_book(os.path.dirname(os.path.abspath(target))):
        target = os.path.dirname(os.path.abspath(target))   # the full list's rows are in <book>/data/gaps.json now
    failed = False
    for cid, blocking, name, items in run(target, args.draft):
        print(f"{cid} {'block' if blocking else 'report'} {len(items)} {items[:5]}  # {name}")
        if args.full:
            for i in items:
                print(f"    {i}")
        failed |= blocking and bool(items)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
