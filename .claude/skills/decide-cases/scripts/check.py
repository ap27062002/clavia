"""Check the output of decide-cases for one slice: cases.md, hard-parts.md and finders/.

Run:  python3 check.py <book-dir> <slice-dir> [--findings <findings folder or file>] [--alias name=path ...] [--inventory <file>]
                        [--judge] [--full]

--judge: the hard-part judge's pass. Rows the judge added (row kind other) may still say todo: C05 and C06 report
them instead of blocking. The decider's second pass fills them; then run without --judge.

Prints one line per check:  <CHECK-ID> <block|report> <count> <first 5 failing items>
Exit code 1 when any blocking check counts more than 0.

Aliases for evidence quotes: the book's alias table, plus "findings" (the findings folder, or the folder of the findings file;
default <work>/findings) and any --alias you pass (for example docs=<reference-docs>). A findings quote is a path inside the
findings folder: findings:<file>.md, the way the finder card quotes it.
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (ANSWERS, CASES_HEADINGS, DOORS, FINDER_ROW_ID, HARD_HEADINGS, HARD_STATUSES, HP_ID,  # noqa: E402
                    REQUIRED_FINDERS, REACH_FILE, ROW_KINDS, SECTION_OF, SRC, TODO, VERBS, all_touched, ids_in, md,
                    norm, parse, personal_copied, read_cases, read_change, read_finder, read_hard_parts,
                    read_prompts, required_rows, sections, shape, work_dir, door_hits, json_rows, load_inventory,
                    risk_of, required_finders)
sys.path.append(os.path.join(os.path.dirname(os.path.realpath(__file__)), "..", "..", "check-today", "scripts"))
import bugs  # noqa: E402  (check-today: the bug and feature gate)

CHANGE_ANSWERS = {"part-way", "step-kind"}   # rows about people part way through
REVIEW_FILE = "review-cases.md"              # the fresh case reviewer's file (Step 5)
REVIEW_HEADER = ["id", "row id", "kind", "evidence", "blocking", "status"]
REVIEW_LAST_ROUND = 2   # at most 2 review rounds, and only on a slice with risk (common.risk_of)
NOBODY_PARTWAY = re.compile(r"^\W*(\S+) is two-way: no one is part way through\b[,:;]?\s*(.+)$", re.M)
# A reason that says someone is at the step now: the line above cannot hold for that row (#218)
SOMEONE_INSIDE = re.compile(r"\b(?:already|still)\b[^.;]{0,40}\b(?:waiting|waits|inside|part way|at this step|"
                            r"in this step)\b|\bwaiting (?:at|in|on) (?:this|the|that) step\b", re.I)


def nobody_inside(cases_text):
    """{row id: why} from the lines '<row id> is two-way: no one is part way through, <why>' in section 1 of
    cases.md, the one place the case decider writes them. A why under 4 words says nothing, so it does not count."""
    first = dict(sections(cases_text)).get(CASES_HEADINGS[0], "")
    return {m.group(1).strip("`"): m.group(2).strip() for m in NOBODY_PARTWAY.finditer(first)
            if len(m.group(2).split()) >= 4}


def qs_of(cell):
    """The question ids in a row's question cell. A row may wait on more than one: 'q.a; q.b' (e2e2.34).
    'none' or '' gives []."""
    v = (cell or "").replace("`", "").strip()
    if not v or v.lower() == "none" or v.lower().startswith("none:"):
        return []
    return [x.strip() for x in re.split(r"[,;]", v) if x.strip()]


def quote_found(src_match, aliases):
    """None when the quote is found, else a reason."""
    alias, path, quote = src_match["alias"], src_match["path"], src_match["quote"]
    root = aliases.get(alias)
    if not root:
        return f"alias '{alias}' is not known"
    p = os.path.join(root, path)
    if not os.path.isfile(p):
        return f"file {alias}:{path} not found"
    if quote not in open(p, errors="replace").read():
        return f"quote not found in {alias}:{path}"
    return None


def one_way_points(today_text):
    """The o.<nn> ids of today.md section 8 marked one-way door yes."""
    body = dict(sections(today_text)).get("8. Open points for decide-cases", "")
    out = []
    for tb in md.tables(body):
        for r in tb["rows"]:
            if r.get("one-way door", "").strip().lower().startswith("yes") and r.get("id", "").strip():
                out.append(r["id"].strip())
    return out


def run(book, slice_dir, findings=None, extra_aliases=(), inventory=None, judge=False):
    B = parse(book)
    out = {}

    def add(cid, name, items, blocking=True):
        out[cid] = {"name": name, "blocking": blocking, "items": list(items)}

    aliases = dict(B["aliases"])
    if findings and os.path.isdir(findings):
        aliases["findings"] = os.path.abspath(findings)
    elif findings:
        aliases["findings"] = os.path.dirname(os.path.abspath(findings))
    else:
        aliases["findings"] = os.path.join(work_dir(book), "findings")   # one meaning, with or without --findings (#279)
    for kv in extra_aliases:
        k, v = kv.split("=", 1)
        aliases[k] = os.path.abspath(os.path.expanduser(v))

    # ---------------------------------------------------------------- inputs
    chg_p, cases_p, hard_p = (os.path.join(slice_dir, n) for n in ("chg.md", "cases.md", "hard-parts.md"))
    missing = [p for p in (chg_p, cases_p, hard_p) if not os.path.exists(p)]
    add("C00", "chg.md, cases.md and hard-parts.md exist", missing)
    # the S1 gate: no case work before every bug has its class (and a book bug its book fix, its
    # "why missed" line and a judged similar-misses list), and before a feature's rows are in the book
    gate = [f"{cid}: {i}" for cid, blocking, _, items in bugs.run(slice_dir, book, work_dir(book), "start")
            for i in items if blocking]
    add("C13", "S1 is done: check-today's bug and feature gate passes (bugs.py check --stage start)", gate)
    if missing:
        return out
    try:
        chg = read_change(chg_p)
    except ValueError as e:
        add("C00", "chg.md, cases.md and hard-parts.md exist", [str(e)])
        return out
    C = read_cases(cases_p)
    rows, questions = C["rows"], C["questions"]
    book_ids = set(B["defs"]) | set(B["questions"])
    added = set(chg["added"])
    known_q = set(questions) | set(B["questions"])

    # ---------------------------------------------------------------- cases.md shape
    bad = [f"front matter has no {k}" for k in ("id", "kind", "slice", "change", "status") if not C["fm"].get(k)]
    if C["fm"].get("change") and C["fm"]["change"] != chg["id"]:
        bad.append(f"change {C['fm']['change']} is not the chg.md id {chg['id']}")
    if C["headings"] != CASES_HEADINGS:
        bad.append(f"headings {C['headings']} are not {CASES_HEADINGS}")
    bad += C["bad_tables"]
    for h in CASES_HEADINGS[2:7]:
        has_rows = any(r["_section"] == h for r in rows.values())
        if not has_rows and not C["none_lines"].get(h):
            bad.append(f"[{h}] needs its table or a 'None: <reason>' line")
    add("C01", "cases.md has its front matter, headings and table headers", bad)

    # ---------------------------------------------------------------- touched actions
    touched = all_touched(B, chg, C)
    table = {r["action"].strip(): r for r in C["touched"]}
    bad = [f"{a} ({t['why']}) is not in the table" for a, t in touched.items() if a not in table]
    for a, r in table.items():
        if r["verb"].strip() not in VERBS:
            bad.append(f"{a} verb '{r['verb']}' is not a verb")
        if r["in book"].strip() != ("yes" if a in B["actions"] else "no"):
            bad.append(f"{a} in book says '{r['in book']}'")
    add("C02", "every action the change touches is in the table, with a verb", bad)

    # ---------------------------------------------------------------- required rows
    need = {}
    inv = load_inventory(inventory or os.path.join(work_dir(book), "inventory.json"))
    for a, t in touched.items():
        for rid, kind, end, says in required_rows(B, a, t["facts"]) + json_rows(inv, a, t["facts"]["thing"]):
            need[rid] = (kind, end, says)
    add("C03", "every required grid row has a row", [f"{rid} ({k[0]})" for rid, k in need.items() if rid not in rows])

    bad = [f"{rid} is in the file twice" for rid in C["dup_rows"]]
    for rid, r in rows.items():
        k = r["row kind"].strip()
        if k not in ROW_KINDS:
            bad.append(f"{rid} row kind '{k}'")
            continue
        if SECTION_OF[k] != r["_section"]:
            bad.append(f"{rid} ({k}) sits in [{r['_section']}], not [{SECTION_OF[k]}]")
        if rid in need and need[rid][0] != k and not (k in ("ripple", "end-of-life", "copy", "field-link")
                                                      and need[rid][0] in ("ripple", "end-of-life", "copy", "field-link")):
            bad.append(f"{rid} row kind {k} should be {need[rid][0]}")
        end = r["other end"].strip()
        want = {"fires-again": None, "other": None, "json-id": None}.get(k, f"~{end}")
        if want and not rid.endswith(want):
            bad.append(f"{rid} id does not end with ~{end}")
        if k == "fires-again" and not rid.endswith(".k.fires-again"):
            bad.append(f"{rid} a fires-again row id is <action>.k.fires-again")
    add("C04", "every row id is used once, has a row kind from the list and sits in its section", bad)

    # ---------------------------------------------------------------- answers
    bad, judge_todo = [], []
    for rid, r in rows.items():
        a = r["answer"].strip()
        if a == TODO and judge and r["row kind"].strip() == "other":
            judge_todo.append(rid)      # the judge's new row: the decider's second pass answers it
        elif a == TODO:
            bad.append(f"{rid} answer is todo")
        elif a not in ANSWERS:
            bad.append(f"{rid} answer '{a}' is not in the list")
    add("C05", "every row has an answer from the list" + (" (--judge: the judge's new rows may wait)" if judge else ""), bad)
    add("R05", "rows the judge added that the decider's second pass must answer (--judge)", judge_todo, False)

    bad = []
    for rid, r in rows.items():
        a, qs, reason = r["answer"].strip(), qs_of(r["question"]), r["reason"].strip()
        if a == "unknown" and not qs:
            bad.append(f"{rid} is unknown and names no question")
        if a != "unknown" and reason in ("", TODO, "none") and not qs and rid not in judge_todo:
            bad.append(f"{rid} has no reason and no question")
    add("C06", "every row has an answer with a reason, or a question", bad)

    bad = []
    for rid, r in rows.items():
        for q in qs_of(r["question"]):
            if q not in known_q:
                bad.append(f"{rid} names {q}, which is not a question in cases.md or the book")
    for qid, d in questions.items():
        if shape(qid) != "question":
            bad.append(f"question id '{qid}' is not q.<slug>")
        for k in ("ask", "options", "default_if_no_answer", "door", "who", "blocks"):
            if not d.get(k, "").strip():
                bad.append(f"{qid} has no {k}")
        options = md.split_options(d.get("options"))   # write-prd's one reader of an options cell (#213)
        if len(options) < 2:
            bad.append(f"{qid} needs 2 or more options split by ' | ' or ';'")
        if d.get("door", "").strip() not in DOORS:
            bad.append(f"{qid} door '{d.get('door')}'")
        # an open one-way door marks the option the agents recommend (write-prd K49)
        if (d.get("door", "").strip() == "one-way" and d.get("status", "open").strip() == "open"
                and not d.get("recommended", "").strip()
                and not any(o.endswith("(recommended)") for r in md.option_readings(d.get("options")) for o in r)):
            bad.append(f"{qid} is an open one-way door with no recommended option")
        if not any(b in rows for b in ids_in(d.get("blocks", "")) + [x.strip() for x in d.get("blocks", "").strip("[]").split(",")]):
            bad.append(f"{qid} blocks no row of cases.md")
    add("C07", "every question named exists, and every question block is complete", bad)

    bad = []
    for rid, (kind, end, says) in need.items():
        r = rows.get(rid)
        if r and r["book says"].strip() != says:
            bad.append(f"{rid} book says '{r['book says']}', the book says '{says}'")
    add("C08", "every 'book says' cell matches the book", bad)

    bad = []
    # A step kind no one can be part way through yet (a kind no run has reached) changes nothing for people
    # inside it. cases.md says so in section 1: '<row id> is two-way: no one is part way through, <why>' (#218).
    # The line holds only for a step-kind row whose own reason does not say someone is at the step now
    nobody = set()
    for rid in sorted(nobody_inside(open(cases_p).read())):
        r = rows.get(rid)
        hit = SOMEONE_INSIDE.search(r["reason"]) if r else None
        if not r or r["row kind"].strip() != "step-kind":
            bad.append(f"{rid}: the 'no one is part way through' line names no step-kind row of cases.md")
        elif hit:
            bad.append(f"{rid}: the 'no one is part way through' line, but the row's reason says someone is at "
                       f"the step ('{hit.group(0)}')")
        else:
            nobody.add(rid)
    for rid, r in rows.items():
        k, a, says = r["row kind"].strip(), r["answer"].strip(), r["book says"].strip()
        door, qs = r["door"].strip(), qs_of(r["question"])
        if door == TODO and rid in judge_todo:
            continue    # the judge's new row: the decider's second pass sets its door with its answer
        if door not in DOORS:
            bad.append(f"{rid} door '{door}'")
            continue
        why = None
        if k in CHANGE_ANSWERS and a not in (says, "unknown") and not (k == "step-kind" and rid in nobody):
            why = "it changes what people part way through get"
        elif k in ("ripple", "end-of-life", "copy", "field-link") and a == "cascade" and says != "cascade":
            why = "a new cascade deletes data"
        elif k == "history" and a == "copy" and personal_copied(says):
            why = "it copies a personal field into history"
        if not why and a != says and a not in ("unknown", TODO):
            # door words in what the row changes: stored data rewritten, privacy, permissions, lost history
            hits = door_hits(r["reason"])
            if hits:
                why = f"its reason says '{hits[0][1]}' ({hits[0][0]})"
        if why and door != "one-way":
            bad.append(f"{rid} must be one-way: {why}")
        if door == "one-way" and not qs:
            bad.append(f"{rid} is one-way and names no question")
    # rows that share a question share a door: one question cannot be one-way for one row and two-way for another
    by_q = {}
    for rid, r in rows.items():
        if r["door"].strip() in DOORS:
            for q in qs_of(r["question"]):
                by_q.setdefault(q, set()).add(r["door"].strip())
    bad += [f"{q}: its rows have different doors {sorted(d)}; one question has one door" for q, d in sorted(by_q.items())
            if len(d) > 1]
    add("C09", "one-way rows (people part way through, deleting data, personal copies, and any change whose reason "
        "names stored data, privacy, permissions or lost history) name a question; rows that share a question "
        "share a door", bad)

    bad = []
    for rid, r in rows.items():
        s = r["source"].strip()
        if SRC.search(s):
            continue
        ids = ids_in(s)
        # 'see <its own id>' points at the book row's source. That holds only while the answer is what the book
        # says; a changed answer needs its own quote. list_rows.py wrote it on every row, so C10 always passed (e2e2.26)
        own_ok = rid not in ids or r["answer"].strip() == r["book says"].strip()
        if s.startswith("see ") and ids and own_ok and all(i in book_ids or i in rows or i in known_q for i in ids):
            continue
        bad.append(f"{rid} source '{s[:60]}'" + ("" if own_ok else
                   ": names the row itself, but the answer changes what the book says; quote the code"))
    # ids named in a reason must exist too (the second run: a made-up rule id passed)
    hp_ids = set(re.findall(r"hp\.[\w-]+", open(hard_p).read())) if os.path.exists(hard_p) else set()
    for rid, r in rows.items():
        for i in ids_in(r["reason"]):
            # rules, conditions, links, fields, questions, decisions and grid rows; not words like 'asset.write'
            # (a right) or 'assets.md' (a file), which only look like action ids
            if shape(i) not in ("rule", "condition", "link", "field", "question", "decision") and "~" not in i:
                continue
            if i not in book_ids and i not in rows and i not in known_q and i not in added and i not in hp_ids:
                bad.append(f"{rid} reason names {i}, which the book, chg.md and cases.md do not have")
    add("C10", "every row has a code quote, or 'see <id>' with another id the book or cases.md has; ids in a "
        "reason exist", bad)

    bad = []
    for rid, r in rows.items():
        end = r["other end"].strip()
        if r["row kind"].strip() in ("fires-again", "other", "json-id"):
            continue
        if end not in book_ids and end not in added:
            bad.append(f"{rid} other end {end} is not in the book or added by chg.md")
    add("C11", "every other end is a book id, or an id chg.md adds", bad)

    # ---------------------------------------------------------------- open points from check-today
    # An open point today.md marks one-way must stay one-way: a one-way row of cases.md names it
    # (o.<nn> in its reason or question), or cases.md says why it is two-way in a line
    # "o.<nn> is two-way: <reason>".
    bad = []
    today_p = os.path.join(slice_dir, "today.md")
    if os.path.isfile(today_p):
        ct = open(cases_p).read()
        for oid in one_way_points(open(today_p).read()):
            named = [rid for rid, r in rows.items() if r["door"].strip() == "one-way"
                     and re.search(rf"(?<![\w.]){re.escape(oid)}(?!\d)", r["reason"] + " " + r["question"])]
            why = re.search(rf"^\W*{re.escape(oid)} is two-way: (.+)$", ct, re.M)
            if not named and not (why and len(why.group(1).split()) >= 4):
                bad.append(f"{oid} is a one-way door in today.md: name it in a one-way row, "
                           f"or write '{oid} is two-way: <why>' in cases.md")
    add("C12", "every open point today.md marks one-way is a one-way row, or cases.md says why it is two-way", bad)

    # ---------------------------------------------------------------- hard parts
    H = read_hard_parts(hard_p)
    bad = list(H["bad"])
    if H["headings"] != HARD_HEADINGS:
        bad.append(f"headings {H['headings']} are not {HARD_HEADINGS}")
    finder_rows = {}
    listed = {r["finder"].strip(): r for r in H["finders"]}
    for f in required_finders(slice_dir):
        if f not in listed:
            bad.append(f"finder '{f}' has no row")
    for f, r in listed.items():
        p = os.path.join(slice_dir, r["file"].strip())
        if not os.path.isfile(p):
            bad.append(f"finder {f}: file {r['file']} not found")
            continue
        F = read_finder(p)
        bad += F["bad"]
        if F["fm"].get("status") != "done":
            bad.append(f"finder {f}: status is not done")
        if str(len(F["rows"])) != r["rows"].strip():
            bad.append(f"finder {f}: table says {r['rows']} rows, file has {len(F['rows'])}")
        for fr in F["rows"]:
            m = FINDER_ROW_ID.match(fr["id"].strip())
            if not m or m.group(1) != f:
                bad.append(f"finder {f}: row id '{fr['id']}' is not {f}.<n>")
            finder_rows[fr["id"].strip()] = dict(fr, _finder=f)
        if F["fm"].get("slice") != C["fm"].get("slice"):
            bad.append(f"finder {f}: front matter slice is not {C['fm'].get('slice')}")
    if H["fm"].get("slice") != C["fm"].get("slice"):
        bad.append(f"hard-parts.md front matter slice is not {C['fm'].get('slice')}")
    add("H01", "hard-parts.md lists the 5 finders, each file is done, its row count matches, and every file names the slice", bad)

    parts = {r["id"].strip(): r for r in H["parts"]}
    used = {}
    bad = []
    for hid, r in parts.items():
        if not HP_ID.match(hid):
            bad.append(f"'{hid}' is not hp.<slug>")
        for fr in re.split(r"[,\s]+", r["found by"].strip()):
            if fr:
                used.setdefault(fr, []).append(hid)
                if fr not in finder_rows:
                    bad.append(f"{hid} found by {fr}, which no finder file has")
    bad += [f"{fr} is not in any hard part's found by" for fr in finder_rows if fr not in used]
    # a merged part is the same fault as its kept part, so a finder row in both is in one hard part.
    # The judge lists every finder row in the kept part's found by; older files also have a merged row.
    def fault_of(hid):
        m = re.match(r"same as (hp\.[\w-]+)", parts[hid]["becomes"].strip())
        return m.group(1) if parts[hid]["status"].strip() == "merged" and m else hid
    bad += [f"{fr} is in {len(h)} hard parts: {h}" for fr, h in used.items() if len({fault_of(x) for x in h}) > 1]
    add("H02", "every finder row is in exactly one hard part (kept, merged or dropped)", bad)

    bad = []
    for hid, r in parts.items():
        if r["status"].strip() == "dropped":
            continue
        ev = r["evidence"]
        srcs = list(SRC.finditer(ev))
        ids = [i for i in ids_in(ev) if i in book_ids]
        if not srcs and not ids:
            bad.append(f"{hid} has no quote and no book id as evidence")
        for m in srcs:
            e = quote_found(m, aliases)
            if e:
                bad.append(f"{hid}: {e}")
    for fid, fr in finder_rows.items():
        for m in SRC.finditer(fr["evidence"]):
            if m.group(1) == "findings":
                e = quote_found(m, aliases)
                if e:
                    bad.append(f"{fid}: {e}")
            elif m.group(1) not in aliases:
                hint = " (reference docs use an alias from reference.aliases, as the book does)" if m.group(1) == "ref" else ""
                bad.append(f"{fid}: alias '{m.group(1)}' is not known{hint}")
    add("H03", "every kept hard part has evidence: a quote found again, or a book id", bad)

    prompts = read_prompts()
    pn = {norm(p) for p in prompts}
    bad = []
    for hid, r in parts.items():
        if r["status"].strip() == "kept" and (norm(r["hard part"]) in pn or len(r["hard part"].split()) < 6):
            bad.append(f"{hid} '{r['hard part']}' is only a prompt word, not a hard part of this change")
    add("H04", "no kept hard part is just a word from the prompt list", bad)

    bad = []
    for hid, r in parts.items():
        st, be = r["status"].strip(), r["becomes"].strip()
        if st not in HARD_STATUSES:
            bad.append(f"{hid} status '{st}'")
        elif st == "kept":
            # one or more targets, split by ';' (e2e2.34: a real hard part often needs a row and a proof).
            # Each target must stand: a row or question id, 'proof: <what>', or 'out of slice: <slice id>'.
            for part in [p.strip() for p in be.split(";") if p.strip()] or [be]:
                m = re.match(r"out of slice: (slice\.[\w-]+)", part)
                if part.startswith("out of slice") and not (m and shape(m.group(1)) == "slice"):
                    bad.append(f"{hid} becomes '{part[:60]}': write 'out of slice: <slice id>'")
                    continue
                ok = part.startswith("proof: ") or bool(m)
                tokens = set(ids_in(part)) | set(re.split(r"[,\s]+", part))
                ok = ok or any(i in rows or i in known_q for i in tokens)
                if not ok:
                    bad.append(f"{hid} becomes '{part[:60]}': each target needs a cases.md row id, a question id, "
                               "'proof: ' or 'out of slice: <slice id>'")
        elif st == "merged":
            m = re.match(r"same as (hp\.[\w-]+)", be)
            if not m or m.group(1) not in parts or parts[m.group(1)]["status"].strip() != "kept":
                bad.append(f"{hid} merged: becomes must be 'same as <kept hp id>'")
        elif st == "dropped" and len(be.split()) < 4:
            bad.append(f"{hid} dropped with no reason")
    add("H05", "every hard part becomes a row, a question, a proof or an out-of-slice note", bad)

    got = {norm(r["prompt"]): r for r in H["prompts"]}
    bad = []
    for p in prompts:
        r = got.get(norm(p))
        if not r:
            bad.append(f"prompt '{p}' has no row")
            continue
        v = r["hard parts it led to, or why it does not apply"].strip()
        hps = re.findall(r"hp\.[\w-]+", v)
        if v.startswith("does not apply: ") and len(v.split()) > 5:
            continue
        if hps and all(h in parts for h in hps):
            continue
        bad.append(f"prompt '{p}': '{v[:50]}'")
    add("H06", "every prompt names hard parts that exist, or says why it does not apply", bad)

    # ---------------------------------------------------------------- the fresh review (Step 5)
    add("C14", "a slice with risk has review-cases.md done, checking every one-way row and the every-5th sample (at "
        "least one other row), with no blocking finding open; a light slice needs no review",
        review_faults(slice_dir, rows, known_q, judge) if risk_of(slice_dir, rows) else [])

    # ---------------------------------------------------------------- the sibling question
    add("C15", "every caller and sibling S1 found (reach.json) is answered by a hard part: does it still agree with "
        "the change on the same stored value", sibling_faults(slice_dir, hard_p))

    # ---------------------------------------------------------------- reports
    add("R01", "rows for actions not in the table", [rid for rid in rows if rid.split("~")[0].split(".k.")[0]
                                                     not in table and rows[rid]["row kind"].strip() != "other"], False)
    nf = []
    for rid, r in rows.items():
        for m in SRC.finditer(r["source"]):
            e = quote_found(m, aliases)
            if e:
                nf.append(f"{rid}: {e}")
    add("R02", "row source quotes not found again", nf, False)
    one = [rid for rid, r in rows.items() if r["door"].strip() == "one-way"]
    add("R03", "one-way rows (for make-decisions to send to the person)", one, False)
    kept = [h for h, r in parts.items() if r["status"].strip() == "kept"]
    add("R04", "kept hard parts", kept, False)
    return out


def review_sample(rows, slice_dir=None):
    """The rows the case reviewer must check (case-reviewer.md step 1): every one-way row and every row the
    'no one is part way through' line names, and a sample of the others. Round 1 takes the other rows numbered 5, 10, 15 in file order from section 3 to section 7 (number 1
    when there are fewer than 5). Every later round checks round 1's rows again: the `checked:` list of
    review-cases-round-1.md, less any row cases.md no longer has. So a door the decider changes never moves
    the sample."""
    one = [rid for rid, r in rows.items() if r["door"].strip() == "one-way"]
    cases_p = os.path.join(slice_dir, "cases.md") if slice_dir else None
    if cases_p and os.path.exists(cases_p):   # a row the 'no one is part way through' line makes two-way
        one += [rid for rid in nobody_inside(open(cases_p).read()) if rid in rows and rid not in one]
    first = os.path.join(slice_dir, "review-cases-round-1.md") if slice_dir else None
    if first and os.path.exists(first):
        kept = md.as_list(md.front_matter(open(first).read()).get("checked"))
        return one, [rid for rid in kept if rid in rows and rid not in one]
    others = [rid for rid in rows if rid not in one]
    return one, others[4::5] or others[:1]


def names_caller(text, what):
    """True when the text names a reach row's caller by its id or file: the path, the file name in any version
    (send_4.json for send_3.json, since a sync bumps it), or the id alone written as code (`send`). A bare word
    is not enough: 'the reminder may send twice' does not answer the caller send_3.json (review, 2 December)."""
    base = os.path.basename(what)
    stem = re.sub(r"_\d+\.json$", "", base)
    edge = r"(?<![\w-]){}(?![\w-])"   # a file name may follow a folder (be:entities/.../send_4.json), not a word
    pats = [edge.format(re.escape(what)), edge.format(re.escape(base)), f"`{re.escape(stem)}`"]
    if stem != base:
        pats.append(edge.format(re.escape(stem) + r"_\d+\.json"))
    return any(re.search(p, text) for p in pats if p)


def sibling_faults(slice_dir, hard_p):
    """C15. S1's reach.json lists each caller and sibling of the change (reach rows of kind caller or pattern). Each
    one is named in a hard part: kept when it must change too (it becomes a row, a proof or out of slice), dropped
    with the reason it still agrees. In LB-1028 the sibling was listed at minute 50 and named a regression only at
    minute 82, after the fix had gone live; this asks the question before the build. No reach.json, no check."""
    p = os.path.join(slice_dir, REACH_FILE)
    if not os.path.isfile(p):
        return []
    try:
        with open(p, encoding="utf-8") as fh:
            reach = json.load(fh)
    except ValueError as e:
        return [f"{REACH_FILE} is not JSON: {e}"]
    rows = reach.get("reach", reach) if isinstance(reach, dict) else reach
    want = [r for r in rows if isinstance(r, dict) and r.get("kind") in ("caller", "pattern")]
    text = open(hard_p, encoding="utf-8").read() if os.path.isfile(hard_p) else ""
    out = []
    for r in want:
        what = str(r.get("what", ""))
        if not names_caller(text, what):
            out.append(f"{r['kind']} {what}: no hard part names it; say whether it still agrees on the same stored "
                       "value (kept if it must change, dropped with the reason if not)")
    return out


def review_faults(slice_dir, rows, known_q, judge=False):
    """C14: what review-cases.md must show. With --judge (before the review) a missing file waits."""
    p = os.path.join(slice_dir, REVIEW_FILE)
    if not os.path.exists(p):
        return [] if judge else [f"no {REVIEW_FILE}: run the fresh case reviewer (Step 5, agents/case-reviewer.md)"]
    t = open(p).read()
    fm = md.front_matter(t)
    bad = []
    if fm.get("status") != "done":
        bad.append(f"status is '{fm.get('status')}', not done")
    try:
        rnd = int(fm.get("round", "").strip())
    except ValueError:
        rnd = 0
        bad.append("front matter round is not a number")
    for n in range(1, rnd):
        if not os.path.exists(os.path.join(slice_dir, f"review-cases-round-{n}.md")):
            bad.append(f"round {rnd}, but review-cases-round-{n}.md is missing: the round {n + 1} reviewer renames "
                       f"round {n} to it first")
    checked = set(md.as_list(fm.get("checked")))
    one, sample = review_sample(rows, slice_dir)
    bad += [f"{rid}: a one-way row, or a row the 'no one is part way through' line names, the review did not check "
            f"(front matter checked:)" for rid in one if rid not in checked]
    bad += [f"{rid}: in the sample round 1 fixed, and the review did not check it" for rid in sample if rid not in checked]
    bad += [f"checked: names {rid}, which is not a row of cases.md" for rid in sorted(checked) if rid not in rows]
    for tb in md.tables(t):
        if tb["header"] != REVIEW_HEADER:
            continue
        for r in tb["rows"]:
            st = r["status"].strip()
            if r["blocking"].strip() != "yes" or st == "fixed":
                continue
            m = re.match(r"question: (q\.[\w-]+)$", st)
            if m and rnd >= REVIEW_LAST_ROUND and m.group(1) in known_q:
                continue    # after the last round, an open finding goes to make-decisions as a question
            bad.append(f"{r['id']}: blocking finding on {r['row id']} is '{st}'; fix it and review again, or after "
                       f"round {REVIEW_LAST_ROUND} write 'question: <q id>' with that question in cases.md")
    return bad


def show(res, full=False, stream=sys.stdout):
    fail = False
    for cid, r in res.items():
        n = len(r["items"])
        tag = "block" if r["blocking"] else "report"
        first = "; ".join(str(i) for i in r["items"][:5])
        print(f"{cid} {tag} {n} {first}", file=stream)
        if full and n > 5:
            for i in r["items"][5:]:
                print(f"    {i}", file=stream)
        if r["blocking"] and n:
            fail = True
    return fail


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("book")
    ap.add_argument("slice_dir")
    ap.add_argument("--findings")
    ap.add_argument("--alias", action="append", default=[])
    ap.add_argument("--inventory")
    ap.add_argument("--judge", action="store_true")
    ap.add_argument("--full", action="store_true")
    a = ap.parse_args(argv)
    res = run(a.book, a.slice_dir, a.findings, a.alias, a.inventory, a.judge)
    sys.exit(1 if show(res, a.full) else 0)


if __name__ == "__main__":
    main()
