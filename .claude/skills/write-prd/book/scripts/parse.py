"""Reads a book into one dict. Shared by check.py, build.py and answers.py.

Nothing here judges the book. It only collects what the pages say, plus the shape faults
it sees while reading (missing front matter, wrong headings, wrong table headers).
"""
import os
import re
from collections import defaultdict
from functools import lru_cache

import data
import md
from ids import shape, thing_of

HOME = os.path.expanduser("~")
# folders that are not hand pages: generated views, scripts, templates, and change notes (read on their own)
SKIP_DIRS = ("templates", "generated", "answers", "check", "scripts", "changes")
CORE_VERBS = ["create", "update", "delete", "archive", "restore", "move", "copy", "merge"]
VERBS = set(CORE_VERBS) | {"read", "domain"}
END_COLS = {"delete": "if target deleted", "archive": "if target archived", "merge": "if target merged"}
ANSWERS = {"block", "cascade", "clear", "keep", "copy", "old-for-started", "new-for-all", "unknown"}
STATUSES = {"today", "decided", "unknown", "conflict"}
RULE_STATUSES = STATUSES | {"removed"}   # a rule kept for its history; no live row may name it


def read_cases(path=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "CASES.md")):
    """The case kinds a page must answer: the one table in write-prd's CASES.md (#265, #288).
    Returns [(case, asked of, asked when, check)] in the table's order."""
    with open(path) as f:
        rows = next(md.tables(f.read()))["rows"]
    return [(r["case"], r["asked of"], r["asked when"], r["check"]) for r in rows]


CASES = read_cases()
CASE_CHECK = {c: chk for c, _, _, chk in CASES}
# An action's kinds, and a screen's kinds, in the table's order.
CASE_KINDS = [c for c, of, _, _ in CASES if of == "action"]
SCREEN_CASE_KINDS = [c for c, of, _, _ in CASES if of == "screen"]


def asked_always(check_id, of):
    """The kinds of one page kind that CASES.md gives check_id and asks always: the check asks each of every page."""
    return [c for c, o, when, chk in CASES if o == of and when == "always" and chk == check_id]


ALWAYS_CASES = asked_always("K26", "action")
EVERY_PAGE_CASES = set(asked_always("K77", "action"))
SPEED_CASES = set(asked_always("K83", "screen"))
RECORD_CASES = set(asked_always("K87", "screen"))
KEYBOARD_CASES = set(asked_always("K92", "screen"))
WHERE_SHOWN_CASES = set(asked_always("K104", "screen"))
DIALOG_CASES = set(asked_always("K107", "screen"))
# The `asked when` cell of a kind asked on a condition is for people. The condition itself is code in check.py,
# because only code can read a page's front matter and its other rows. Each set names the kinds one condition asks.
MULTI_WRITE_ONLY_CASES = {"part-done", "call-fails"}
OPEN_SCREEN_CASES = {"changed-while-open", "input-while-busy"}
READ_ONLY_CASES = {"scope"}
READ_CAP_CASES = {"read-cap"}
SERVER_CHECK_CASES = {"server-check"}
OUTSIDE_VALUE_CASES = {"outside-value"}
OUTSIDE_NOT_CASES = {"outside-must-not-hold"}
NUMBER_CASES = {"numeric-range"}
COPY_CASES = {"copied-ids"}
CONFIRM_CASES = {"confirm-first"}
LANDS_CASES = {"lands-where"}
SETTING_CASES = {"read-when-run"}
LOST_ANSWER_CASES = {"lost-answer"}
PIECES_ONLY_CASES = {"direct-link", "filter-cleared", "partly-loaded", "piece-fails"}
# the check whose code asks each set. CASES.md and the code must agree, or the import fails: every kind asked on a
# condition is in one set, of the check its row names. So a new kind asked always needs only its row in CASES.md; a
# new kind asked on a condition needs its row, a set here and the code in its check.
ON_A_CONDITION = {"K26": MULTI_WRITE_ONLY_CASES | OPEN_SCREEN_CASES | READ_ONLY_CASES,
                  "K82": READ_CAP_CASES | SERVER_CHECK_CASES, "K91": OUTSIDE_VALUE_CASES, "K105": OUTSIDE_NOT_CASES,
                  "K96": NUMBER_CASES | COPY_CASES | CONFIRM_CASES,
                  "K100": LANDS_CASES | SETTING_CASES, "K106": LOST_ANSWER_CASES, "F1": {"fires-again"}, "K72": PIECES_ONLY_CASES}
ASKS_ALWAYS = {"action": {"K26", "K77"}, "screen": {"K72", "K83", "K87", "K92", "K104", "K107"}}


def cases_disagree(cases):
    """The kinds where CASES.md rows `cases` and the code above disagree: a set's kind with another check, or asked
    always; a kind asked on a condition that no set holds; a kind asked always by a check that asks no kind always."""
    check_of = {c: chk for c, _, _, chk in cases}
    always = {c for c, _, when, _ in cases if when == "always"}
    coded = set().union(*ON_A_CONDITION.values())
    return (sorted(f"{c} ({chk})" for chk, kinds in ON_A_CONDITION.items() for c in kinds
                   if check_of.get(c) != chk or c in always)
            + sorted(f"{c} ({chk})" for c, _, when, chk in cases if when != "always" and c not in coded)
            + sorted(f"{c} ({chk})" for c, of, when, chk in cases if when == "always" and chk not in ASKS_ALWAYS.get(of, ())))


assert not cases_disagree(CASES), f"CASES.md and parse.py disagree on: {cases_disagree(CASES)}"
EARS = {"event": ["When"], "state": ["While"], "unwanted": ["If"], "optional": ["Where"],
        "ubiquitous": ["The system shall"], "complex": ["While", "When", "If", "Where"]}
# A field's required cell `when <mode field id> = <value>`: a choice field picks this field to hold the content.
WHEN_MODE = re.compile(r"^\s*when\s+([a-z][\w-]*\.f\.[\w-]+)\s*(?:=|is)\s*`?([^`\s,;]+)", re.I)
# A source: `<alias>:<path> "<quote>"`, the file and words found in it. No line number: code moves, and a
# number made people repoint thousands of quotes by hand. Groups: alias, path, quote.
SRC = re.compile(r'(?<![\w.:/-])(?P<alias>[a-z]+):(?P<path>[^\s:",;]+) "(?P<quote>[^"]+)"')
# The shape before 2026-11: `<alias>:<path>:<line> "<quote>"`. upgrade_book.py drops the line; K24 names any left.
OLD_SRC = re.compile(r'(?<![\w.:/-])([a-z][\w-]*):([^\s:"]+):\d+ (?=\\?")')
NOT_WRITTEN_HEADER = ["inventory id", "what", "reason"]
# The word 'unknown' in a cell, as a word: not inside an id (task.edit.r.unknown-owner) or a longer word.
UNKNOWN_WORD = re.compile(r"(?<![\w.-])unknown(?![\w-]|\.\w)")

T = {  # exact table headers, by page kind and section
    "thing": {
        "2. Fields": "id | name | stored as | type | required | personal | holds ids of | meaning | source",
        "3. States": "id | state | meaning | stored as | enters by | leaves by | final? | source",
        "4. Part-way states": "id | state | place stored as | how a person enters | how a person leaves | source",
        "5. Part-way things that reach it": "id | part-way states | through link | source",
        "6. Links it stores": "id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source",
        "7. Points at me": None,
        "8. Conditions": "id | name | test, in plain words | source",
        "10. Actions": "verb | action | source",
        "11. History rule": "id | action | record written | copies fields | name readable after target delete | kept for | source",
        "12. Keep and erase rule": "id | rule | duty | source",
        "13. Conflicts": "id | source a says | source b says | question | source",
    },
    "action": {
        "4. Ripple": "id | link | answer | what happens to the linked thing | rule | status | source",
        "5. People part way through": "id | state or kind | answer | what happens to the person | rule | status | source",
        "6. Other cases": "id | case | rule, example or reason",
        "7. Screen text that must match": "id | screen control | text shown | what really happens | rule | match",
    },
    "feature": {
        "2. In and out": "id | in or out | what | reason | source",
        "3. How a user does it": "id | step | screen control | action",
        "4. Work with no screen": "id | what | actor | action",
        "5. Targets": "target | why it matters here",
        "6. Slices": "slice | result you can see",
    },
    "kinds": {"2. Kinds": "id | value stored | label | status | calls actions | stores links | outside effect | listens to | source"},
    "screens": {"Screens": "id | screen | where | source",
                "Controls": "id | control (words shown) | where | action | who sees it | source",
                "Screen cases": "id | case | rule, example or reason"},
    "decision": {},
    "conventions": {},
    "change": {"2. Rows": "id | added, changed or removed | page | what"},
}
HEADINGS = {
    "thing": ["1. What it is", "2. Fields", "3. States", "4. Part-way states", "5. Part-way things that reach it",
              "6. Links it stores", "7. Points at me", "8. Conditions", "9. Always-true rules", "10. Actions",
              "11. History rule", "12. Keep and erase rule", "13. Conflicts", "14. Open questions"],
    "planned": ["1. What it is"],
    "action": ["1. What it does", "2. Rules", "3. Examples", "4. Ripple", "5. People part way through",
               "6. Other cases", "7. Screen text that must match", "8. Open questions"],
    "feature": ["1. Job", "2. In and out", "3. How a user does it", "4. Work with no screen", "5. Targets",
                "6. Slices", "7. Questions about scope"],
    "kinds": ["1. What the list is", "2. Kinds", "3. Open questions"],
    "screens": ["Screens", "Controls", "Screen cases"],
    "decision": ["1. Question", "2. Choice", "3. Why"],
    "conventions": ["1. What it covers", "2. Rules", "3. Examples", "4. Open questions"],
    "change": ["1. Why", "2. Rows", "3. New and changed rows in full"],
}
NEEDS_TABLE = {"thing": ["2. Fields", "10. Actions", "11. History rule", "12. Keep and erase rule"],
               "action": ["6. Other cases"],
               "feature": ["3. How a user does it"], "kinds": ["2. Kinds"],
               "screens": ["Screens", "Controls", "Screen cases"], "change": ["2. Rows"]}
# front pages: the template's headings, which must appear in this order (other headings may sit between)
FRONT_HEADINGS = {
    "book.readme": ["How to read it", "How to jump in", "How to write in it", "Checks"],
    "book.overview": ["In one paragraph", "The main flow", "Features", "What it is not"],
    "book.glossary": [],
    "book.actors": [],
    "book.features": ["Open questions"],
    "book.goals-duties-cost": ["Targets", "Duties", "Cost", "Open questions"],
    "book.changes": [],
}
FRONT_TABLES = {
    "book.glossary": ["id | word | meaning | code word | not the same as | thing | source"],
    "book.actors": ["id | name | type | wants | may | must not | starts actions | source"],
    "book.features": ["feature | name | part | depth | in or out | chapter | one-line job | why this depth",
                      " | ".join(NOT_WRITTEN_HEADER)],
}
SLICES_HEADER = "id | trigger | actor | result you can see | rows | blocked by | status"
# The old proofs page's columns. The book no longer has that page: the proofs are rows of data/proofs.json
# (data.py). convert.py, upgrade_book.py, proofs_page.py, prove and write-proofs still read the old page.
PROOFS_COLS = ["id", "proves", "setup", "action", "expected", "oracle", "status", "last run", "test case", "source"]
OLD_PROOFS_COLS = ["id", "proves", "setup", "action", "oracle", "status", "last run", "source"]
NO_CASE_YET = "none yet"
PROOFS_DATA = "data/proofs.json"   # the name parse gives the proof rows in defs and refs
JOURNEY_HEADER = "n | action | who | scene | must be seen | wait"
JOURNEY_HEADING = re.compile(r"^(journey\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*) · (\S.*)$")
DECISION_KEYS = ["id", "question", "options", "chosen", "reason", "door", "decided_by", "date", "answers", "changes"]
CHANGE_KEYS = ["id", "why", "decisions", "added", "changed", "removed"]
# columns whose ids are not pointers to check
NO_REF_COLS = ("id", "source", "stored as", "stored at", "value stored", "place stored as", "inventory id")

# a block the build writes into a hand page; any "made by <script>" marker is accepted, so old books rebuild cleanly
START = "<!-- made by build.py: start. Do not edit by hand. -->"
END = "<!-- made by build.py: end -->"
BLOCK = re.compile(r"<!-- made by \S+: start\. Do not edit by hand\. -->.*?<!-- made by \S+: end -->\n\n?", re.S)


def strip_blocks(text):
    return BLOCK.sub("", text)


@lru_cache(maxsize=None)
def strip_code(v):
    # cached: called about 2.9M times in a full check run with ~62k distinct inputs (see #756).
    # Safe to cache as-is: it always returns a freshly-built str, which a caller cannot mutate.
    v = re.sub(r"`[^`]*`", " ", v)
    v = re.sub(r"\[[^\]]*\]\([^)]*\.md\)", " ", v)  # a link to a page is a path, not an id
    v = re.sub(r"[\w.+<>-]*@[\w-]+(?:\.[\w-]+)+", " ", v)   # an email address, like ann@acme.com or ann-<run>@acme.example
    v = re.sub(r"[\w./~-]+\.(?:md|json)\b", " ", v)        # a file name, like some-page.md or inventory.json
    v = re.sub(r'"[^"]*"', " ", v)
    return re.sub(r"https?://\S+", " ", v)


@lru_cache(maxsize=None)
def _ids_in_cached(v):
    from ids import FIND
    return tuple(m.group(0) for m in FIND.finditer(strip_code(v)))


def ids_in(v):
    # callers get a fresh list each time (some do `[x] + ids_in(v)`), so the cached
    # tuple above can never be changed by a caller mutating what ids_in returns.
    return list(_ids_in_cached(v or ""))


def unknown_id(B, i):
    """True when i reads as an id but the book defines no such id, and it is not an old id, a file name
    (assets.md, inventory.json) or a name the book writes as code (`asset.write`). check.py K03 and
    the agree of a proof row both ask this, so a row agree takes is one K03 takes."""
    return (i not in B["defs"] and i not in B["old_ids"] and i not in B["code_words"]
            and not re.search(r"\.(?:md|json)$", i))


def is_na(v):
    return bool(re.match(r"^n/a: \S", (v or "").strip()))


def sections(text):
    """## headings in order, and the text under each."""
    out, cur, buf, fence = [], None, [], False
    for ln in text.splitlines():
        if ln.startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"^## (.*)", ln)
        if m:
            if cur is not None:
                out.append((cur, "\n".join(buf)))
            cur, buf = m.group(1).strip(), []
        elif cur is not None:
            buf.append(ln)
    if cur is not None:
        out.append((cur, "\n".join(buf)))
    return out


def load(root):
    files = {}
    for p in md.walk(root, skip=SKIP_DIRS):
        rel = os.path.relpath(p, root)
        if rel == "00-contents.md":
            continue
        with open(p) as f:
            files[rel] = strip_blocks(f.read())   # a block the script wrote is not hand text
    return files


def load_changes(root):
    out = {}
    base = os.path.join(root, "changes")
    if os.path.isdir(base):
        for p in md.walk(base, skip=()):
            with open(p) as f:
                out[os.path.relpath(p, root)] = f.read()
    return out


def not_started_from(v):
    """Front matter 'not_started_from', one indented line per ref the inventory gives wrongly:
         not_started_from:
           - screen.task-members.change-status: the handler calls only H4 (fe:TaskMembers.tsx "...")
    Returns [(ref, reason)]. A line with no reason keeps reason ''."""
    out = []
    for line in (v or "").splitlines():
        line = line.strip()
        if not line.startswith("- "):
            continue
        ref, _, why = line[2:].partition(": ")
        out.append((ref.strip().rstrip(":"), why.strip()))
    return out


def only_explains(header, want):
    """A section's first table is its table. A later table only explains it (#275), and has its own shape, when it
    has neither the section's header (`want`) nor id as its first column. A later table with the section's header
    holds more of its rows, as when a long table is split under ### headings."""
    return header != [c.strip() for c in want.split("|")] and header[:1] != ["id"]


def shape_of_page(rel, t, fm, kind, shape_bad):
    """Headings in order and exact table headers, for the page kinds that have a fixed shape."""
    pk = "planned" if kind == "thing" and fm.get("status") == "planned" else kind
    if pk in HEADINGS:
        got = [h for h, _ in sections(t)]
        if pk == "planned" and got == ["1. What it is", "2. Fields"]:
            got = got[:1]        # a planned thing may already list the fields others point at
        if got != HEADINGS[pk]:
            shape_bad.append(f"{rel}: headings {got} are not {HEADINGS[pk]}")
        for h, body in sections(t):
            want = T.get("thing" if pk == "planned" else pk, {}).get(h)
            heads = [" | ".join(tb["header"]) for tb in md.tables(body)]
            own = heads[:1] + [x for x in heads[1:] if want and not only_explains(x.split(" | "), want)]
            if want and own and any(x != want for x in own):
                shape_bad.append(f"{rel} [{h}]: table header is not '{want}'")
            if h in NEEDS_TABLE.get(pk, []) and not heads:
                shape_bad.append(f"{rel} [{h}]: needs its table")
            if want and not heads and not re.search(r"^None: \S", body, re.M) and h not in NEEDS_TABLE.get(pk, []):
                shape_bad.append(f"{rel} [{h}]: needs its table or a 'None: <reason>' line")
    pid = fm.get("id", "")
    if kind == "front" and pid in FRONT_TABLES:
        for tb in md.tables(t):
            if tb["header"][:1] in (["id"], ["feature"], ["inventory id"]):
                h = " | ".join(tb["header"])
                if h not in FRONT_TABLES[pid] and not tb["heading"].get(2, "").startswith(("Open questions",)):
                    shape_bad.append(f"{rel}: table header '{h}' is not one of {FRONT_TABLES[pid]}")
    if kind == "slices":
        for tb in md.tables(t):
            if tb["header"][:1] == ["id"] and " | ".join(tb["header"]) != SLICES_HEADER:
                shape_bad.append(f"{rel}: table header is not '{SLICES_HEADER}'")
    if kind == "decision":
        blocks = list(md.fenced(t, "decision"))
        if len(blocks) != 1 or blocks[0][0].get("id") != pid:
            shape_bad.append(f"{rel}: a decision page holds one decision block whose id is the page id")
        else:
            for k in DECISION_KEYS:
                if not blocks[0][0].get(k, "").strip():
                    shape_bad.append(f"{rel}: decision block has no {k}")
    if kind == "change":
        blocks = list(md.fenced(t, "change"))
        if len(blocks) != 1 or blocks[0][0].get("id") != pid:
            shape_bad.append(f"{rel}: a change note holds one change block whose id is the page id")
        else:
            for k in CHANGE_KEYS:
                if k not in blocks[0][0]:
                    shape_bad.append(f"{rel}: change block has no {k}")
            bug = blocks[0][0].get("bug", "").strip()
            if "bug" in blocks[0][0] and not re.fullmatch(r"bug\.[a-z0-9]+(?:-[a-z0-9]+)*", bug):
                shape_bad.append(f"{rel}: change block bug '{bug}' is not a bug id 'bug.<slug>'")
    if kind == "journeys":
        shape_bad += [f"{rel}: {x}" for x in read_journeys(t)[1]]
    if kind in ("feature", "kinds", "screens", "front", "slices", "journeys"):
        for b in ("rule", "example"):
            if list(md.fenced(t, b)):
                shape_bad.append(f"{rel}: a {kind} page holds a {b} block")


def read_journeys(t):
    """The journeys page: one '## journey.<slug> · <title>' section per journey, with 'actor:' and 'goal:'
    lines, one step table, and an optional 'also check:' line. Other ## sections (the intro) are skipped.
    Returns ([{id, title, actor, goal, steps, also_check}], [shape problems])."""
    out, bad = [], []
    for head, body in sections(t):
        m = JOURNEY_HEADING.match(head)
        if not m:
            if head.startswith("journey"):
                bad.append(f"heading '{head}' is not 'journey.<slug> · <title>'")
            continue
        jid = m.group(1)
        line = {k: (re.search(rf"^{k}: *(.*)$", body, re.M) or [None, ""])[1].strip()
                for k in ("actor", "goal", "also check")}
        for k in ("actor", "goal"):
            if not line[k]:
                bad.append(f"{jid} has no '{k}:' line")
        tbs = [tb for tb in md.tables(body) if tb["header"][:1] == ["n"]]
        if len(tbs) != 1:
            bad.append(f"{jid} needs one step table '{JOURNEY_HEADER}'")
        bad += [f"{jid}: table header '{' | '.join(tb['header'])}' is not '{JOURNEY_HEADER}'"
                for tb in tbs if " | ".join(tb["header"]) != JOURNEY_HEADER]
        steps = [{c: r.get(c, "").strip() for c in JOURNEY_HEADER.split(" | ")} for tb in tbs[:1] for r in tb["rows"]]
        out.append({"id": jid, "title": m.group(2).strip(), "actor": line["actor"], "goal": line["goal"],
                    "steps": steps, "also_check": ids_in(line["also check"])})
    return out, bad


def choice_values(cell):
    """A field's type cell. 'choice: once, weekly, never (none)' is a choice field that lists its values;
    '(none)' marks a value that on purpose picks no other field. Returns {values, picks_none}, or None
    for any other type cell."""
    m = re.fullmatch(r"choice:\s*(.+)", cell.strip())
    if not m:
        return None
    vals = [v.strip() for v in m.group(1).split(",") if v.strip()]
    return {"values": [re.sub(r"\s*\(none\)$", "", v) for v in vals],
            "picks_none": [re.sub(r"\s*\(none\)$", "", v) for v in vals if v.endswith("(none)")]}


def is_write(x):
    """An action page that stores something: a core verb, or a domain verb that names fields it writes."""
    return x["verb"] in CORE_VERBS or (x["verb"] == "domain" and bool(x["writes_fields"]))


def is_removed(B, d):
    """True when a block or row is kept only for its history: its own status is removed, or its page's is.
    The one test every check uses, so no check holds a removed rule to the rules of a live one."""
    return d.get("status") == "removed" or B["pages"].get(d.get("_file"), {}).get("status") == "removed"


def removed_lines(B, rel):
    """The 1-based line numbers of page rel that are kept only for their history: every line of a page
    whose status is removed, and each removed rule from its '#### <id> · ' heading to the end of its fence."""
    t = B["files"][rel]
    n = t.count("\n") + 1
    if B["pages"].get(rel, {}).get("status") == "removed":
        return set(range(1, n + 1))
    out = set()
    for rid, d in B["rules"].items():
        if d["_file"] != rel or d.get("status") != "removed":
            continue
        first = t.count("\n", 0, d["_off"]) + 1
        head = t.rfind(f"#### {rid} · ", 0, d["_off"])
        if head != -1 and "```" not in t[head:d["_off"]]:
            first = t.count("\n", 0, head) + 1
        end = t.find("```", t.find("\n", d["_off"]) + 1)
        last = t.count("\n", 0, end if end != -1 else len(t)) + 1
        out.update(range(first, last + 1))
    return out


def live_text(B, rel):
    """Page rel with its removed lines left blank (removed_lines), so line numbers stay the same.
    A check on prose or quotes reads this, never the raw page."""
    cache = B.setdefault("_live_text", {})
    if rel not in cache:
        gone = removed_lines(B, rel)
        lines = B["files"][rel].split("\n")
        cache[rel] = "\n".join("" if i in gone else ln for i, ln in enumerate(lines, 1))
    return cache[rel]


def live_actions(B):
    """The action pages that still describe the app: every one whose status is not removed.
    A removed page is the historical record; nothing in today's code starts it."""
    return {a: x for a, x in B["actions"].items() if x.get("status") != "removed"}


def live_features(B):
    """The scope rows an action or a gap row may name as its home feature: rows marked `in`
    on a feature page whose status is not removed."""
    return {k for k, r in B["scope_rows"].items()
            if r["in or out"].strip() == "in" and B["pages"].get(r["_file"], {}).get("status") != "removed"}


LATER = re.compile(r"^later:\s*(.*)$", re.S)


def later_when(row):
    """When a scope row's work is built, if its reason cell starts `later: <when>`; None for any other reason.
    A thing nobody builds now is an `out` row with this reason, so deferral is a fact a script reads (#285)."""
    m = LATER.match((row.get("reason") or "").strip())
    return m.group(1).strip() if m else None


def parse(root):
    files = load(root)
    notes = []
    defs, refs = defaultdict(list), defaultdict(set)
    bare_refs = []                      # (rel, thing id) from columns that hold bare thing ids
    pages, things, actions = {}, {}, {}
    fields, states, partway_states, reach, links, conds = {}, {}, {}, {}, {}, {}
    verb_rows, history, keeps = defaultdict(lambda: defaultdict(list)), [], []   # thing -> verb -> [rows]
    rules, examples, questions, decisions = {}, {}, {}, {}
    ripple, partway, cases, kinds, controls, actors = {}, {}, {}, {}, {}, {}
    screens, screen_cases, choices = {}, {}, {}
    conflicts = {}
    targets = {}                        # target.<slug> rows of the Targets table
    feature_targets = defaultdict(list)  # feat.<page> -> the target ids under its "5. Targets"
    journeys, journeys_page = [], None  # journeys.md: long user stories an agent writes by hand
    not_written = {}
    screen_texts = {}                   # <action>.t.<slug> rows: screen text that must match
    scope_rows = {}                     # feat.<page>.scope.<row> rows: the features a person sees
    code_words = set()                  # dotted words the book writes as code (`asset.write`): names, not ids
    blank, unknown_noq, src_cells, block_sources, shape_bad = [], [], [], [], []
    aliases = {}
    decision_ids = []                    # (id, page) from tables on decision pages: names, unless nothing else defines it
    old_ids = defaultdict(list)          # old id -> the pages that list it under old_ids
    live_id_of = {}                      # old id -> the live id that replaced it ("<old> -> <live>")

    # the proof rows and the PM answers are data (data.py), not pages. A proofs.md left at the book's root is
    # an old book that has not run convert.py; its table is not read.
    if files.pop("proofs.md", None) is not None:
        shape_bad.append("proofs.md: proofs moved to data/proofs.json; run convert.py")

    for rel, t in files.items():
        code_words.update(re.findall(r"`([a-z][\w-]*\.[a-z][\w-]*)`", t))
        fm = md.front_matter(t)
        pages[rel] = fm
        if not fm:
            shape_bad.append(f"{rel}: no front matter")
            continue
        for k in ("id", "kind", "status"):
            if not fm.get(k):
                shape_bad.append(f"{rel}: front matter has no {k}")
        pid, kind = fm.get("id", ""), fm.get("kind", "")
        if pid:
            defs[pid].append(rel)
        for item in md.as_list(fm.get("old_ids")):
            o, _, live = (p.strip() for p in item.partition("->"))
            old_ids[o].append(rel)
            if live:
                live_id_of[o] = live
        for k in ("who_may", "touches", "writes_fields", "writes_history", "edits_kinds", "features", "feature", "actors",
                  "uses", "started_by"):
            for v in md.as_list(fm.get(k)):
                refs[v].add(rel)
        for k in ("thing", "parent", "held_by"):
            for v in md.as_list(fm.get(k)):
                bare_refs.append((rel, v))
        if kind == "thing":
            folder = os.path.basename(os.path.dirname(rel))
            things[pid] = {"rel": rel, "status": fm.get("status"), "folder": folder, "runs": fm.get("runs") == "yes"}
            if os.path.basename(rel) != "00-about.md" or folder != pid:
                shape_bad.append(f"{rel}: a thing page is <thing>/00-about.md, and its id is the folder name")
        if kind == "action":
            folder = os.path.basename(os.path.dirname(rel))
            name = os.path.splitext(os.path.basename(rel))[0]
            if pid != f"{folder}.{name}":
                shape_bad.append(f"{rel}: action id {pid} is not {folder}.{name}")
            actions[pid] = {"rel": rel, "thing": fm.get("thing"), "verb": fm.get("verb"), "status": fm.get("status"),
                            "who_may": md.as_list(fm.get("who_may")), "touches": md.as_list(fm.get("touches")),
                            "writes_fields": md.as_list(fm.get("writes_fields")),
                            "writes_history": md.as_list(fm.get("writes_history")),
                            "edits_kinds": md.as_list(fm.get("edits_kinds")),
                            "started_from": md.as_list(fm.get("started_from")),
                            "started_by": md.as_list(fm.get("started_by")),
                            "ours": (fm.get("ours") or "").strip(),
                            # the one scope row of a feature page this action belongs to (K78)
                            "feature": (fm.get("feature") or "").strip(),
                            # reads: the things it reads besides its own; undoes: the action it takes back
                            "reads": md.as_list(fm.get("reads")), "has_reads": "reads" in fm,
                            "undoes": "" if (fm.get("undoes") or "").strip() in ("", "none", "[]")
                            else fm["undoes"].strip(),
                            "not_started_from": not_started_from(fm.get("not_started_from"))}

        shape_of_page(rel, t, fm, kind, shape_bad)
        if kind == "journeys":
            journeys_page = rel
            for j in read_journeys(t)[0]:
                journeys.append(j)
                for i in j["also_check"]:
                    refs[i].add(rel)        # a part-way row hung on a step must exist (K03)

        # fenced blocks
        for bkind, store in (("rule", rules), ("example", examples), ("question", questions),
                             ("decision", decisions)):
            for d, off in md.fenced(t, bkind):
                bid = d.get("id", "")
                if bkind != "decision" or bid != pid:   # a decision page's block shares the page id
                    defs[bid].append(rel)
                d["_file"], d["_off"], d["_text"] = rel, off, t
                if bkind == "decision" and bid == pid and not d.get("reference") and fm.get("reference"):
                    d["reference"] = fm["reference"]   # a floor decision may say 'reference:' in its page front matter
                store[bid] = d
                for k, v in d.items():
                    if k.startswith("_") or k in ("id", "sources"):
                        continue
                    for i in ids_in(str(v)):
                        refs[i].add(rel)
                if bkind == "rule":
                    for s in d.get("sources", "").splitlines():
                        s = s.strip()
                        if s:
                            block_sources.append((rel, bid, s))

        # tables
        seen_sections = set()
        for tb in md.tables(t):
            h = tb["header"]
            sec = tb["heading"].get(2, "")
            # a table that only explains the section's own table defines no rows and owes no cells (#275)
            sec_want = (T.get(fm.get("kind"), {}) or {}).get(sec)
            later = sec in seen_sections
            seen_sections.add(sec)
            if later and sec_want and only_explains(h, sec_want):
                for r in tb["rows"]:
                    for k, v in r.items():
                        if k != "_line" and k not in NO_REF_COLS:
                            for i in ids_in(v):
                                refs[i].add(rel)
                continue
            if h == ["alias", "path"]:
                for r in tb["rows"]:
                    p = r["path"].replace("~", HOME)
                    aliases[r["alias"]] = p if os.path.isabs(p) else os.path.normpath(os.path.join(root, p))
                continue
            for line, raw in tb["bad"]:
                # a quote that holds a raw | splits its cell; say so, not only that the count is off (#216)
                why = ": a quoted source holds a | (write it as \\|)" if re.search(r'"[^"|]*(?<!\\)\|[^"]*"', raw) else ""
                blank.append(f"{rel}:{line} row has the wrong number of cells{why}")
            # A table with the wrong header still gives every row the columns its template expects,
            # left blank, so each check reports a blank cell (and K05 the header) instead of crashing.
            want = (T.get(fm.get("kind"), {}) or {}).get(sec)
            want_cols = [c.strip() for c in want.split("|")] if want else []
            for r in tb["rows"]:
                for c in want_cols:
                    r.setdefault(c, "")
                if fm.get("kind") == "feature" and sec == "5. Targets":
                    feature_targets[pid] += [i for i in ids_in(r.get("target", "")) if shape(i) == "target"]
                rid = r.get("id", "") if h[0] == "id" else ""
                if rid and fm.get("kind") == "decision":
                    # a decision page's table tells about rows that live on other pages: it names them. An id no
                    # other page defines stays defined here, as before (decision_ids below), so no check gets stricter
                    decision_ids.append((rid, rel))
                    refs[rid].add(rel)
                    rid = ""
                elif rid:
                    defs[rid].append(rel)
                for k, v in r.items():
                    if k == "_line":
                        continue
                    if v == "" or v.strip() in ("n/a", "n/a:", "-", "none:", "not-written:"):
                        blank.append(f"{rel}:{r['_line']} [{k}]")
                    if k not in NO_REF_COLS:
                        for i in ids_in(v):
                            refs[i].add(rel)
                    if k == "source":
                        src_cells.append((rel, r["_line"], rid, v))
                # the word unknown, never a part of an id like task.edit.r.unknown-owner (#275)
                if any(UNKNOWN_WORD.search(v) for k, v in r.items() if k != "_line") and \
                        not any(re.search(r"(?<![\w.])q\.[a-z]", strip_code(v)) for k, v in r.items() if k != "_line"):
                    unknown_noq.append(f"{rel}:{r['_line']} {rid}")
                if h == NOT_WRITTEN_HEADER:
                    not_written[r["inventory id"].strip()] = dict(r, _file=rel)
                    continue
                if not rid:
                    if h[:2] == ["verb", "action"] and fm.get("kind") == "thing":
                        verb_rows[fm["id"]][r["verb"]].append(r)
                    continue
                s = shape(rid) or ""
                if s == "field":
                    vals = choice_values(r["type"])
                    if vals:
                        r["type"] = "choice"
                        choices[rid] = vals
                    fields[rid] = r
                elif s == "state":
                    (partway_states if sec.startswith("4.") else states)[rid] = r
                elif s == "reach":
                    reach[rid] = r
                elif s == "link":
                    links[rid] = dict(r, _file=rel)
                    bare_refs.append((rel, r.get("to", "")))
                elif s == "condition":
                    conds[rid] = r
                elif s == "history":
                    history.append((rel, r))
                elif s == "keep":
                    keeps.append((rel, r))
                elif s == "conflict":
                    conflicts[rid] = dict(r, _file=rel)
                elif s == "ripple":
                    ripple[rid] = dict(r, _file=rel)
                elif s == "partway":
                    partway[rid] = dict(r, _file=rel)
                elif s == "case":
                    cases[rid] = dict(r, _file=rel)
                elif s == "kind":
                    kinds[rid] = dict(r, _file=rel, _list=fm.get("id"))
                elif s == "control":
                    controls[rid] = dict(r, _file=rel)
                elif s == "screen":
                    screens[rid] = dict(r, _file=rel)
                elif s == "screen-case":
                    screen_cases[rid] = dict(r, _file=rel)
                elif s == "actor":
                    actors[rid] = dict(r, _file=rel)
                elif s == "target":
                    targets[rid] = dict(r, _file=rel)
                elif s == "screen-text":
                    screen_texts[rid] = dict(r, _file=rel)
                elif s == "feature-row" and ".scope." in rid:
                    scope_rows[rid] = dict(r, _file=rel)

    proofs, answers = {}, {}
    for kind, store in (("proofs", proofs), ("answers", answers)):
        try:
            store.update((r["id"], r) for r in data.load(root, kind))
        except data.DataError as e:
            shape_bad.append(f"data/{kind}.json: {e}")
    for pid, r in proofs.items():
        defs[pid].append(PROOFS_DATA)
        for v in r["proves"] + [r["setup"], r["action"], r["expected"]]:
            for i in ids_in(str(v)):
                refs[i].add(PROOFS_DATA)

    for rid, rel in decision_ids:
        if rid not in defs:
            defs[rid].append(rel)

    # change notes: read for their shape only; the ids they add do not exist yet
    changes = load_changes(root)
    for rel, t in changes.items():
        fm = md.front_matter(t)
        if not fm:
            shape_bad.append(f"{rel}: no front matter")
            continue
        for k in ("id", "kind", "status"):
            if not fm.get(k):
                shape_bad.append(f"{rel}: front matter has no {k}")
        if fm.get("kind") != "change":
            shape_bad.append(f"{rel}: a page in changes/ has kind change")
        shape_of_page(rel, t, fm, "change", shape_bad)

    return dict(root=root, files=files, notes=notes, defs=defs, refs=refs, bare_refs=bare_refs, pages=pages,
                things=things, actions=actions, fields=fields, states=states, partway_states=partway_states,
                reach=reach, links=links, conds=conds, verb_rows=verb_rows, history=history, keeps=keeps,
                rules=rules, examples=examples, questions=questions, decisions=decisions, proofs=proofs, answers=answers,
                ripple=ripple, partway=partway, cases=cases, kinds=kinds, controls=controls, screens=screens, screen_cases=screen_cases, choices=choices, actors=actors, conflicts=conflicts,
                targets=targets, feature_targets=feature_targets,
                not_written=not_written, journeys=journeys, journeys_page=journeys_page, screen_texts=screen_texts, scope_rows=scope_rows, code_words=code_words, blank=blank, unknown_noq=unknown_noq, src_cells=src_cells,
                block_sources=block_sources, shape_bad=shape_bad, aliases=aliases, old_ids=old_ids, live_id_of=live_id_of,
                changes=changes)


def front_heading_gaps(B):
    """Front pages whose template headings are missing or out of order (report only)."""
    out = []
    for rel, fm in B["pages"].items():
        want = FRONT_HEADINGS.get(fm.get("id"))
        if fm.get("kind") != "front" or not want:
            continue
        got = [h for h, _ in sections(B["files"][rel])]
        it = iter(got)
        if not all(any(g == w for g in it) for w in want):
            out.append(f"{rel}: headings {got} do not hold {want} in order")
    return out


def thing_parts(rel):
    """Order of a page in the book: README, CHANGES, part-0, part-1 ..., screens, slices, proofs, decisions."""
    top = rel.split(os.sep)[0]
    fixed = {"README.md": (0, 0), "CHANGES.md": (0, 1), "screens": (2, 0), "slices.md": (2, 1),
             "decisions": (2, 3)}
    if top in fixed:
        return fixed[top]
    m = re.match(r"part-(\d+)-", top)
    if m:
        return (1, int(m.group(1)))
    return (3, 0)
