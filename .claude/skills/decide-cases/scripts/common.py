"""Shared by every decide-cases script.

It reuses write-prd's book reader (parse.py, ids.py, md.py). It never reads a book page itself.
It holds:
- how to read a change note (chg.md) and a cases file (cases.md),
- which actions a change touches,
- which grid rows each touched action needs (the required rows),
- what the book says today for each of those rows.
"""
import os
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "scripts"))
import settings  # noqa: E402  (the plugin's product-book.json reader)

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. decide-cases needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from ids import action_of, shape, thing_of  # noqa: E402,F401  (write-prd)
from parse import ANSWERS, END_COLS, SRC, VERBS, ids_in, is_na, parse, sections  # noqa: E402,F401  (write-prd)

# the one header every row table in cases.md uses
ROW_HEADER = ["id", "row kind", "other end", "book says", "answer", "reason", "question", "door", "source"]
TOUCHED_HEADER = ["action", "thing", "verb", "why it is touched", "in book"]
CASES_HEADINGS = ["1. What changes", "2. Actions the change touches", "3. Ripple rows", "4. Part-way rows",
                  "5. Step kind rows", "6. History rows", "7. Other rows", "8. Questions"]
# which section holds which row kinds
SECTION_OF = {"ripple": "3. Ripple rows", "end-of-life": "3. Ripple rows", "copy": "3. Ripple rows",
              "field-link": "3. Ripple rows", "part-way": "4. Part-way rows", "step-kind": "5. Step kind rows",
              "fires-again": "6. History rows", "history": "6. History rows", "other": "7. Other rows",
              "json-id": "3. Ripple rows"}
ROW_KINDS = list(SECTION_OF)
DOORS = ["one-way", "two-way"]
TODO = "todo"

FINDER_HEADER = ["id", "hard part", "why it is hard for this change", "evidence"]
FINDERS_TABLE = ["finder", "source read", "file", "rows"]
HARD_HEADER = ["id", "hard part", "why it is hard for this change", "found by", "evidence", "becomes", "status"]
PROMPT_HEADER = ["prompt", "hard parts it led to, or why it does not apply"]
HARD_HEADINGS = ["1. Finders", "2. Hard parts", "3. Prompt list"]
REQUIRED_FINDERS = ["book", "code", "reference", "findings", "scale"]


# S1 writes the callers and siblings of the change here (ticket/scripts/reach.py --out); S2 answers each one
REACH_FILE = "reach.json"
SCREEN_SHAPES = ("screen", "control", "screen-case")


def risk_of(slice_dir, rows=None):
    """Why this slice needs the full case work: five finders, the judge, the decider's second pass and the fresh
    review. [] means a light slice: one code finder writes the hard parts itself, and no review round runs.
    Rounds follow risk (Saumya, 2 December 2026). Risk is:
    - a door word in the change note, or a screen id it names (in backticks too);
    - a confirmed gap row of the slice whose severity is a door (door_gap_rows);
    - a door the book's own shape shows, so no word list can miss it: a part-way row the note names, a touched
      action that deletes, archives or merges (END_COLS), a step kind row (its kind has an outside effect), or a
      history row that copies a personal field. These come from cases.md's touched actions and row kinds, which
      list_rows.py writes from the book, so they hold before any agent answers a row;
    - once rows are answered (`rows`), a one-way row or a row that names a screen."""
    why = []
    p = os.path.join(slice_dir, "chg.md")
    text = open(p, encoding="utf-8").read() if os.path.isfile(p) else ""
    why += [f"chg.md hits the door test '{test}' ({words})" for test, words in door_hits(text)]
    named = sorted(set(ids_in(text)) | set(ids_in(text.replace("`", " "))))
    why += [f"chg.md names the screen id {i}" for i in named if shape(i) in SCREEN_SHAPES]
    why += [f"chg.md names the part-way row {i} (people part way)" for i in named if shape(i) == "partway"]
    why += [f"gap row {g['id']} has the severity {g['severity']}" for g in door_gap_rows(slice_dir, text)]
    cp = os.path.join(slice_dir, "cases.md")
    cases = read_cases(cp) if os.path.isfile(cp) else {"touched": [], "rows": {}}
    for r in cases["touched"]:
        if r.get("verb", "").strip() in END_COLS:
            why.append(f"{r['action'].strip()} has the verb {r['verb'].strip()}: it ends a {r.get('thing', '').strip()} (deletes data)")
    for rid, r in (rows if rows is not None else cases["rows"]).items():
        kind = r.get("row kind", "").strip()
        if kind == "step-kind":
            why.append(f"{rid} is a step kind row: its kind has an outside effect (sends to real people)")
        elif kind == "history" and personal_copied(r.get("book says", "")):
            why.append(f"{rid} copies a personal field (law or privacy)")
    for rid, r in (rows or {}).items():
        if r["door"].strip() == "one-way":
            why.append(f"{rid} is one-way")
        elif any(shape(i) in SCREEN_SHAPES for i in ids_in(rid + " " + r["other end"])):
            why.append(f"{rid} names a screen")
    return why


def door_gap_rows(slice_dir, chg_text=""):
    """The slice's confirmed gap rows (<book>/data/gaps.json, the book of product-book.json) whose severity is a
    door: every severity but 'normal' (write-prd's data.SEVERITIES: one-way-door, law, privacy, part-way). The
    scan and the person who confirmed the gap already judged it, so a word the change note leaves out cannot
    hide it. [] when there is no product-book.json, no book or no gaps file. A gaps file that does not read
    stops with data.py's error, never a quiet 'light'."""
    import data  # noqa: E402  (write-prd)
    import levels  # noqa: E402  (write-prd)
    try:
        book = settings.load().folder("book")
    except settings.MissingSetting:
        return []
    if not book or not os.path.isfile(data.path(str(book), "gaps")):
        return []
    sid = md.front_matter(chg_text).get("slice") or "slice." + os.path.basename(
        os.path.abspath(slice_dir)).replace("slice.", "", 1)
    held = levels.slice_rows(data.load(str(book), "gaps"), sid, ("confirmed",))
    return [g for g in held if g.get("severity", "normal") in data.SEVERITIES and g.get("severity", "normal") != "normal"]


def required_finders(slice_dir):
    """The finder files H01 asks for: all five for a slice with risk, the code finder alone for a light one."""
    return REQUIRED_FINDERS if risk_of(slice_dir) else ["code"]


def finder_agents(required_rows, slice_dir=None):
    """How many finder agents step 2 starts. A light slice gets one code finder. A slice with fewer required rows
    than there are sources gets one finder, which reads every source in turn and writes one file per source;
    else one finder per source (#279)."""
    if slice_dir is not None and not risk_of(slice_dir):
        return 1
    return 1 if required_rows < len(REQUIRED_FINDERS) else len(REQUIRED_FINDERS)
HARD_STATUSES = ["kept", "merged", "dropped"]
HP_ID = re.compile(r"^hp\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
FINDER_ROW_ID = re.compile(r"^([a-z]+)\.(\d+)$")


# door words have one home: make-decisions (LINE.md rule 5). Appended, never first: that folder has a common.py too.
_MD_SCRIPTS = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__)))),
                           "make-decisions", "scripts")


def door_hits(text):
    """[(door test, words)] from make-decisions' DOOR_WORDS: stored data, lost history, privacy, permissions."""
    import importlib.util
    spec = importlib.util.spec_from_file_location("md_common", os.path.join(_MD_SCRIPTS, "common.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.door_hits(text)


def load_inventory(path):
    import json
    try:
        with open(path) as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return {}


def json_rows(inv, a, thing):
    """[(row id, 'json-id', holder, book says)]: a holder keeps ids of this thing inside JSON (a filter's rule tree,
    a header id in a transition rule). The book has no link row for them, so the grid missed them (e2e2.27, P10)."""
    out = []
    for p in (inv or {}).get("json_id_paths", []) or []:
        if p.get("points_to") != thing or not p.get("holder"):
            continue
        slug = re.sub(r"[^a-z0-9]+", "-", f"{p['holder']}-{p.get('field', '')}".lower()).strip("-")
        rid = f"{a}.k.json-{slug}"
        says = f"{p['holder']} keeps {thing} ids inside JSON at {p.get('path', p.get('field', ''))}; the book has no link row"
        if rid not in [r[0] for r in out]:
            out.append((rid, "json-id", p["holder"], says))
    return out


def work_dir(book):
    """The work folder: folders.work from product-book.json when `book` is the settings' book folder,
    else <book>-work beside the book."""
    here = os.path.abspath(book).rstrip(os.sep)
    s = settings.load()
    if s.folder("book") and str(s.folder("book")) == here and s.folder("work"):
        return str(s.folder("work"))
    return here + "-work"


def read(path):
    with open(path) as fh:
        return fh.read()


def word(cell):
    """The answer word of a book cell: 'block stream.delete.r.x' -> 'block'; 'n/a: ...' -> 'n/a'."""
    v = (cell or "").strip()
    if not v:
        return "none"
    if is_na(v):
        return "n/a"
    return v.split()[0]


# ---------------------------------------------------------------- change note

def read_change(path):
    """chg.md: the ```change block (added, changed, removed) and any ```page blocks for new actions."""
    t = read(path)
    blocks = list(md.fenced(t, "change"))
    if len(blocks) != 1:
        raise ValueError(f"{path}: needs exactly one ```change block, found {len(blocks)}")
    d = blocks[0][0]
    out = {"id": d.get("id", ""), "why": d.get("why", ""),
           "added": md.as_list(d.get("added")), "changed": md.as_list(d.get("changed")),
           "removed": md.as_list(d.get("removed")), "pages": {}, "full": {}}
    for tb in md.tables(t):                     # rows written in full in section 3
        for r in tb["rows"]:
            if r.get("id"):
                out["full"][r["id"].strip()] = {k: v for k, v in r.items() if not k.startswith("_")}
    for p, _ in md.fenced(t, "page"):
        if p.get("id"):
            out["pages"][p["id"]] = {k: (md.as_list(v) if k in ("touches", "writes_fields", "writes_history",
                                                                  "edits_kinds") else v)
                                     for k, v in p.items() if not k.startswith("_")}
    return out


def change_ids(chg):
    return chg["added"] + chg["changed"] + chg["removed"]


# ---------------------------------------------------------------- touched actions

def touched_from_change(B, chg):
    """{action id: why}. Every action the change note reaches, read only from the book and the note."""
    actions, links, kinds, reach = B["actions"], B["links"], B["kinds"], B["reach"]
    out = {}

    def add(a, why):
        out.setdefault(a, why)

    for i in change_ids(chg):
        s = shape(i)
        if s == "action":
            add(i, f"chg names {i}")
        elif s in ("rule", "example", "case", "screen-text", "ripple", "partway") and action_of(i):
            add(action_of(i), f"chg names {i}")
        if s == "rule" and not action_of(i):     # a thing rule: every action page that points at it
            for a, x in actions.items():
                if x["rel"] in B["refs"].get(i, set()):
                    add(a, f"its page points at {i}")
        if s == "field":
            for a, x in actions.items():
                if i in x["writes_fields"]:
                    add(a, f"writes {i}")
        if s == "link":
            r = links.get(i) or {}
            cols = changed_cols(r, chg.get("full", {}).get(i)) if i in chg["changed"] else None
            # a change to only the end-of-life or copy columns touches only the actions of those columns,
            # not every action that saves the link (e2e: one cell of task.l.step-webhook pulled in all of task.save)
            narrow = cols is not None and cols <= NARROW_COLS
            for a, x in actions.items():
                if i in x["touches"] and not narrow:
                    add(a, f"touches {i}")
                elif x["verb"] in END_COLS and r.get("to") == x["thing"] and (cols is None or END_COLS[x["verb"]] in cols):
                    add(a, f"ends the target of {i}" + (f" ({END_COLS[x['verb']]} changes)" if cols else ""))
                elif x["verb"] == "copy" and thing_of(i) == x["thing"] and (cols is None or "if holder copied" in cols):
                    add(a, f"copies the holder of {i}")
        if s == "state":
            for rid, r in reach.items():
                if i in ids_in(r["part-way states"]):
                    for a, x in actions.items():
                        if x["thing"] == thing_of(rid) and x["verb"] != "read":
                            add(a, f"its thing reaches {i}")
        if s == "kind":
            kr = kinds.get(i) or {}
            for a, x in actions.items():
                if kr.get("_list") and kr["_list"] in x["edits_kinds"]:
                    add(a, f"edits the list of {i}")
            for a in ids_in(kr.get("calls actions", "")):
                if shape(a) == "action":
                    add(a, f"{i} calls it")
        if s == "history":
            for rel, r in B["history"]:
                if r["id"] == i:
                    for a in ids_in(r["action"]):
                        if shape(a) == "action":
                            add(a, f"writes {i}")
    return out


NARROW_COLS = set(END_COLS.values()) | {"if holder copied", "source"}


def changed_cols(book_row, full_row):
    """The columns a changed link row changes: its row in full in chg.md against the book's row.
    None when it cannot be told (no row in full, or no book row): then every action counts."""
    if not book_row or not full_row:
        return None
    norm_ = lambda v: re.sub(r"\s+", " ", (v or "").strip())
    return {k for k, v in full_row.items() if k in book_row and norm_(v) != norm_(book_row.get(k))}


def action_facts(B, chg, a, verb_override=None):
    """thing, verb, touches, writes_fields, writes_history, edits_kinds for a book action or a new one."""
    x = B["actions"].get(a)
    if x:
        d = {k: x[k] for k in ("thing", "verb", "touches", "writes_fields", "writes_history", "edits_kinds")}
        d["in_book"] = True
    else:
        p = chg["pages"].get(a, {})
        d = {"thing": p.get("thing") or thing_of(a), "verb": p.get("verb") or TODO,
             "touches": p.get("touches", []), "writes_fields": p.get("writes_fields", []),
             "writes_history": p.get("writes_history", []), "edits_kinds": p.get("edits_kinds", []),
             "in_book": False}
    if verb_override and verb_override != TODO:
        d["verb"] = verb_override
    return d


# ---------------------------------------------------------------- required rows

def required_rows(B, a, f):
    """[(row id, row kind, other end, book says)] for one action. f = action_facts(...)."""
    links, kinds, reach, ripple, partway = B["links"], B["kinds"], B["reach"], B["ripple"], B["partway"]
    rows, seen = [], set()

    def add(rid, kind, end, says):
        if rid not in seen:
            seen.add(rid)
            rows.append((rid, kind, end, says))

    def ripple_says(l, col=None):
        rr = ripple.get(f"{a}~{l}")
        if rr:
            return word(rr["answer"])
        if col and l in links:
            return word(links[l].get(col, ""))
        return "none"

    thing, verb = f["thing"], f["verb"]
    for l in f["touches"]:
        if shape(l) == "link":
            add(f"{a}~{l}", "ripple", l, ripple_says(l))
    col = END_COLS.get(verb)
    if col:
        for l, r in sorted(links.items()):
            if r.get("to") == thing:
                add(f"{a}~{l}", "end-of-life", l, ripple_says(l, col))
    if verb == "copy":
        for l in sorted(links):
            if thing_of(l) == thing:
                add(f"{a}~{l}", "copy", l, ripple_says(l, "if holder copied"))
    for fld in f["writes_fields"]:
        for l, r in sorted(links.items()):
            if r.get("depends on", "").strip() == fld:
                add(f"{a}~{l}", "field-link", l, ripple_says(l))
    if verb != "read":
        for rid, r in sorted(reach.items()):
            if thing_of(rid) == thing:
                for s in ids_in(r["part-way states"]):
                    if shape(s) == "state":
                        pr = partway.get(f"{a}~{s}")
                        add(f"{a}~{s}", "part-way", s, word(pr["answer"]) if pr else "none")
    for kl in f["edits_kinds"]:
        for k, r in sorted(kinds.items()):
            if r["_list"] == kl and r["outside effect"] == "yes" and r["status"] not in ("unsupported", "removed"):
                pr = partway.get(f"{a}~{k}")
                add(f"{a}~{k}", "step-kind", k, word(pr["answer"]) if pr else "none")
    for h in f["writes_history"]:
        listeners = [k for k, r in sorted(kinds.items()) if h in ids_in(r.get("listens to", ""))]
        if listeners:
            says = "row" if f"{a}.k.fires-again" in B["cases"] else "none"
            add(f"{a}.k.fires-again", "fires-again", h, says)
    for rel, r in B["history"]:
        if a in ids_in(r["action"]):
            add(f"{a}~{r['id']}", "history", r["id"], history_says(B, r))
    return rows


def history_says(B, r):
    """'copies <fields>; personal <fields or none>' for a history rule row."""
    copies = [i for i in ids_in(r["copies fields"]) if shape(i) == "field"]
    personal = [i for i in copies if B["fields"].get(i, {}).get("personal") == "yes"]
    return f"copies {', '.join(copies) or 'nothing'}; personal {', '.join(personal) or 'none'}"


def personal_copied(says):
    m = re.search(r"personal (.*)$", says or "")
    return bool(m) and m.group(1).strip() != "none"


# ---------------------------------------------------------------- cases.md

def read_cases(path):
    """{fm, headings, touched[list of dict], rows{id: dict}, dup_rows, bad_tables, questions{id: dict}, sections}"""
    t = read(path)
    fm = md.front_matter(t)
    secs = sections(t)
    out = {"fm": fm, "headings": [h for h, _ in secs], "touched": [], "rows": {}, "order": [], "dup_rows": [],
           "bad_tables": [], "questions": {}, "sections": dict(secs), "none_lines": {}}
    for h, body in secs:
        if re.search(r"^None: \S", body, re.M):
            out["none_lines"][h] = True
        for tb in md.tables(body):
            if h == "2. Actions the change touches":
                if tb["header"] != TOUCHED_HEADER:
                    out["bad_tables"].append(f"[{h}] header is not '{' | '.join(TOUCHED_HEADER)}'")
                    continue
                out["touched"] += tb["rows"]
            elif h in SECTION_OF.values():
                if tb["header"] != ROW_HEADER:
                    out["bad_tables"].append(f"[{h}] header is not '{' | '.join(ROW_HEADER)}'")
                    continue
                for r in tb["rows"]:
                    r["_section"] = h
                    if r["id"] in out["rows"]:
                        out["dup_rows"].append(r["id"])
                    else:
                        out["order"].append(r["id"])
                    out["rows"][r["id"]] = r
                for line, raw in tb["bad"]:
                    out["bad_tables"].append(f"[{h}] line {line}: wrong number of cells")
    for d, _ in md.fenced(t, "question"):
        out["questions"][d.get("id", "")] = d
    return out


def touched_table(cases):
    return {r["action"].strip(): r for r in cases["touched"]}


def all_touched(B, chg, cases=None):
    """{action: {why, facts}}: the actions the change reaches plus the ones agents added to the table."""
    table = touched_table(cases) if cases else {}
    out = {}
    for a, why in touched_from_change(B, chg).items():
        out[a] = {"why": why}
    for a, r in table.items():
        out.setdefault(a, {"why": r.get("why it is touched", "")})
    for a in out:
        out[a]["facts"] = action_facts(B, chg, a, table.get(a, {}).get("verb", "").strip() or None)
    return out


def write_row(r):
    return "| " + " | ".join((r.get(k) or "").replace("|", "\\|") for k in ROW_HEADER) + " |"


# ---------------------------------------------------------------- hard-parts.md

def read_finder(path):
    t = read(path)
    rows, bad = [], []
    for tb in md.tables(t):
        if tb["header"] != FINDER_HEADER:
            bad.append(f"{path}: table header is not '{' | '.join(FINDER_HEADER)}'")
            continue
        rows += tb["rows"]
    return {"fm": md.front_matter(t), "rows": rows, "bad": bad, "text": t}


def read_hard_parts(path):
    t = read(path)
    secs = sections(t)
    out = {"fm": md.front_matter(t), "headings": [h for h, _ in secs], "finders": [], "parts": [],
           "prompts": [], "bad": []}
    want = {"1. Finders": (FINDERS_TABLE, "finders"), "2. Hard parts": (HARD_HEADER, "parts"),
            "3. Prompt list": (PROMPT_HEADER, "prompts")}
    for h, body in secs:
        if h not in want:
            continue
        header, key = want[h]
        for tb in md.tables(body):
            if tb["header"] != header:
                out["bad"].append(f"[{h}] header is not '{' | '.join(header)}'")
                continue
            out[key] += tb["rows"]
            for line, raw in tb["bad"]:
                out["bad"].append(f"[{h}] line {line}: wrong number of cells")
    return out


def read_prompts():
    """The prompt list: one bullet per prompt in prompts.md, the only home of the list."""
    t = read(os.path.join(SKILL, "prompts.md"))
    return [m.group(1).strip() for m in re.finditer(r"^\d+\. \*\*(.+?)\*\*", t, re.M)]


def norm(s):
    return re.sub(r"[^a-z0-9 ]", "", (s or "").lower()).strip()
