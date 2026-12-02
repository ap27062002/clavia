"""Shared by every plan-tasks script.

It reuses three readers and never reads a book page or a cases file itself:
- write-prd's book reader (parse.py, ids.py, md.py), for the book;
- decide-cases' reader (read_cases, read_change), for cases.md and chg.md;
- scan-gaps' source reader (aliases, quote_found), for inventory.json and code quotes.
It holds the shape of tasks.md, the layers, the UnifyApps Headless agent of each layer and the size sum.
It is also the one home of the rule that picks a proof's test agent (test_agents). hand-to-nebula imports it.
"""
import importlib.util
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
BOOK_SCRIPTS = os.path.join(SKILLS, "write-prd", "book", "scripts")
CASES_COMMON = os.path.join(SKILLS, "decide-cases", "scripts", "common.py")
GAPS_COMMON = os.path.join(SKILLS, "scan-gaps", "scripts", "common.py")
PROVE_COMMON = os.path.join(SKILLS, "prove", "scripts", "common.py")
for need in (BOOK_SCRIPTS, CASES_COMMON, GAPS_COMMON, PROVE_COMMON):
    if not os.path.exists(need):
        sys.exit(f"{need} not found. plan-tasks needs write-prd, decide-cases and scan-gaps beside it.")
sys.path.insert(0, BOOK_SCRIPTS)

import md  # noqa: E402  (write-prd)
from data import DataError  # noqa: E402  (write-prd)
from ids import shape  # noqa: E402  (write-prd)
from parse import SRC, ids_in, parse, sections  # noqa: E402,F401  (write-prd)

_spec = importlib.util.spec_from_file_location("decide_cases_common", CASES_COMMON)
cases_reader = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cases_reader)
read_cases = cases_reader.read_cases      # cases.md -> {rows{id: row}, questions{id: block}, ...}
SIZE_CHECK_ITEMS = 3     # more build items than this always gets a fresh size check


def size_check_reasons(slice_dir, T, case_rows=None):
    """Why this plan needs a fresh size checker, or [] when it needs none. Work follows risk (2 December 2026):
    a slice with risk (decide-cases risk_of: a door word or screen in chg.md, a door gap row, a one-way, screen or
    delete row), or more
    than SIZE_CHECK_ITEMS build items. A light slice of 1 to 3 build items is checked by script alone."""
    why = list(cases_reader.risk_of(slice_dir, case_rows))
    items = len(T.get("items", []))
    if items > SIZE_CHECK_ITEMS:
        why.append(f"{items} build items, more than {SIZE_CHECK_ITEMS}")
    return why


read_change = cases_reader.read_change    # chg.md -> {added, changed, removed, ...}

_spec = importlib.util.spec_from_file_location("scan_gaps_common", GAPS_COMMON)
gaps_reader = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(gaps_reader)
source_aliases = gaps_reader.aliases      # (inventory, [book], inventory folder) -> {alias: folder}
quote_found = gaps_reader.quote_found     # (source, aliases) -> None, or why the quote is not in its file

_spec = importlib.util.spec_from_file_location("prove_common", PROVE_COMMON)
prove_reader = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(prove_reader)
readings = prove_reader.readings          # slice dir -> {ev id: evidence block}: the line's one record of a reading
slice_proofs = prove_reader.slice_proofs  # (B, book, slice dir) -> the agreed book rows of the slice, drafts, rules with no row
split_list = prove_reader.split_list

# A figure that drops or shrinks work (a "none:" scale, a limit left out, a row with no build) names the reading
# it came from. The reading says what it counted. A cost is set by what an operation reads, not what it answers
# with, and a parent step's total holds its children's time.
FIGURE = re.compile(r"(?<![\w.:/-])\d[\d,]*(?:\.\d+)?(?![\w.:/-])")
READING_ID = re.compile(r"\bev\.[a-z0-9][a-z0-9-]*\.\d+\b")
ANSWER_COUNT = re.compile(r"\b(?:returned|returns|matching|matches|matched|results?|found|answered)\b", re.I)
OVERHEAD = re.compile(r"\b(?:overhead|fixed cost|own cost|own time)\b", re.I)
OWN_TIME = re.compile(r"\bown (?:time|cost)\b", re.I)

# ---------------------------------------------------------------- words

# the row shapes that are work: each one needs a task
ROW_SHAPES = {"rule", "ripple", "partway", "field", "link", "state", "condition", "history", "keep",
              "case", "screen-text", "reach"}
BUILD_LAYERS = ["object", "automation", "ai agent", "page"]
LAYERS = BUILD_LAYERS + ["data move", "test"]
# side, by layer (LINE.md, S5 tasks.md): backend, frontend, test or move, never two.
# A data move has its own side: S6 builds the one-off but never runs it; only S7 runs it (e2e2.21).
SIDE = {"object": "backend", "automation": "backend", "ai agent": "backend", "data move": "move",
        "page": "frontend", "test": "test"}
# The one home of the entity kinds and the UnifyApps Headless agent that builds each one
# (UnifyApps Headless's ua-change/references/task-kinds.md). hand-to-nebula imports it, so its briefs go to the
# same agent. The object layer is what fde-agent sets up for the rest to use: objects, environment values,
# APIs, connectors, people and roles. The ai agent layer is an AI agent (its instructions, tools, model,
# knowledge) and the datasets, metrics and experiments that grade it.
AGENT_OF_KIND = {"object": "ua:fde-agent", "record": "ua:fde-agent", "env-variable": "ua:fde-agent",
                 "api": "ua:fde-agent", "connector": "ua:fde-agent", "governance": "ua:fde-agent",
                 "automation": "ua:automation-agent",
                 "ai-agent": "ua:agent-builder", "dataset": "ua:agent-builder", "metric": "ua:agent-builder",
                 "experiment": "ua:agent-builder",
                 "code-app": "ua:code-app-agent", "app": "ua:app-agent", "page": "ua:app-agent",
                 "test": "ua:test-author-agent"}
# entity kinds each layer may use
KINDS = {"object": ["object", "env-variable", "api", "connector", "governance"], "automation": ["automation"],
         "ai agent": ["ai-agent", "dataset", "metric", "experiment"], "page": ["code-app", "app", "page"],
         "data move": ["record", "automation"], "test": ["test"]}


def kinds_note():
    """The note start.py writes into tasks.md: each layer, its side, and each entity kind it may use with that
    kind's agent, made from SIDE, KINDS and AGENT_OF_KIND. No page types these pairs by hand (#240)."""
    lines = ["<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind",
             "     and agent come from one line here: <layer> (<side>): <kind> <agent>, ..."]
    for layer in LAYERS:
        pairs = ("test: the agent \"Which agent runs a test\" in SKILL.md picks" if layer == "test" else
                 ", ".join(f"{k} {AGENT_OF_KIND[k]}" for k in KINDS[layer]))
        lines.append(f"     {layer} ({SIDE[layer]}): {pairs}")
    return "\n".join(lines + ["-->"])
# Which agent runs a proof's test (test_agents below). This is the one home of the rule.
# hand-to-nebula imports it. The UI test author drives the screen; the automation agent does a test run.
SCREEN_TEST_AGENT = "ua:test-author-agent"
BACKEND_TEST_AGENT = "ua:automation-agent"
ORACLE_PARTS = ["screen", "stored", "api", "run"]
# the oracle parts only a backend test run can read: the store, a backend call, a run
BACKEND_PARTS = {"stored", "api", "run"}
# words in a proof's setup or action that only a backend test run can make happen
BACKEND_SETUP_WORDS = re.compile(
    r"(?i)\b(engine|timer|worker|schedule|cast|queue|backfill|test run|direct call|"
    r"straight to the store|straight on the backend|on the backend|written straight)\b")
AGENTS = {layer: sorted({AGENT_OF_KIND[k] for k in kinds}) for layer, kinds in KINDS.items()}
AGENTS["test"] = sorted({SCREEN_TEST_AGENT, BACKEND_TEST_AGENT})
DEPTHS = ["small", "medium", "full"]
# most rows one build task may name, by feature depth. Deeper means each case gets its own task.
CAP = {"small": 8, "medium": 5, "full": 3}

TASK_ID = re.compile(r"^task:[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
Q_ID = re.compile(r"^q\.[a-z][a-z0-9]*(?:-[a-z0-9]+)*$")
TASKS_HEADINGS = ["1. Size", "2. Build items", "3. Tasks", "4. Rows that need no build", "5. Read limits",
                  "6. Notes for the person"]
SIZE_HEADER = ["measure", "value", "source"]
ITEM_HEADER = ["entity", "layer", "why it is touched", "source", "inventory id"]
# the first 7 columns are the line's shape (LINE.md); the last 4 are plan-tasks' own
TASK_HEADER = ["id", "task", "side", "entity", "rows", "proofs", "needs", "layer", "agent", "scale", "waits on"]
NOBUILD_HEADER = ["row", "why no build", "source", "input that makes it run", "test task"]
LIMIT_HEADER = ["limit", "where", "reads", "handled by"]
SIZE_MEASURES = ["feature", "depth", "rows to cover", "rows that need no build", "rows to build",
                 "proofs", "build items", "layers", "data moves",
                 "rows per task at most", "range", "first range"]
REVIEW_VERDICTS = ["pass", "send-back"]
# a task cell that says it makes a new helper; it must name the search it ran for one that exists
MAKES_HELPER = re.compile(r"(?i)\b(?:new|adds?|makes?|writes?|creates?)\s+(?:an?\s+)?(?:new\s+)?(?:shared\s+)?"
                          r"(?:helper|function|util\w*|hook|component)s?\b")
SEARCHED = re.compile(r"(?i)\bsearched:\s*\S.*?\s+in\s+\S")
# a code app task cell that names the search it ran for every caller of the code it changes (#287)
CALLERS = re.compile(r"(?i)\bcallers:\s*\S.*?\s+in\s+\S")


def names_writer(cell, writer_id):
    """True when a task cell says 'writers: <writer id> no change, <why>', with a why: the planner checked that
    writer and says why it needs no task (#287). A bare mention of the id is not that check."""
    return bool(re.search(rf"(?i)\bwriters:\s*{re.escape(writer_id)}\s+no change,\s*[^\s;|]", cell or ""))
# numbers in a rule sentence that say a read stops: "reads at most 500", "the first 200"
RULE_LIMIT = re.compile(r"(?i)\b(?:at most|only|first|up to)\s+(?:the\s+)?(?:first\s+)?(\d{1,3}(?:,\d{3})*|\d{2,6})\b")


def blank(v):
    v = (v or "").strip().lower()
    return v in ("", "-", "n/a", "tbd", "todo", "unknown") or v.startswith("tbd") or v.startswith("todo")


def cell_list(v):
    """'a, b; c' -> ['a', 'b', 'c']. 'none' or 'none: ...' -> []."""
    v = (v or "").replace("`", "").strip()
    if not v or v.lower() == "none" or v.lower().startswith("none:"):
        return []
    return [x.strip() for x in re.split(r"[,;]", v) if x.strip()]


def number(v):
    """'500' or '1,000' -> 500 / 1000. None when the cell is not a number."""
    m = re.match(r"^\s*(\d{1,3}(?:,\d{3})+|\d+)\b", v or "")
    return int(m.group(1).replace(",", "")) if m else None


def range_of(v):
    """'11 to 20' -> (11, 20)."""
    m = re.match(r"^\s*(\d+)\s+to\s+(\d+)\s*$", v or "")
    return (int(m.group(1)), int(m.group(2))) if m else None


def read(path):
    with open(path) as fh:
        return fh.read()


def load_json(path):
    with open(path) as fh:
        return json.load(fh)


def save_json(path, data):
    with open(path, "w") as fh:
        json.dump(data, fh, indent=1)
        fh.write("\n")


# ---------------------------------------------------------------- inputs from the steps before

def unquoted(v):
    """A quoted book cell back to its text. hand-to-nebula and release-to-test import it."""
    v = (v or "").strip()
    return v[1:-1] if len(v) >= 2 and v[0] == v[-1] == '"' else v


def proof_rows(S):
    """({proof id: [the ids its proves names]}, {proof id: {"oracle", "setup", "action"}}) from slice_proofs.
    The tests dict holds the cells that pick the test agent, with the quotes off."""
    proofs = {pid: split_list(r.get("proves")) for pid, r in S["proofs"].items()}
    tests = {pid: {k: unquoted(r.get(k)).replace("`", "") for k in ("oracle", "setup", "action")}
             for pid, r in S["proofs"].items()}
    return proofs, tests


def proof_stops(B, S, feature="the feature"):
    """(stops, waiting) from slice_proofs: the lines that stop a step, and the rules that wait on an open question.
    A row still draft stops it; so does a rule with no agreed row. A rule with status unknown has no row until
    its question is answered, so it waits and blocks nothing. A rule whose row the proofs step does not write for
    the slice now (slice_proofs' "not_needed") is in neither list: it stops nothing. Each stop names the feature
    whose proofs step writes the row (slice_proofs' "feature_of"), not the slice's (#239)."""
    step = S.get("feature_of", {})

    def run_step(i):
        """What to do for one row or rule: run its feature's proofs step, or give a rule with no feature a home."""
        home = step.get(i, feature)
        return f"run the proofs step for {home}" if home else prove_reader.NO_HOME

    stops = [f"{pid}: {S['stale'].get(pid, 'still draft')}; {run_step(pid)}" for pid in S["draft"]]
    waiting = []
    for rule in S["no_proof"]:
        d = B["rules"].get(rule) or {}
        if (d.get("status") or "").strip() == "unknown":
            waiting.append(f"{rule}: waiting on {', '.join(md.as_list(d.get('questions'))) or 'an open question'}")
        else:
            stops.append(f"{rule}: no agreed row; {run_step(rule)}")
    return stops, waiting


def oracle_parts(cell):
    """'api, stored, screen' -> ['api', 'stored', 'screen']. The cell is split on commas."""
    return [p.strip().lower() for p in (cell or "").replace("`", "").split(",") if p.strip()]


def test_agents(oracle="", setup="", action=""):
    """The agents a proof's test needs, as a list. The rule, in three lines:
    1. Only a screen part, and a setup a person can make on the screen: the UI test author.
    2. A stored, api or run part, or a setup or action that needs the engine, a timer or a worker:
       the automation agent, as a test run.
    3. Both: two test tasks, one per agent, each naming the proof. Or one automation agent task,
       when the screen part only reads a value the API also returns.
    A proof with no oracle counts as a screen proof."""
    parts = oracle_parts(oracle)
    backend = bool(set(parts) & BACKEND_PARTS) or bool(BACKEND_SETUP_WORDS.search(f"{setup} {action}"))
    screen = "screen" in parts or not parts
    return ([BACKEND_TEST_AGENT] if backend else []) + ([SCREEN_TEST_AGENT] if screen else [])


def change_decisions(slice_dir):
    """The decision ids chg.md names under 'decisions:' (LINE.md, S1 chg.md)."""
    p = os.path.join(slice_dir, "chg.md")
    for d, _ in md.fenced(read(p), "change"):
        return md.as_list(d.get("decisions"))
    return []


def slice_decisions(B, cases, chg, named=()):
    """Decisions in the book that chg.md names, or that answer a question of this slice,
    or that change one of its rows."""
    qs = set(cases["questions"]) | {q for r in cases["rows"].values() for q in cell_list(r.get("question"))}
    ids = set(cases["rows"]) | set(chg["added"] + chg["changed"] + chg["removed"])
    out = {}
    for did, d in B["decisions"].items():
        answers, changes = set(md.as_list(d.get("answers"))), set(md.as_list(d.get("changes")))
        if did in named or answers & qs or changes & ids:
            out[did] = d
    return out


def rows_to_cover(B, book, slice_dir):
    """{row id: where it came from}. The rows the tasks must cover, and the slice's proofs (the agreed rows of
    <book>/data/proofs.json, through prove's slice_proofs), counted by script."""
    cases = read_cases(os.path.join(slice_dir, "cases.md"))
    chg = read_change(os.path.join(slice_dir, "chg.md"))
    rows = {}
    for rid in cases["order"]:
        rows[rid] = "cases.md"
    for key in ("added", "changed", "removed"):
        for rid in chg[key]:
            if shape(rid) in ROW_SHAPES:
                rows.setdefault(rid, f"chg.md {key}")
    named = change_decisions(slice_dir)
    decs = slice_decisions(B, cases, chg, named)
    qs = set(cases["questions"]) | {q for r in cases["rows"].values() for q in cell_list(r.get("question"))}
    sid = os.path.basename(os.path.abspath(slice_dir).rstrip(os.sep))
    for did, d in decs.items():
        # a decision of this slice (its slice: key, or one that answers its question) brings all the rows it changes.
        # A book decision that only shares a row brings none of its other rows (e2e2.22: 10 report rows came in), and
        # nor does an older slice's decision chg.md names because the change reuses it (#239). An old decision with
        # no slice: key counts as the slice's own when chg.md names it.
        home = (d.get("slice") or "").strip()
        own = home == sid or (not home and did in named) or set(md.as_list(d.get("answers"))) & qs
        for rid in md.as_list(d.get("changes")):
            if shape(rid) in ROW_SHAPES and (own or rid in rows):
                rows.setdefault(rid, did)
    try:
        S = slice_proofs(B, book, slice_dir)
    except DataError as e:
        # data.py refuses a proof row it cannot read, such as a check that is not screen, stored, api or run.
        # P04 caught that oracle word on the old page, so P04 still names the stop.
        sys.exit(f"P04 block 1 the book's data is refused; fix the file it names first: {e}")
    proofs, tests = proof_rows(S)
    missing = [d for d in named if d not in B["decisions"]]
    return {"rows": rows, "proofs": proofs, "tests": tests, "slice_proofs": S,
            "cases": cases, "chg": chg, "decisions": decs, "missing_decisions": missing}


def read_limits(slice_dir):
    """limits.md (decide-cases find_limits.py): [(number, 'alias:path:line', reads)]."""
    p = os.path.join(slice_dir, "limits.md")
    out = []
    if not os.path.exists(p):
        return None
    for tb in md.tables(read(p)):
        if tb["header"][:4] != ["file", "line", "number", "reads"]:
            continue
        for r in tb["rows"]:
            n = number(r["number"])
            if n is not None:
                out.append((n, f"{r['file']}:{r['line']}", r["reads"]))
    return out


def rule_limits(B, rows):
    """Numbers in the sentences of covered rules that say a read stops: [(number, rule id)]."""
    out = []
    for rid in rows:
        d = B["rules"].get(rid)
        if not d:
            continue
        text = d.get("_text", "")
        m = re.search(r"^#### " + re.escape(rid) + r"(.*?)\n```rule", text, re.S | re.M)
        sentence = m.group(1) if m else ""
        for n in RULE_LIMIT.findall(sentence):
            v = int(n.replace(",", ""))
            if v >= 50 and (v, rid) not in out:
                out.append((v, rid))
    return out


def inventory_path(slice_dir, given=None):
    """<work>/inventory.json: a slice folder is <work>/slices/<slice-id>."""
    return given or os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(slice_dir))), "inventory.json")


def ids_of_kind(inv, kind):
    """The inventory ids a section 2 entity of this kind may name. A page or app names a screen or one of
    its controls; a code app names the alias of its code root."""
    if kind in ("object", "record"):
        return {r["id"] for r in inv.get("things", []) if r.get("id")}
    if kind == "automation":
        return {r["id"] for r in inv.get("automations", []) if r.get("id")}
    if kind in ("page", "app"):
        controls = {r["id"] for r in inv.get("screen_controls", []) if r.get("id")}
        return controls | {".".join(c.split(".")[:2]) for c in controls}
    if kind == "code-app":
        return {s["alias"] for s in inv.get("sources", []) if s.get("alias")}
    # the code reader does not list this kind (an AI agent, an environment value, ...): the item's saved file
    # in the backend copy is the proof it exists, so P06 looks for the id in the source's path (names_saved_file)
    return None


def names_saved_file(source, iid):
    """True when the source's path has a part that is the item's id: a folder named <id>, or the saved file
    <id>_<version>.json (the name a tenant read writes). A piece of a part is not enough: id 'ai' is not in
    entities/ai_agent/agt-helper_3.json."""
    m = SRC.fullmatch((source or "").strip())
    whole = re.compile(re.escape(iid) + r"(?:_\d+)?(?:\.[A-Za-z]+)?")
    return bool(m and iid) and any(whole.fullmatch(part) for part in m.group("path").split("/"))


def writers_of(inv, thing_id):
    """{automation id: name} of every automation the inventory says writes the table of this thing (#287).
    A change to the thing reaches each one: a new field it must fill, a key it must keep."""
    table = next((r.get("table") for r in inv.get("things", []) if r.get("id") == thing_id), None)
    if not table:
        return {}
    return {a["id"]: a.get("name", a["id"]) for a in inv.get("automations", [])
            if a.get("id") and table in (a.get("writes") or [])}


def names_of_kind(inv, kind):
    """{name: inventory id} of the items of this kind the inventory lists by name. Only automations have names."""
    if kind == "automation":
        return {r["name"]: r["id"] for r in inv.get("automations", []) if r.get("name") and r.get("id")}
    return {}


# ---------------------------------------------------------------- features.md

def feature_depth(book, feature):
    """(depth, how): depth from features.md, or the proposed depth when the person has not chosen.
    depth is None when neither exists."""
    p = os.path.join(book, "part-0-front", "features.md")
    if not os.path.exists(p):
        return None, "no features.md", None
    for tb in md.tables(read(p)):
        if not tb["header"] or tb["header"][0] != "feature":
            continue
        for r in tb["rows"]:
            if r["feature"].strip() != feature:
                continue
            d = r.get("depth", "").strip().lower()
            first = d.split()[0] if d else ""
            why = r.get("why this depth", "").strip().lower()
            if first in DEPTHS:
                # "full (default ...)" in the depth or the why cell is a default the person has not chosen
                if "(default" in d or re.match(r"^(small|medium|full)\s*\(default", why):
                    return first, "proposed", r.get("part", "").strip()
                return first, "chosen", r.get("part", "").strip()
            m = re.match(r"^proposed (small|medium|full)\b", why)
            if m:
                return m.group(1), "proposed", r.get("part", "").strip()
            return None, "open, with no proposal", r.get("part", "").strip()
    return None, "not in features.md", None


# ---------------------------------------------------------------- tasks.md

def read_tasks(path):
    t = read(path)
    secs = sections(t)
    out = {"fm": md.front_matter(t), "headings": [h for h, _ in secs], "size": {}, "items": [], "tasks": [],
           "nobuild": [], "limits": [], "bad": [], "none": set()}
    want = {"1. Size": (SIZE_HEADER, "size"), "2. Build items": (ITEM_HEADER, "items"),
            "3. Tasks": (TASK_HEADER, "tasks"), "4. Rows that need no build": (NOBUILD_HEADER, "nobuild"),
            "5. Read limits": (LIMIT_HEADER, "limits")}
    for h, body in secs:
        if re.search(r"^None: \S", body, re.M):
            out["none"].add(h)
        if h not in want:
            continue
        header, key = want[h]
        for tb in md.tables(body):
            if tb["header"] != header:
                out["bad"].append(f"[{h}] header is not '{' | '.join(header)}'")
                continue
            for line, _raw in tb["bad"]:
                out["bad"].append(f"[{h}] line {line}: wrong number of cells")
            for r in tb["rows"]:
                r = {k: (v.replace("`", "").strip() if isinstance(v, str) else v) for k, v in r.items()}
                if key == "size":
                    out["size"][r["measure"].lower()] = r
                else:
                    out[key].append(r)
    return out


def size_value(T, measure):
    return (T["size"].get(measure) or {}).get("value", "").strip()


def expected_range(depth, rows_build, items, layers, moves, proofs, two_agent_proofs=0):
    """The size sum. Every input is a count of things a planner cannot cut smaller.

    build tasks: at least one per build item, and at least rows_build / cap; at most one per row per layer.
    data moves:  one task each.
    proofs:      one test task each. A proof that needs both test agents may have two: the high end counts two.
                 Rows that need no build ride on these tests (re-checks).
    """
    cap = CAP[depth]
    build_low = max(items, math.ceil(rows_build / cap)) if rows_build or items else 0
    build_high = max(items, rows_build * max(layers, 1))
    return build_low + moves + proofs, build_high + moves + proofs + two_agent_proofs


def counts_from_tasks(T, rows_total):
    """The counts the size table must show, from sections 2 and 4 and the rows to cover.
    Only sections 1, 2 and 4 are needed, so the size is known before any task is listed."""
    build_items = [i for i in T["items"] if i["layer"] in BUILD_LAYERS]
    moves = [i for i in T["items"] if i["layer"] == "data move"]
    layers = sorted({i["layer"] for i in build_items})
    nobuild = len({r["row"] for r in T["nobuild"]})
    return {"build items": len(build_items), "data moves": len(moves), "layers": len(layers),
            "layer names": layers, "rows to cover": rows_total, "rows that need no build": nobuild,
            "rows to build": rows_total - nobuild}


def size_from(T, R, book):
    """Everything the size table must say, worked out by script. Returns (dict, list of faults)."""
    faults = []
    c = counts_from_tasks(T, len(R["rows"]))
    c["proofs"] = len(R["proofs"])
    feature = size_value(T, "feature")
    depth, how, part = feature_depth(book, feature)
    c.update({"feature": feature, "depth": depth, "depth how": how, "feature part": part})
    if depth is None:
        faults.append(f"feature '{feature}': depth {how}; ask the person how deep to build first")
        return c, faults
    c["rows per task at most"] = CAP[depth]
    two = sum(1 for p in R["proofs"] if len(test_agents(**R["tests"].get(p, {}))) == 2)
    c["range"] = expected_range(depth, c["rows to build"], c["build items"], c["layers"], c["data moves"],
                                c["proofs"], two)
    return c, faults


def entity_kind(entity):
    """'automation: Stream CRUD' -> 'automation'. '' when the cell is not '<kind>: <name>'."""
    m = re.match(r"^\s*([a-z-]+)\s*:\s*\S", entity or "")
    return m.group(1) if m else ""


def slice_slug(slice_dir):
    name = os.path.basename(os.path.abspath(slice_dir).rstrip(os.sep))
    return name[len("slice."):] if name.startswith("slice.") else name
