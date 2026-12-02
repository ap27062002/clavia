#!/usr/bin/env python3
"""Checks the files check-today writes in one slice folder: today.md, chg.md and, with --final, today-check.md.

    python3 scripts/check.py <slice-dir> --book <book> --inventory <inventory.json>
        [--as-built <dir>] [--work <book>-work] [--final] [--full]

It also runs bugs.py (B, F and M checks: bug class, feature rows in the book, similar misses judged)
and skills_todo.py (W0 to W4: no lesson from an earlier run left open, read from <book>/data/lessons.json).
A gap row today.md names is checked against <book>/data/gaps.json, when the book has that file.
--work defaults to the folder two levels above the slice folder (<book>-work).
    python3 scripts/check.py <slice-dir> --sample      # print the claims the fresh checker must re-open

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>  # what it asks
Exit code 1 when any blocking check counts more than 0.
"""
import argparse
from datetime import datetime
import glob
import hashlib
import math
import os
import re
import subprocess
import sys
import time

from common import (AGREE, ANSWERS, CALL_ALIAS, CHANGE_TYPES, CHECK_HEADER, CLAIM_ID, DIS_ID, DISAGREE_KINDS, HIDDEN_ID,
                    HIDDEN_KINDS, LIMIT_CLAIM, LOCAL_REF, OPEN_ID, ROLES, TODAY_HEADINGS, TODAY_TABLES, VERSIONED, as_ids,
                    bad_rows, blank, code_aliases, defined_in, highest_version, known_ids, load_json, md, parse,
                    help_text_problem, quote_problem, read, section_text, sections, settled_ids, shape, source_parts,
                    split_sources, tables_by_header, thing_of, UNPROVEN, version_problem)
import bugs
import data  # noqa: E402  (write-prd, on the path common.py set: the one reader of <book>/data/)
import skills_todo
from parse import HEADINGS as PAGE_HEADINGS
from parse import T as PARSE_T

CHG_HEADINGS = ["1. Why", "2. Rows", "3. New and changed rows in full"]
CHG_HEADER = "id | added, changed or removed | page | what"
CHG_KEYS = ["id", "why", "decisions", "added", "changed", "removed"]
PAGE_KEYS = ["id", "thing", "verb", "touches", "writes_fields", "writes_history", "edits_kinds"]
FIX_KINDS = ("wrong-fact", "source-stale", "missing-in-book", "version-stale", "unknown-settled")
# words a row uses when it claims a rule for every screen, not one action on one thing (C9)
EVERY_SCREEN = re.compile(r"\b(?:on|across|in) (?:every|all|each|any) (?:screens?|pages?)\b|\bacross (?:the )?screens\b"
                          r"|\b(?:every|all) screens? shows?\b", re.I)


# row kinds that live in a table of a book page (rules and examples live in blocks)
TABLE_ROW = {"field", "state", "link", "condition", "reach", "history", "keep", "conflict", "ripple", "partway",
             "case", "screen-text", "control", "kind"}
NEW_ROW_HEADER = {k: PARSE_T[pk][sec] for k, (pk, sec) in {
    "ripple": ("action", "4. Ripple"), "partway": ("action", "5. People part way through"),
    "case": ("action", "6. Other cases"), "screen-text": ("action", "7. Screen text that must match"),
    "field": ("thing", "2. Fields"), "link": ("thing", "6. Links it stores"), "condition": ("thing", "8. Conditions"),
    "history": ("thing", "11. History rule"), "keep": ("thing", "12. Keep and erase rule"),
    "conflict": ("thing", "13. Conflicts")}.items()}


def book_header(B, book, i):
    """The header of the book table that holds row i, read from the page that defines it."""
    for rel in B["defs"].get(i, []):
        for tb in md.tables(B["files"].get(rel, "")):
            if any(r.get("id") == i for r in tb["rows"]):
                return " | ".join(tb["header"])
    return None


def rows(text, key):
    return tables_by_header(text).get(TODAY_TABLES[key], [])


OTHER_SLICE = re.compile(r"\bbuilt by (slice\.[a-z0-9][\w-]*)")


def feature_rows_left_out(book, fm, touched_ids, chg_ids, whys=None):
    """C10's items. A feature slice builds the rows its book change put in the book, so which rows chg.md
    lists is not the reader's choice (#237): every row the change note named as book_change adds,
    changes or removes, and that this slice touches, is a row in chg.md. The one way out: another slice
    builds it, and the row's `why` cell in the touched table says `built by <that slice id>`.
    Empty for a bug slice."""
    if fm.get("slice_kind") != "feature" or not fm.get("book_change"):
        return []
    whys = whys or {}
    elsewhere = {i for i, w in whys.items()
                 if any(s != fm.get("slice") for s in OTHER_SLICE.findall(w or ""))}
    named = []
    for p in glob.glob(os.path.join(book, "changes", "*", "*.md")):
        t = read(p)
        if md.front_matter(t).get("id") != fm["book_change"]:
            continue
        for blk, _ in md.fenced(t, "change"):
            for key in ("added", "changed", "removed"):
                named += md.as_list(blk.get(key))
    return [f"{i}: {fm['book_change']} names it and the slice touches it" for i in dict.fromkeys(named)
            if i in touched_ids and i not in chg_ids and i not in elsewhere]


def claims_of(today):
    return rows(today, "claims")


def sample(slice_id, claims):
    """Every claim that does not agree with the book, plus 1 in 5 of the rest (at least 1), picked by hash."""
    must = [c["id"] for c in claims if c.get("agree") != "yes"]
    rest = sorted((c["id"] for c in claims if c.get("agree") == "yes"),
                  key=lambda i: hashlib.sha1(f"{slice_id}:{i}".encode()).hexdigest())
    n = max(1, math.ceil(len(rest) / 5)) if rest else 0
    return sorted(set(must) | set(rest[:n]))


def run(d, book, as_built, inventory, final):
    out = []

    def add(cid, blocking, name, items):
        out.append((cid, blocking, name, items))

    tpath, cpath, kpath = (os.path.join(d, n) for n in ("today.md", "chg.md", "today-check.md"))
    for p in (tpath, cpath):
        if not os.path.isfile(p):
            add("F0", True, "today.md and chg.md exist", [p])
    if out:
        return out
    today, chg = read(tpath), read(cpath)
    touched = load_json(os.path.join(d, "touched.json")) if os.path.isfile(os.path.join(d, "touched.json")) else None
    B = parse(book)
    A = parse(as_built) if as_built and os.path.abspath(as_built) != os.path.abspath(book) else None
    known = known_ids(B, A)
    inv = load_json(inventory)
    alias_map = code_aliases(inv, os.path.dirname(os.path.abspath(inventory)))
    # T0: a quote check that can open nothing must fail, never count 0. read.py writes
    # sources[].root relative to its own --out folder, so a copy of inventory.json kept
    # anywhere else resolves its code roots to folders that do not exist, and every T4
    # quote then answers "no file" while the run still reports green.
    missing_roots = [f"alias {a}: code root not found: {p_}" for a, p_ in sorted(alias_map.items())
                     if not os.path.isdir(p_)]
    if not alias_map:
        missing_roots.append("the inventory names no code root at all (sources is empty or absent)")
    fm = md.front_matter(today)
    slice_id = fm.get("slice", "")

    # ---- today.md -------------------------------------------------------------------------
    t1 = [f"front matter has no {k}" for k in ("slice", "kind", "from", "book", "reader", "made_at", "status")
          if not fm.get(k)]
    if shape(slice_id) != "slice":
        t1.append(f"slice '{slice_id}' is not slice.<thing>-<slug>")
    if fm.get("kind") != "today":
        t1.append("kind is not today")
    if fm.get("from") not in ("request", "gaps", "both"):
        t1.append("from is not request, gaps or both")
    got = [h for h, _ in sections(today)]
    if got != TODAY_HEADINGS:
        t1.append(f"headings {got}")
    t1 += [f"line {n}: wrong number of cells" for n in bad_rows(today)]
    add("T0", True, "every code root the inventory names exists, so a quote check can really open a file "
        "(a check that reads nothing never passes)", missing_roots)
    add("T1", True, "today.md has its front matter, its 8 headings in order, and whole table rows", t1)

    ask = section_text(today, "1. The ask")
    t2 = []
    if fm.get("from") in ("request", "both") and not re.search(r"^> \S", ask, re.M):
        t2.append("no request quoted with '> '")
    gap_rows = rows(today, "ask-gaps")
    if fm.get("from") in ("gaps", "both"):
        if not gap_rows:
            t2.append("no gap rows table")
        if os.path.isfile(data.path(book, "gaps")):
            try:
                g = {r["id"]: r for r in data.load(book, "gaps")}
            except data.DataError as e:
                g = {}
                t2.append(f"the gap rows cannot be read: {e}")
            for r in gap_rows:
                gr = g.get(r["gap id"])
                if not gr:
                    t2.append(f"{r['gap id']}: not in data/gaps.json")
                elif gr.get("status") != "confirmed" or gr.get("slice") != slice_id:
                    t2.append(f"{r['gap id']}: not a confirmed row of {slice_id}")
    add("T2", True, "the ask is quoted, and every gap row is a confirmed row of this slice", t2)
    gap_ids = {r["gap id"] for r in gap_rows}

    claims = claims_of(today)
    cids = [c["id"] for c in claims]
    t3 = [f"{i}: used twice" for i in set(cids) if cids.count(i) > 1]
    t3 += [f"{i}: not t.<nn>" for i in cids if not CLAIM_ID.match(i)]
    if not claims:
        t3.append("no claims")
    for c in claims:
        bid = c.get("book id", "")
        if bid != "none" and bid not in known:
            t3.append(f"{c['id']}: book id '{bid}' is in no book")
        if c.get("agree") not in AGREE:
            t3.append(f"{c['id']}: agree '{c.get('agree')}'")
        if bid == "none" and c.get("agree") != "not-in-book":
            t3.append(f"{c['id']}: book id none needs agree not-in-book")
        if blank(c.get("claim")):
            t3.append(f"{c['id']}: no claim")
    add("T3", True, "every claim has a t.<nn> id, a book id that exists (or none), and agree yes, no or not-in-book", t3)

    hidden = rows(today, "hidden")
    sourced = [(c["id"], s) for c in claims for s in split_sources(c.get("source"))
               if (source_parts(s) or ("",))[0] != CALL_ALIAS] + \
              [(h["id"], s) for h in hidden for s in split_sources(h.get("source"))]
    no_src = [c["id"] for c in claims if not split_sources(c.get("source"))] + \
             [h["id"] for h in hidden if not split_sources(h.get("source"))]
    add("T4", True, "every claim and hidden link has a code source, its quote is found in that file, and it is "
        "code, not help or description text",
        [f"{i}: no source" for i in no_src] +
        [f"{i}: {why}" for i, s in sourced for why in [quote_problem(s, alias_map)] if why] +
        [f"{i}: {why}" for i, s in sourced for why in [help_text_problem(s, alias_map)] if why])
    add("T5", True, "every cited versioned file is the highest saved version on disk",
        [f"{i}: {why}" for i, s in sourced for why in [version_problem(s, alias_map)] if why])

    # T14: "the platform cannot do X" read off a type, a schema or a doc is a guess. A type with no
    # field for X says nothing about what the call does with X. Such a claim cites one saved real
    # call (call:<file in the slice folder> "quote from the answer"), or starts "unproven:"
    # and an open point names it, so nobody builds a workaround on it as if it were a fact.
    open_claims = {x for r in rows(today, "open") for x in as_ids(r.get("claims"))}
    t14 = []
    for c in claims:
        text = c.get("claim", "")
        if not LIMIT_CLAIM.search(text):
            continue
        calls = [p for p in map(source_parts, split_sources(c.get("source"))) if p and p[0] == CALL_ALIAS]
        if text.strip().lower().startswith(UNPROVEN):
            if c["id"] not in open_claims:
                t14.append(f"{c['id']}: unproven limit, but no open point names it")
            continue
        if not calls:
            t14.append(f"{c['id']}: says the platform cannot do something, but cites no real call: "
                       "add call:<file> \"<answer words>\", or start the claim with 'unproven:'")
        for _a, path, quote in calls:
            full = os.path.join(d, path)
            if not os.path.isfile(full):
                t14.append(f"{c['id']}: no saved call {path} in the slice folder")
                continue
            body = read(full)
            m = re.search(r"^answer:", body, re.M | re.I)
            if not re.search(r"^request:", body, re.M | re.I) or not m:
                t14.append(f"{c['id']}: {path} needs a 'request:' line and an 'answer:' line")
            elif quote not in body[m.start():]:
                t14.append(f"{c['id']}: quote is not in the answer part of {path}")
    add("T14", True, "a claim that the platform cannot do something cites one real call and its answer, "
        "not only a type or a doc; else it says 'unproven:' and an open point names it", t14)

    trows = rows(today, "touched")
    t6 = []
    listed = {r["id"]: r for r in trows}
    if touched:
        if touched.get("slice") and touched["slice"] != slice_id:
            t6.append(f"touched.json is for {touched['slice']}")
        t6 += [f"{r['id']}: from touched.json, not in the table" for r in touched["rows"] if r["id"] not in listed]
        found_ids = {r["id"] for r in touched["rows"]}
    else:
        t6.append("no touched.json: run find_touched.py")
        found_ids = set()
    for r in trows:
        if r["id"] not in known:
            t6.append(f"{r['id']}: in no book")
        if r.get("role") not in ROLES:
            t6.append(f"{r['id']}: role '{r.get('role')}'")
        if r["id"] not in found_ids and not r.get("why", "").startswith("added by reader"):
            t6.append(f"{r['id']}: not from touched.json, and why does not say 'added by reader'")
        cl = r.get("claims", "")
        refs = [x for x in as_ids(cl) if CLAIM_ID.match(x)]
        if not refs and not re.match(r"^n/a: \S", cl.strip()):
            t6.append(f"{r['id']}: claims is neither claim ids nor 'n/a: <reason>'")
        if r.get("role") == "changes" and not refs:
            t6.append(f"{r['id']}: role changes needs at least one claim")
        t6 += [f"{r['id']}: claim {x} does not exist" for x in refs if x not in cids]
    add("T6", True, "every row find_touched.py listed is in the touched table, with a role and its claims", t6)

    code = rows(today, "code")
    t7 = []
    code_by_file = {r["file"]: r for r in code}
    if touched:
        t7 += [f"{c['file']}: from touched.json, not in the code table" for c in touched["code"]
               if c["file"] not in code_by_file]
    for r in code:
        if r.get("read") not in ("yes", "no"):
            t7.append(f"{r['file']}: read '{r.get('read')}'")
        if r.get("read") == "no" and not r.get("what it does here", "").startswith("skipped:"):
            t7.append(f"{r['file']}: read no needs 'skipped: <reason>'")
        p = r["file"].split(":", 1)
        if len(p) == 2 and p[0] in alias_map:
            full = os.path.join(alias_map[p[0]], p[1])
            m = VERSIONED.match(os.path.basename(full))
            if m and os.path.isdir(os.path.dirname(full)):
                top = highest_version(os.path.dirname(full), m.group(1), m.group(3))
                if str(top) != r.get("highest on disk", "").strip():
                    t7.append(f"{r['file']}: highest on disk is {top}, table says {r.get('highest on disk')}")
                if r.get("version read", "").strip() != str(top) and r.get("read") == "yes":
                    t7.append(f"{r['file']}: read version {r.get('version read')}, not the highest {top}")
    for i, s in sourced:
        p = source_parts(s)
        if p and (code_by_file.get(f"{p[0]}:{p[1]}") or {}).get("read") != "yes":
            t7.append(f"{i}: cites {p[0]}:{p[1]}, which the code table does not mark read yes")
    add("T7", True, "every code file is in the code table, read at the highest version, and every cited file is marked read", t7)

    t8 = []
    searched = {r["kind"]: r for r in rows(today, "searched")}
    for k in HIDDEN_KINDS:
        if k not in searched:
            t8.append(f"kind {k} not searched")
        elif blank(searched[k].get("how i searched")):
            t8.append(f"kind {k}: no 'how I searched'")
    hids = [h["id"] for h in hidden]
    t8 += [f"{i}: used twice" for i in set(hids) if hids.count(i) > 1]
    for h in hidden:
        if not HIDDEN_ID.match(h["id"]):
            t8.append(f"{h['id']}: not h.<nn>")
        if h.get("kind") not in HIDDEN_KINDS:
            t8.append(f"{h['id']}: kind '{h.get('kind')}'")
        if h.get("book id") != "none" and h.get("book id") not in known:
            t8.append(f"{h['id']}: book id '{h.get('book id')}' is in no book")
        if blank(h.get("what breaks")):
            t8.append(f"{h['id']}: no 'what breaks'")
    for k, r in searched.items():
        n = sum(1 for h in hidden if h.get("kind") == k)
        if r.get("found", "").strip() != str(n):
            t8.append(f"kind {k}: found says {r.get('found')}, the table has {n}")
    sec5 = section_text(today, "5. Hidden links")
    if touched:
        t8 += [f"json path {j['holder']} {j['path']} not named in section 5" for j in touched.get("json_paths", [])
               if j["path"] not in sec5]
    add("T8", True, "every hidden-link kind is searched, the counts match the rows, and every json path is named", t8)

    dis = rows(today, "disagree")
    t9 = []
    dids = [r["id"] for r in dis]
    t9 += [f"{i}: used twice" for i in set(dids) if dids.count(i) > 1]
    agree = {c["id"]: c.get("agree") for c in claims}
    in_dis = set()
    for r in dis:
        if not DIS_ID.match(r["id"]):
            t9.append(f"{r['id']}: not d.<nn>")
        if r.get("kind") not in DISAGREE_KINDS:
            t9.append(f"{r['id']}: kind '{r.get('kind')}'")
        bid = r.get("book id", "")
        if r.get("kind") == "alias-moved":
            pass                                   # the alias table of the README has no row ids
        elif bid == "none" and r.get("kind") != "missing-in-book":
            t9.append(f"{r['id']}: book id none is only for missing-in-book")
        elif bid != "none" and bid not in known:
            t9.append(f"{r['id']}: book id '{bid}' is in no book")
        refs = [x for x in as_ids(r.get("claim")) if CLAIM_ID.match(x)]
        if not refs:
            t9.append(f"{r['id']}: names no claim")
        for x in refs:
            in_dis.add(x)
            if x not in agree:
                t9.append(f"{r['id']}: claim {x} does not exist")
            elif agree[x] == "yes":
                t9.append(f"{r['id']}: claim {x} says agree yes")
    t9 += [f"{i}: agree {a}, but no disagreement row names it" for i, a in agree.items() if a != "yes" and i not in in_dis]
    add("T9", True, "every claim that does not agree has a disagreement row, and every row names real claims", t9)

    sec7 = section_text(today, "7. Already true?")
    t10 = []
    m = re.search(r"^Answer: (\w+)", sec7, re.M)
    if not m or m.group(1) not in ANSWERS:
        t10.append("no line 'Answer: yes|no|part'")
    if not any(CLAIM_ID.match(x) for x in LOCAL_REF.findall(sec7)):
        t10.append("names no claim")
    add("T10", True, "section 7 answers yes, no or part, and names its claims", t10)

    t11 = []
    for r in rows(today, "open"):
        if not OPEN_ID.match(r["id"]):
            t11.append(f"{r['id']}: not o.<nn>")
        if r.get("one-way door") not in ("yes", "no"):
            t11.append(f"{r['id']}: one-way door '{r.get('one-way door')}'")
    add("T11", True, "every open point has an o.<nn> id and says yes or no to one-way door", t11)

    # a point is written as a one-way door before checking the specification already has a
    # settled answer for the row it touches -- an agreed decision, or an answered question,
    # naming that exact row. Writing it anyway costs a decider round to undo (#863). This does
    # NOT flag a row merely at status decided/today -- that is the normal state of almost every
    # built row and says nothing about whether THIS candidate point is already answered; only a
    # question or decision that explicitly names the row is good enough evidence to block on.
    # The card says the same (today-reader.md "Must ask", #236): no open point over a settled row,
    # even one the code or the ask contradicts. The code disagreeing is a section 6 disagreement;
    # an ask that wants the settled answer changed is a book change through write-prd.
    # A decision of this slice is left out: S3 made it after S1, to answer this slice's own point (#233).
    t13 = []
    claim_book_id = {c["id"]: c.get("book id", "") for c in claims}
    own = [x for blk, _ in md.fenced(chg, "change") for x in md.as_list(blk.get("decisions"))]
    settled = settled_ids(B, slice_id, own)
    # Only a one-way door costs that round: a point that is not a door goes to an agent, which reads the settled
    # row itself, so its claims may name the rows it sits on (#218).
    for r in rows(today, "open"):
        if r.get("one-way door") != "yes":
            continue
        for cid in as_ids(r.get("claims")):
            if not CLAIM_ID.match(cid):
                continue
            bid = claim_book_id.get(cid)
            if bid and bid in settled:
                t13.append(f"{r['id']}: touches {bid}, already settled by {settled[bid]} -- not an open point: "
                           "name that page in the claim; if the code disagrees, write a section 6 "
                           "disagreement; if the ask wants the answer changed, send it to write-prd")
    add("T13", True, "an open point is never written as a door over a row an answered question "
        "or an agreed decision already names", t13)

    defined = set(cids) | set(hids) | set(dids) | {r["id"] for r in rows(today, "open")}
    add("T12", True, "every t., h., d. and o. id used in today.md or chg.md is defined in today.md",
        sorted({x for x in LOCAL_REF.findall(today + "\n" + chg) if x not in defined}))

    # ---- chg.md ---------------------------------------------------------------------------
    cfm = md.front_matter(chg)
    c1 = [f"front matter has no {k}" for k in ("id", "kind", "status", "title", "slice") if not cfm.get(k)]
    if shape(cfm.get("id", "")) != "change":
        c1.append(f"id '{cfm.get('id')}' is not chg.<date>.<slug>")
    if cfm.get("kind") != "change" or cfm.get("status") != "open":
        c1.append("kind must be change and status open")
    if cfm.get("slice") and cfm["slice"] != slice_id:
        c1.append(f"slice {cfm['slice']} is not {slice_id}")
    got = [h for h, _ in sections(chg)]
    if got != CHG_HEADINGS:
        c1.append(f"headings {got}")
    crows = tables_by_header(chg).get(CHG_HEADER)
    if crows is None:
        c1.append(f"no rows table with header '{CHG_HEADER}'")
        crows = []
    if not crows:
        c1.append("no rows")
    c1 += [f"line {n}: wrong number of cells" for n in bad_rows(chg)]
    blocks = list(md.fenced(chg, "change"))
    if len(blocks) != 1 or blocks[0][0].get("id") != cfm.get("id"):
        c1.append("needs one change block whose id is the page id")
    else:
        blk = blocks[0][0]
        c1 += [f"change block has no {k}" for k in CHG_KEYS if k not in blk]
        c1 += [f"decisions: '{x}' is not dec.<date>.<slug>" for x in md.as_list(blk.get("decisions"))
               if shape(x) != "decision"]
        for t in CHANGE_TYPES:
            want = sorted(r["id"] for r in crows if r.get("added, changed or removed") == t)
            if sorted(md.as_list(blk.get(t))) != want:
                c1.append(f"change block '{t}' does not match the rows table")
    add("C1", True, "chg.md has the book's change-note shape, and its block matches its rows", c1)

    c2 = []
    added_things = {r["id"] for r in crows if r.get("added, changed or removed") == "added" and shape(r["id"]) == "thing"}
    for r in crows:
        t, i = r.get("added, changed or removed"), r["id"]
        if t not in CHANGE_TYPES:
            c2.append(f"{i}: '{t}' is not added, changed or removed")
        elif t in ("changed", "removed") and i not in B["defs"] and i not in B["things"]:
            c2.append(f"{i}: {t}, but the book has no such id")
        elif t == "added":
            if not shape(i):
                c2.append(f"{i}: not a book id shape")
            elif i in B["defs"] or i in B["things"]:
                c2.append(f"{i}: added, but the book already has it")
            elif shape(i) not in ("decision", "question", "proof", "slice", "change") and not i.startswith("conv.") \
                    and thing_of(i) not in B["things"] and thing_of(i) not in added_things:
                c2.append(f"{i}: added, but its thing {thing_of(i)} is in no book and not added here")
    add("C2", True, "changed and removed ids exist in the book; added ids are new, well shaped, on a thing that exists", c2)

    c3 = []
    for r in crows:
        what = r.get("what", "")
        m = re.search(r"why:\s*(.+)$", what)
        reasons = m.group(1) if m else ""
        local = [x for x in LOCAL_REF.findall(reasons) if x in defined]
        gaps_named = [g for g in gap_ids if g in reasons]
        if not m or not (local or gaps_named or re.search(r"\brequest\b", reasons)):
            c3.append(f"{r['id']}: 'what' has no 'why:' naming a t., h. or d. id, a gap id, or request")
    add("C3", True, "every chg.md row says why, with a claim, hidden link, disagreement, gap id or the request", c3)

    c4 = []
    for r in crows:
        t, i, page = r.get("added, changed or removed"), r["id"], r.get("page", "").strip()
        if t in ("changed", "removed"):
            pages = defined_in(B, i) or ([B["things"][i]["rel"]] if i in B["things"] else [])
            if pages and page not in pages:
                c4.append(f"{i}: page {page}, but the book defines it in {pages[0]}")
        elif t == "added" and not os.path.isdir(os.path.join(book, page.split("/")[0])) \
                and not page.startswith(("decisions/", "conventions/", "proofs.md", "slices.md")):
            c4.append(f"{i}: page {page} is in no part of the book")
    add("C4", True, "every row names the page that holds the id (or, for an added id, a part that exists)", c4)

    # A rule that holds on every screen is not one action on one thing. Its home is a conventions
    # page (conv.<area>.r.<slug> in conventions/<area>.md). Before that home existed, such a rule
    # was recorded as a decision and no row carried it (#924).
    c9 = []
    for r in crows:
        i, page = r["id"], r.get("page", "").strip()
        if EVERY_SCREEN.search(r.get("what", "")) and not i.startswith("conv."):
            c9.append(f"{i}: says it holds on every screen; its home is a conventions page "
                      "(conv.<area>.r.<slug> in conventions/<area>.md), not {page}")
        if i.startswith("conv.") and not re.fullmatch(r"conventions/[\w-]+\.md", page):
            c9.append(f"{i}: a conv. row lives in conventions/<area>.md, not {page}")
    add("C9", True, "a row that holds on every screen is a conv.<area>.r.<slug> rule on a conventions page", c9)

    pages = {p.get("id"): p for p, _ in md.fenced(chg, "page")}
    c7 = []
    for r in crows:
        if r.get("added, changed or removed") == "added" and shape(r["id"]) == "action":
            p = pages.get(r["id"])
            if not p:
                c7.append(f"{r['id']}: added action with no page block")
            else:
                c7 += [f"{r['id']}: page block has no {k}" for k in PAGE_KEYS if k not in p]
    add("C7", True, "every added action has a page block (id, thing, verb, touches, writes_fields, writes_history, "
                    "edits_kinds) for decide-cases", c7)

    c8 = []
    full = section_text(chg, "3. New and changed rows in full")
    full_tables = [(" | ".join(tb["header"]), {r.get("id", "") for r in tb["rows"]}) for tb in md.tables(full)]
    for r in crows:
        t, i = r.get("added, changed or removed"), r["id"]
        if t == "removed":
            continue
        kind = shape(i)
        if kind == "rule":
            m = re.search(rf"^#### {re.escape(i)} · \S.*\n(.+)", full, re.M)
            if not m or not m.group(1).strip() or m.group(1).startswith(("#", "|", "```")):
                c8.append(f"{i}: needs '#### {i} · <title>' with its sentence on the next line")
        elif kind in TABLE_ROW:
            want = book_header(B, book, i) if t == "changed" else NEW_ROW_HEADER.get(kind)
            if want and not any(h == want and i in ids for h, ids in full_tables):
                c8.append(f"{i}: needs its full row under the book's header '{want}'")
    # the "### <page>, <section>" lines: the section must be a real heading of that page, and every
    # row must sit under the line of the page its row names (hand-to-nebula reads these lines)
    chunk_of = {}
    for m in re.finditer(r"^### (\S+?), (.+?)\s*$\n(.*?)(?=^### |\Z)", full, re.M | re.S):
        page, sec, body = m.group(1), m.group(2), m.group(3)
        if page in B["files"]:
            heads = [h for h, _ in sections(B["files"][page])]
        else:
            kind = "thing" if os.path.basename(page) == "00-about.md" else "action"
            heads = PAGE_HEADINGS.get(kind, [])
        if sec not in heads:
            c8.append(f"'### {page}, {sec}': {page} has no section '{sec}' (its sections: {', '.join(heads)})")
        for i in re.findall(r"^#### (\S+) ·", body, re.M) + [r.get("id", "") for tb in md.tables(body) for r in tb["rows"]]:
            chunk_of.setdefault(i, (page, sec))
    for r in crows:
        t, i = r.get("added, changed or removed"), r["id"]
        if t != "removed" and i in chunk_of and chunk_of[i][0] != r.get("page", "").strip():
            c8.append(f"{i}: written under '### {chunk_of[i][0]}', but its row names page {r.get('page')}")
    add("C8", True, "every added or changed rule is '#### <id> · <title>' plus its sentence; every table row "
                    "is written in full under the book's own table header; every '### <page>, <section>' line "
                    "names a real section of that page", c8)

    chg_ids = {r["id"] for r in crows}
    add("C5", True, "every touched row with role changes is a row in chg.md",
        [r["id"] for r in trows if r.get("role") == "changes" and r["id"] not in chg_ids])
    add("C10", True, "a feature slice: every row its book change (book_change) adds, changes or removes, that the "
        "slice touches, is a row in chg.md, unless its touched row's why says 'built by <another slice id>'",
        feature_rows_left_out(book, fm, {r["id"] for r in trows} | {r["id"] for r in (touched or {}).get("rows", [])},
                              chg_ids, {r["id"]: r.get("why", "") for r in trows}))
    whys = " ".join(r.get("what", "") for r in crows)
    add("C6", True, "every disagreement the book must fix is named by a chg.md row",
        [r["id"] for r in dis if r.get("kind") in FIX_KINDS and not re.search(rf"\b{re.escape(r['id'])}\b", whys)])

    # ---- today-check.md (the fresh checker's file) -------------------------------------------
    need_check = checker_reasons(d, claims)
    if final and not need_check and not os.path.isfile(kpath):
        add("K1", True, "today-check.md: not needed, every claim agrees with the book and the slice is light", [])
    elif final:
        k = []
        if not os.path.isfile(kpath):
            k.append("no today-check.md")
            add("K1", True, "today-check.md exists, by a checker who is not the reader", k)
        else:
            kt = read(kpath)
            kfm = md.front_matter(kt)
            if not kfm.get("checker"):
                k.append("front matter has no checker")
            elif kfm["checker"] == fm.get("reader"):
                k.append("the checker is the reader")
            if kfm.get("slice") != slice_id:
                k.append(f"slice {kfm.get('slice')} is not {slice_id}")
            add("K1", True, "today-check.md exists, by a checker who is not the reader", k)
            krows = {r["claim"]: r for r in tables_by_header(kt).get(CHECK_HEADER, [])}
            want = sample(slice_id, claims)
            k2 = [f"{i}: sampled, no row" for i in want if i not in krows]
            k2 += [f"{i}: opened '{r.get('opened')}'" for i, r in krows.items() if r.get("opened") != "yes"]
            k2 += [f"{i}: not a claim" for i in krows if i not in cids]
            add("K2", True, "every sampled claim (every disagreement, plus 1 in 5 of the rest) was re-opened", k2)
            # only claims in today's sample: a claim the reader fixed after the check can leave the sample
            # (t.12 went from no to yes); its old 'holds: no' row is listed in R5, not blocked (e2e2)
            add("K3", True, "no re-opened claim of the sample is left with found no or holds no",
                [f"{i}: found {r.get('found')}, holds {r.get('holds')}" for i, r in krows.items()
                 if i in want and (r.get("found") != "yes" or r.get("holds") != "yes")])
            add("R5", False, "old check rows with found or holds no, of claims that left the sample "
                             "(the checker re-opens them in the next round)",
                [f"{i}: found {r.get('found')}, holds {r.get('holds')}" for i, r in krows.items()
                 if i not in want and i in cids and (r.get("found") != "yes" or r.get("holds") != "yes")])

    # ---- report only ---------------------------------------------------------------------------
    # with --as-built, 'agree' compares with the as-built book; an id only the target book has cannot be compared
    target_only = []
    if A is not None:
        a_ids = known_ids(A)
        target_only = [f"{c['id']}: {c.get('book id')}" for c in claims
                       if c.get("book id", "none") not in ("none", "") and c.get("book id") not in a_ids]
    add("R4", False, "claims whose book id is only in the target book; agree must compare with the as-built book",
        target_only)
    add("R1", False, "quotes longer than 12 words (the book asks for 3 to 8)",
        [f"{i}" for i, s in sourced if source_parts(s) and len(source_parts(s)[2].split()) > 12])
    add("R2", False, "touched rows with role changes that are not in the as-built book (new since it was made)",
        [r["id"] for r in trows if A and r.get("role") == "changes" and r["id"] not in known_ids(A)])
    add("R3", False, "counts, not faults",
        [f"claims {len(claims)}", f"hidden {len(hidden)}", f"disagree {len(dis)}", f"chg rows {len(crows)}"])
    add("R6", False, "the inventory's own made_at, and any code root with commits newer than it "
                     "(find_touched.py lists only code the inventory knows, so a file merged after it "
                     "is never reached, whatever the inventory file's modification time says)",
        inventory_age(inv, alias_map))
    return out


def inventory_age(inv, alias_map, today=None):
    """R6's items: the inventory's made_at and the day it was made, then one line per code root that has moved since.

    A run of this skill read an inventory whose file was touched today but whose made_at was the
    day before, and a screen merged six hours after made_at was unreachable: find_touched.py could
    not list the page that draws the seed action's own screen. Neither the file's modification time
    nor "made today" catches that; only the root's own newest commit does.
    made_at is UTC, so its day is read in the local time zone, the same as the run day (today, yyyy-mm-dd):
    an inventory made at 01:00 in UTC+5:30 is 19:30 UTC the day before, and it is from the run day (#218).
    """
    made = (inv or {}).get("made_at", "")
    made_at = to_epoch(made)
    if made_at is None:
        return [f"made_at {made or 'absent: the inventory does not say when it was made'}"]
    today = today or datetime.now().date().isoformat()
    day = time.strftime("%Y-%m-%d", time.localtime(made_at))
    out = [f"made_at {made}: made on {day}, the run day" if day == today else
           f"made_at {made}: made on {day}, not the run day ({today}); re-run the code reader"]
    for alias, root in sorted(alias_map.items()):
        if not os.path.isdir(root):
            continue
        # `git log --since` is not used: it answers every commit when it cannot read the date,
        # so a future made_at looked stale. Compare the newest commit's own epoch instead.
        r = subprocess.run(["git", "-C", root, "log", "-1", "--format=%ct%x09%cI", "--", "."],
                           capture_output=True, text=True)
        parts = r.stdout.strip().split("\t")
        if r.returncode != 0 or len(parts) != 2 or not parts[0].isdigit():
            continue
        if int(parts[0]) > made_at:
            out.append(f"{alias}: a commit at {parts[1]} is newer than made_at — re-run the code reader")
    return out


def to_epoch(stamp):
    """An ISO 8601 stamp as epoch seconds, or None when it cannot be read."""
    if not stamp:
        return None
    try:
        return int(datetime.fromisoformat(stamp.replace("Z", "+00:00")).timestamp())
    except ValueError:
        return None


def checker_reasons(slice_dir, claims):
    """Why S1 needs the fresh checker, or [] when it needs none. Work follows risk (2 December 2026): a claim that
    disagrees with the book, or a slice with risk (decide-cases risk_of; before cases.md exists, a door word, screen or part-way row in chg.md). In 110
    legal-brain slices the checker reopened 475 claims that agreed with the book and found 0 wrong."""
    why = [f"{c['id']} says agree {c.get('agree')}" for c in claims if c.get("agree") != "yes"]
    import importlib.util
    spec = importlib.util.spec_from_file_location(
        "decide_cases_common_for_s1", os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(
            os.path.realpath(__file__)))), "decide-cases", "scripts", "common.py"))
    dc = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(dc)
    return why + dc.risk_of(slice_dir)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slice_dir")
    ap.add_argument("--book")
    ap.add_argument("--as-built")
    ap.add_argument("--inventory")
    ap.add_argument("--work", help="the work folder; default: two levels above the slice folder")
    ap.add_argument("--final", action="store_true", help="also check today-check.md")
    ap.add_argument("--sample", action="store_true", help="print the claims the checker must re-open")
    ap.add_argument("--full", action="store_true")
    args = ap.parse_args()
    if args.sample:
        today = read(os.path.join(args.slice_dir, "today.md"))
        ids = sample(md.front_matter(today).get("slice", ""), claims_of(today))
        print(f"re-open these {len(ids)} claims: {', '.join(ids)}")
        return
    if not args.book or not args.inventory:
        sys.exit("--book and --inventory are needed")
    if not os.path.isfile(args.inventory):
        sys.exit(f"No inventory at {args.inventory}. If the app has no code yet, there is nothing to compare: "
                 "every book row of this slice is a gap. Otherwise run the code reader first.")
    failed = False
    work = args.work or os.path.dirname(os.path.dirname(os.path.abspath(args.slice_dir)))
    results = run(args.slice_dir, args.book, args.as_built, args.inventory, args.final)
    # lessons (W1 to W4) are improve-loop's nightly work and never hold a slice (2 December 2026: 123 old lesson
    # rows held a one-word fix at its end). Only W0 blocks: a lessons file that cannot be read at all
    results += bugs.run(args.slice_dir, args.book, work, "start") + [
        (cid, blocking and cid == "W0", name, items) for cid, blocking, name, items in skills_todo.check(work, args.book)]
    for cid, blocking, name, items in results:
        label = "block" if blocking else "report"
        print(f"{cid} {label} {len(items)} {items[:5]}  # {name}")
        if args.full:
            for i in items:
                print(f"    {i}")
        failed |= blocking and bool(items)
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
