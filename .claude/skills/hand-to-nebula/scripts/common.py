"""Shared by draft.py and check.py.

It reads the four inputs of hand-to-nebula: the book (through write-prd's reader),
tasks.md, proofs.md and the slice's change note. It also holds the UnifyApps Headless facts:
which agent builds which kind, which side each agent is on, and which reads each
agent may use for its read-back.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
# write-prd lives beside this skill. Its parse.py reads a book; we reuse it.
BOOK_SCRIPTS = os.path.join(os.path.dirname(SKILL), "write-prd", "book", "scripts")
if not os.path.isdir(BOOK_SCRIPTS):
    sys.exit(f"write-prd not found at {BOOK_SCRIPTS}. hand-to-nebula needs it beside this skill.")
sys.path.insert(0, BOOK_SCRIPTS)

import importlib.util  # noqa: E402
import md  # noqa: E402  (write-prd)
from ids import action_of, shape  # noqa: E402,F401  (write-prd)
from parse import SRC, parse  # noqa: E402,F401  (write-prd)

# The rule that picks a proof's test agent has one home: plan-tasks' scripts/common.py (LINE.md, lessons 2 and 3).
# Both skills call a file common.py, so it is loaded by its path under another name, never put first on sys.path.
PLAN_COMMON = os.path.join(os.path.dirname(SKILL), "plan-tasks", "scripts", "common.py")
if not os.path.exists(PLAN_COMMON):
    sys.exit(f"plan-tasks not found at {PLAN_COMMON}. hand-to-nebula needs it beside this skill.")
_spec = importlib.util.spec_from_file_location("plan_tasks_common", PLAN_COMMON)
plan_tasks = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(plan_tasks)
test_agents = plan_tasks.test_agents            # (oracle, setup, action) -> the test agent or agents
read_proof_tests = plan_tasks.read_proof_tests  # proofs.md -> {proof id: {oracle, setup, action}}
SCREEN_TEST_AGENT = plan_tasks.SCREEN_TEST_AGENT
BACKEND_TEST_AGENT = plan_tasks.BACKEND_TEST_AGENT
BACKEND_PARTS = plan_tasks.BACKEND_PARTS
BACKEND_SETUP_WORDS = plan_tasks.BACKEND_SETUP_WORDS

# ---------------------------------------------------------------- UnifyApps Headless facts
# From the UnifyApps Headless plugin (3.57.0): skills/ua-change/references/task-kinds.md.
# Entity kind in tasks.md -> (UnifyApps Headless agent, the UnifyApps Headless task kind it gets by default).
AGENT_FOR_ENTITY = {
    "object": ("ua:fde-agent", "object"),
    "record": ("ua:fde-agent", "record"),
    "env-variable": ("ua:fde-agent", "env-variable"),
    "api": ("ua:fde-agent", "api"),
    "connector": ("ua:fde-agent", "connector"),
    "governance": ("ua:fde-agent", "governance"),
    "automation": ("ua:automation-agent", "automation"),
    "ai-agent": ("ua:agent-builder", "ai-agent"),
    "dataset": ("ua:agent-builder", "dataset"),
    "metric": ("ua:agent-builder", "metric"),
    "experiment": ("ua:agent-builder", "experiment"),
    "code-app": ("ua:code-app-agent", "code-app"),
    "app": ("ua:app-agent", "app"),
    "page": ("ua:app-agent", "page-bind"),
    "test": ("ua:test-author-agent", "test-scenario"),
}
# Every UnifyApps Headless task kind each agent may get in a hand-to-nebula brief.
KINDS_OF_AGENT = {
    "ua:fde-agent": {"object", "record", "env-variable", "api", "connector", "governance"},
    "ua:automation-agent": {"automation", "automation-shell", "test-run"},
    "ua:agent-builder": {"ai-agent", "dataset", "metric", "experiment"},
    "ua:code-app-agent": {"code-app"},
    "ua:app-agent": {"app", "page-layout", "page-bind"},
    "ua:page-reviewer": {"page-review"},
    "ua:test-author-agent": {"test-scenario"},
}
# Releases are not built here. release-to-test (S7) owns them.
RELEASE_KINDS = {"deploy", "publish", "code-publish"}
SIDE_OF_AGENT = {
    "ua:fde-agent": "backend",
    "ua:automation-agent": "backend",
    "ua:agent-builder": "backend",
    "ua:code-app-agent": "frontend",
    "ua:app-agent": "frontend",
    "ua:page-reviewer": "frontend",
    "ua:test-author-agent": "test",
}
SIDES = {"backend", "frontend", "test", "move"}
# A data move task (side move, LINE.md) is built here as a one-off that is never run: release-to-test (S7) runs it
# after the person's answer. fde-agent builds a record fix, automation-agent a one-off automation.
MOVE_AGENTS = {"ua:fde-agent", "ua:automation-agent"}
# words in a read-back that say rows were changed: a move brief must not run its move (e2e2.21)
RAN_WORDS = re.compile(r"\b(?:moved|rewrote|rewritten|updated|deleted|changed)\s+[\d,]+\s+(?:rows|records)\b", re.I)
# The UnifyApps Headless task kind of each test agent's brief. Which agent a test goes to is plan-tasks' test_agents.
TEST_KIND_OF_AGENT = {SCREEN_TEST_AGENT: "test-scenario", BACKEND_TEST_AGENT: "test-run"}
# The sides each agent may take a brief for. The automation agent also runs test briefs.
SIDES_OF_AGENT = {ag: {side} for ag, side in SIDE_OF_AGENT.items()}
SIDES_OF_AGENT["ua:automation-agent"] = {"backend", "test", "move"}
SIDES_OF_AGENT["ua:fde-agent"] = {"backend", "move"}
# The reads each agent can make for its read-back (task-kinds.md, "The read that proves each fact").
# A builder calls only its own tools, so a read-back that names another agent's read cannot happen.
READS_OF_AGENT = {
    "ua:fde-agent": {"get_objects", "get_records", "get_api_group", "get_api", "get_client",
                         "get_access_profile", "get_policy", "call_api", "get_env_variables", "get_connector",
                         "get_connector_action", "get_connector_trigger", "get_connector_authentication",
                         "get_user_details", "get_team_details", "get_role_details", "list_connections",
                         "get_connection_schema"},
    "ua:automation-agent": {"describe_callable_workflow", "open_workflow", "search_workflows",
                                "trigger_workflow_run", "inspect_workflow_run", "get_objects", "get_records"},
    "ua:agent-builder": {"get_agent", "get_knowledge_sets", "get_knowledge", "check_knowledge_status",
                             "send_test_messages", "get_dataset", "list_dataset_items", "get_metric_details",
                             "test_metric", "get_experiment_details", "check_experiment_readiness",
                             "experiment_scorecard"},
    "ua:code-app-agent": {"get_code_app", "get_branch_codebase", "push_code_patch", "get_code_app_settings",
                              "list_code_app_versions", "compare_code_versions"},
    "ua:app-agent": {"get_blocks", "get_page_outlines", "get_data_sources", "get_page_paths", "get_navigation",
                         "get_app_overview", "list_interface_versions", "page-shot", "get_objects", "get_records"},
    "ua:page-reviewer": {"shots"},
    "ua:test-author-agent": {"deliver_steps", "get_element"},
}
# Reads that only show a test case was saved (deliver_steps is a write) or one locator: never a pass,
# a stored row, an api reply or a run (e2e2.34). A read-back made only of these may not say the proof passed.
SAVE_ONLY_READS = {"deliver_steps", "get_element"}
PASS_WORDS = re.compile(r"\b(?:pass(?:es|ed)?|green|succeed(?:s|ed)?|proves?|proven)\b", re.I)
# A blocking brief-review finding is closed by a reviewer ("fixed"), by the writer when no round 2 runs
# ("fixed by writer: <brief, row, what changed>"), or by sending it back ("sent to <step>: <why>").
REVIEW_CLOSED = re.compile(r"^(?:fixed|fixed by writer: \S.*|sent to [a-z-]+: \S.*)$")
# Every brief answers each of these, with a line for this build or "n/a: <reason>".
CARES = ["read-limit", "paging", "tree-read", "lock", "history-name", "hidden-json-link"]
CARE_WORDS = {
    "read-limit": "a read that stops at a fixed number of rows (200, 500, 1000)",
    "paging": "a list the screen or an automation must page through",
    "tree-read": "a list shown as a tree (folders, nested assets)",
    "lock": "two writes at the same moment, a timer firing twice, a row written back whole",
    "history-name": "a history row that must keep the name, not only the id, so it reads after a delete",
    "hidden-json-link": "an id stored inside JSON (filters, steps, rules) with no reference field",
}
EXTRA_CARES = {"part-way", "outside-send", "version", "mirror-file", "permission", "privacy", "contract"}

BRIEF_SECTIONS = ["What to build", "How to think about it", "What to take care of", "What not to touch",
                  "Proofs it must pass", "Read-back evidence to return"]
TABLE_OF = {
    "What to build": ["task", "nebula kind", "entity", "done when"],
    "How to think about it": ["id", "role", "text in the book", "what it means for this build"],
    "What to take care of": ["care", "for this build", "source"],
    "Proofs it must pass": ["proof", "locked result"],
    "Read-back evidence to return": ["task", "read with", "the read-back must show"],
}
ORDER_HEADER = ["wave", "brief", "agent", "side", "tasks", "waits on"]
MAP_HEADER = ["task", "side", "brief"]
# One list per slice or batch of what is known to go wrong before the briefs are split. Every brief
# carries every row, so a builder whose files were not thought to have it still runs the search.
HAZARD_HEADER = ["id", "hazard", "search"]
# <work>/tool-limits.md: one lasting list of what a tool we do not own answers wrongly or leaves out (#9).
# It sits beside the slice folders, not in one run's notes, so the next brief that uses the tool carries it.
LIMIT_HEADER = ["id", "tool", "wrong answer", "date", "do instead"]
LIMITS_FILE = "tool-limits.md"
BRIEF_KEYS = ["id", "agent", "side", "wave", "tasks", "proofs", "waits_on"]
PLACEHOLDER = re.compile(r"<fill\b|\bTBD\b|\bTODO\b")
KEEP_AS_IS = "keep as is"


# ---------------------------------------------------------------- small helpers
def norm(v):
    """Text for comparing a quote with its home: no bold, no backticks, one space, lower case."""
    v = (v or "").replace("**", "").replace("`", "").replace("\\|", "|")
    return re.sub(r"\s+", " ", v).strip().lower()


def cell(v):
    """Text safe inside a pipe table."""
    return re.sub(r"\s+", " ", (v or "")).strip().replace("|", "\\|")


def id_list(v):
    """A cell or key that holds ids: '[a, b]', 'a, b', 'none', 'nothing'."""
    v = (v or "").strip().strip("`")
    if v.startswith("[") and v.endswith("]"):
        v = v[1:-1]
    out = [x.strip().strip("`").strip() for x in re.split(r"[,\s]+", v) if x.strip()]
    return [x for x in out if x.lower() not in ("none", "nothing", "-", "n/a")]


def read(path):
    with open(path) as fh:
        return fh.read()


def is_na(v):
    return bool(re.match(r"^n/a: \S", (v or "").strip()))


# ---------------------------------------------------------------- the book
class BookText:
    """Every id the book defines, and the text a brief must quote for it."""

    def __init__(self, book_dir, change_path=None, cases_path=None):
        self.B = parse(book_dir)
        self.defs = set(self.B["defs"]) | set(self.B["old_ids"])
        self.text = {}
        self.status = {}
        self.action_rows = {}  # action id -> its ripple and part-way row ids
        for rid, d in self.B["rules"].items():
            before = d["_text"][: d["_off"]].rstrip().splitlines()
            self.text[rid] = next((ln for ln in reversed(before) if ln.strip()), "").strip()
            self.status[rid] = d.get("status", "")
        for rel, t in self.B["files"].items():
            for tb in md.tables(t):
                if tb["header"][:1] != ["id"]:
                    continue
                for r in tb["rows"]:
                    rid = r.get("id", "")
                    if rid and rid not in self.text:
                        self.text[rid] = row_text(r)
                        self.status[rid] = r.get("status", "")
        for store in ("ripple", "partway"):
            for rid in self.B[store]:
                self.action_rows.setdefault(rid.split("~")[0], []).append(rid)
        self.change_ids = set()
        if change_path and os.path.exists(change_path):
            self.read_change(read(change_path))
        self.cases_ids = set()
        if cases_path and os.path.exists(cases_path):
            self.read_cases(read(cases_path))

    def read_cases(self, t):
        """Ids that only cases.md defines (decide-cases, S2): other rows '<action>.k.<case>' and
        history rows '<action>~<history id>'. Their text is the case's 'answer: reason'.
        A book or change note id keeps its own text. A change note id with no text (only listed under
        added:) takes the case's text."""
        for tb in md.tables(t):
            if tb["header"][:2] != ["id", "row kind"]:
                continue
            for r in tb["rows"]:
                rid = r.get("id", "").strip("`").strip()
                # a book id, or a change note id with its own text, keeps that text
                if not rid or rid in self.defs or (rid in self.change_ids and self.text.get(rid)):
                    continue
                self.cases_ids.add(rid)
                self.text[rid] = f"{r.get('answer', '').strip()}: {r.get('reason', '').strip()}"
                self.status[rid] = r.get("answer", "").strip()

    def read_change(self, t):
        """Rows the change note adds or changes. Their new text wins over the book's old text."""
        lines = t.splitlines()
        for i, ln in enumerate(lines):
            m = re.match(r"^#### (\S+) · ", ln)
            if m:
                nxt = next((x for x in lines[i + 1:] if x.strip()), "")
                self.text[m.group(1)] = nxt.strip()
                self.change_ids.add(m.group(1))
                st = re.search(r"\nstatus: (\w+)", t[t.find(ln):][:1500])
                self.status[m.group(1)] = st.group(1) if st else "decided"
        for tb in md.tables(t):
            if tb["header"][:1] != ["id"] or tb["header"][:2] == ["id", "added, changed or removed"]:
                continue
            for r in tb["rows"]:
                if r.get("id"):
                    self.text[r["id"]] = row_text(r)
                    self.change_ids.add(r["id"])
                    self.status[r["id"]] = r.get("status", "decided")
        for d, _ in md.fenced(t, "change"):
            for k in ("added", "changed"):
                self.change_ids |= set(md.as_list(d.get(k)))

    def has(self, i):
        return i in self.defs or i in self.change_ids or i in self.cases_ids

    def quote(self, i):
        return self.text.get(i, "")

    def keep_rows(self, action):
        return sorted(self.action_rows.get(action, []))

    def keep_rows_for(self, rows):
        """{keep row: its action} a brief must carry for the rows its tasks name (e2e2.34, H06).
        A task that names the action, or a row of the action's own (not a `~` row), builds the action: it gets
        every ripple and part-way row of it. A task that names only `a~<holder>...` rows builds the holder side:
        it gets only the rows of `a` at those holders. A report-runner brief once carried 36 keep rows
        of email.delete for one ripple row, and the file grew to 441k."""
        full, holders = set(), {}
        for r in rows:
            a = r if shape(r) == "action" else action_of(r)
            if not a:
                continue
            if "~" in r:
                holders.setdefault(a, set()).add(holder_of(r))
            else:
                full.add(a)
        out = {}
        for a in sorted(full | set(holders)):
            for k in self.keep_rows(a):
                if a in full or holder_of(k) in holders.get(a, ()):
                    out.setdefault(k, a)
        return out


def holder_of(row):
    """The entity on the far side of a `~` row: `email.delete~report.l.setup-emails` -> `report`."""
    return row.split("~", 1)[1].split(".", 1)[0] if "~" in row else ""


def row_text(r):
    """The words of a table row a brief quotes: every cell but id, status and source."""
    skip = {"id", "status", "source", "_line"}
    if "answer" in r:
        what = next((v for k, v in r.items() if k.startswith("what happens")), "")
        return f"{r['answer']}: {what}".strip()
    return " · ".join(v for k, v in r.items() if k not in skip and v)


# ---------------------------------------------------------------- tasks.md and proofs.md
def read_tasks(path):
    """Rows of the tasks table: the table whose header has id, side, rows and proofs."""
    t = read(path)
    for tb in md.tables(t):
        h = tb["header"]
        if h[:1] == ["id"] and {"side", "rows", "proofs"} <= set(h):
            out = []
            for r in tb["rows"]:
                # agent and waits on are plan-tasks' own columns; '' and [] when the table has none
                out.append({"id": r["id"].strip("`"), "task": r.get("task", ""), "side": r.get("side", "").strip(),
                            "entity": r.get("entity", ""), "rows": id_list(r.get("rows")),
                            "proofs": id_list(r.get("proofs")), "needs": id_list(r.get("needs")),
                            "agent": r.get("agent", "").strip().strip("`"),
                            "waits_on": [q for q in id_list(r.get("waits on")) if q.startswith("q.")],
                            "size": r.get("size", ""), "_line": r["_line"]})
            return out
    sys.exit(f"{path}: no table with columns id, side, rows, proofs")



def entity_kind(entity):
    m = re.match(r"^\s*([a-z-]+)\s*:", entity or "")
    return m.group(1) if m else ""


def read_proofs(path):
    """proof id -> locked result. Reads ```proof blocks and tables whose first column holds proof ids."""
    t = read(path)
    out = {}
    for d, _ in md.fenced(t, "proof"):
        if d.get("id"):
            out[d["id"]] = next((d[k] for k in ("expected", "then", "result", "locked") if d.get(k)), "")
    for tb in md.tables(t):
        h = tb["header"]
        if h[:1] != ["id"]:
            continue
        col = next((c for c in h[1:] if any(w in c for w in ("expect", "result", "locked"))), h[1] if len(h) > 1 else "")
        for r in tb["rows"]:
            if r["id"].startswith("proof."):
                out[r["id"]] = r.get(col, "")
    return out


# ---------------------------------------------------------------- tool-limits.md
def read_limits(slice_dir):
    """The rows of <work>/tool-limits.md. A slice folder is <work>/slices/<slice-id>."""
    work = os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))
    path = os.path.join(work, LIMITS_FILE)
    if not os.path.exists(path):
        return []
    return [r for tb in md.tables(read(path)) if tb["header"] == LIMIT_HEADER for r in tb["rows"]]


def limits_for(agent, limits):
    """The limits a brief for this agent must carry: the tool is the agent or one of the reads it has."""
    tools = {agent} | READS_OF_AGENT.get(agent, set())
    return [lim for lim in limits if tools & set(id_list(lim["tool"]))]


def limit_care(lim):
    """The care row a brief carries for one limit: (care, for this build, source)."""
    return (lim["id"].strip(), f"{lim['wrong answer'].strip()} Do instead: {lim['do instead'].strip()}",
            f"{LIMITS_FILE}, {lim['date'].strip()}")


# ---------------------------------------------------------------- nebula-brief.md
def read_briefs(path):
    """Parse nebula-brief.md into its order table, task map and briefs."""
    t = read(path)
    out = {"fm": md.front_matter(t), "order": [], "map": [], "hazards": [], "briefs": [], "bad": [], "text": t}
    for tb in md.tables(t):
        h = tb["header"]
        if h == ORDER_HEADER:
            out["order"] += tb["rows"]
        elif h == MAP_HEADER:
            out["map"] += tb["rows"]
        elif h == HAZARD_HEADER:
            out["hazards"] += tb["rows"]
        for line, raw in tb["bad"]:
            out["bad"].append(f"line {line}: row has the wrong number of cells")
    parts = re.split(r"^## (?=brief\.)", t, flags=re.M)
    for chunk in parts[1:]:
        head = chunk.splitlines()[0]
        bid = head.split(" · ")[0].strip()
        blocks = list(md.fenced(chunk, "brief"))
        b = {"head_id": bid, "title": head, "meta": blocks[0][0] if blocks else {}, "sections": [], "tables": {},
             "prose": {}, "text": chunk}
        secs = re.split(r"^### ", chunk, flags=re.M)
        for s in secs[1:]:
            name = s.splitlines()[0].strip()
            body = "\n".join(s.splitlines()[1:])
            b["sections"].append(name)
            b["prose"][name] = body
            tabs = [tb for tb in md.tables(body)]
            if tabs:
                b["tables"][name] = tabs[0]
        out["briefs"].append(b)
    return out
