"""Reads one slice folder for release-to-test (line step S7).

It reads tasks.md, nebula-brief.md, questions.md, chg.md, release.md, release-brief.md
and the saved UnifyApps Headless reports in build/ and release/.
The slice's proofs are the agreed rows of <book>/data/proofs.json, found by prove's slice_proofs.
It uses write-prd's markdown reader and book parser, so ids mean the same thing everywhere.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
BOOK_SCRIPTS = os.path.normpath(os.path.join(SKILL, "..", "write-prd", "book", "scripts"))
sys.path.insert(0, BOOK_SCRIPTS)

import importlib.util  # noqa: E402
import md  # noqa: E402  (write-prd)
from parse import ids_in, parse, sections  # noqa: E402,F401  (write-prd)

# Both skills call a file common.py, so prove's is loaded by its path under another name.
PROVE_COMMON = os.path.join(SKILL, "..", "prove", "scripts", "common.py")
if not os.path.exists(PROVE_COMMON):
    sys.exit(f"prove not found at {PROVE_COMMON}. release-to-test needs it beside this skill.")
_spec = importlib.util.spec_from_file_location("prove_common", PROVE_COMMON)
prove = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(prove)

# release.md: the shape LINE.md fixes, plus 3 keys and section 5 of this skill
SECTIONS = ["1. What was released", "2. Old data moved", "3. How to undo", "4. Watch after release",
            "5. Run log"]
LINE_KEYS = ["released_to", "released_at", "undo_tested"]          # LINE.md and review-pack P12
OWN_KEYS = ["slice", "status", "shared_tenant", "backend_refreshed"]  # this skill
# backend_refreshed: "yes <yyyy-mm-dd hh:mm>" once the changed automations are exported into <backend>/,
# "no" before that, or "n/a: <reason>" when no automation was released. made_up: yes marks a test run.
REFRESHED = re.compile(r"^yes (\d{4}-\d{2}-\d{2} \d{2}:\d{2})$")
STATUSES = ["draft", "ready"]
YES_NO = ["yes", "no"]

RELEASED_HEADER = ["id", "what", "kind", "tasks", "before", "after", "yes", "build report", "release report"]
MOVED_HEADER = ["id", "what", "object", "rows", "tasks", "book", "yes", "before", "dry run", "moved", "left",
                "gone", "after", "checked by"]
WATCH_HEADER = ["what", "alarm when", "who looks", "source"]
RUNS_HEADER = ["run", "item", "kind", "at", "where", "count", "result", "report"]

RUN_KINDS = ["count", "dry-run", "release", "move", "live-write", "undo"]
COUNTED_KINDS = ["count", "dry-run", "move"]       # their count must be seen in the report's read-back
WRITE_KINDS = ["release", "move", "live-write", "undo"]
UNDO_TAGS = ["rel", "move", "live", "proof"]

# UnifyApps Headless agents and the kinds each releases (UnifyApps Headless 3.57.0, skills/ua-change/references/task-kinds.md)
AGENTS = {"ua:fde-agent", "ua:automation-agent", "ua:code-app-agent", "ua:app-agent",
          "ua:agent-builder"}
# entity kinds that need a release call after the build (deploy or publish); others are live when built
NEEDS_RELEASE = {"automation", "code-app", "app", "page", "ai-agent"}
ENTITY_KINDS = NEEDS_RELEASE | {"object", "record", "env-variable", "api", "connector", "governance",
                                "dataset", "metric", "experiment"}
DATA_MOVE = "data move"

PLACEHOLDER = re.compile(r"<fill\b|\bTBD\b|\bTODO\b")
PROD_WORDS = re.compile(r"(^|[^a-z])(prod|production|live)([^a-z]|$)", re.I)
STEP_TAG = re.compile(r"^\[(rel\.\d+|move\.\d+|live|proof)\]\s*(.*)$")
NUM = re.compile(r"\d[\d,]*")


def read(path):
    with open(path) as fh:
        return fh.read()


def to_int(v):
    """'4,812' -> 4812. None when the cell does not start with a whole number."""
    m = re.match(r"^\s*(\d[\d,]*)\b", v or "")
    return int(m.group(1).replace(",", "")) if m else None


def numbers_in(text):
    return {int(n.replace(",", "")) for n in NUM.findall(text or "")}


def id_list(v):
    v = (v or "").strip()
    if not v or v.lower() == "none" or v.startswith("n/a"):
        return []
    return [x.strip() for x in re.split(r",\s*", v.strip("[]")) if x.strip()]


def first_table(body, header):
    """The first table in body whose header starts with the given columns, or None."""
    for tb in md.tables(body or ""):
        if tb["header"][: len(header)] == header:
            return tb
    return None


def none_line(body):
    m = re.search(r"^None: (\S.*)$", body or "", re.M)
    return m.group(1).strip() if m else None


def numbered_steps(body):
    """Numbered lines of a section: (number, text). Lines inside a table or fence are not steps."""
    out, fence = [], False
    for ln in (body or "").splitlines():
        if ln.startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"^\s*(\d+)\.\s+(.+)$", ln)
        if m:
            out.append((int(m.group(1)), m.group(2).strip()))
    return out


def book_of(slice_dir):
    """<book>-work/slices/<slice-id>/ -> <book>/"""
    work = os.path.dirname(os.path.dirname(os.path.abspath(slice_dir)))
    return work[:-5] if work.endswith("-work") else None


# ---------------------------------------------------------------- the book
class Book:
    """Every id the book defines, plus the ids chg.md adds or changes."""

    def __init__(self, book_dir, chg_text=""):
        self.ok = bool(book_dir and os.path.isdir(book_dir))
        self.defs = set()
        self.B = None
        if self.ok:
            self.B = parse(book_dir)
            self.defs = set(self.B["defs"]) | set(self.B["old_ids"])
        self.change = set()
        for m in re.finditer(r"^#### (\S+) · ", chg_text, re.M):
            self.change.add(m.group(1))
        for d, _ in md.fenced(chg_text, "change"):
            for k in ("added", "changed"):
                self.change |= set(md.as_list(d.get(k)))
        for tb in md.tables(chg_text):
            if tb["header"][:1] == ["id"]:
                self.change |= {r["id"] for r in tb["rows"] if r.get("id")}

    def has(self, i):
        return i in self.defs or i in self.change


# ---------------------------------------------------------------- reports
def load_reports(folder):
    """{report path relative to the slice: {entry id: entry}} for every UnifyApps Headless report JSON in folder.
    A UnifyApps Headless report is {"tasks":[{"id","status","readBack":[...],...}]} (fde-agent, automation-agent)."""
    out = {}
    base = os.path.dirname(folder)
    for p in sorted(glob.glob(os.path.join(folder, "*.json"))):
        rel = os.path.relpath(p, base)
        try:
            data = json.load(open(p))
        except ValueError:
            out[rel] = None
            continue
        out[rel] = {str(e.get("id")): e for e in data.get("tasks", []) if isinstance(e, dict)}
    return out


def read_back_text(entry):
    rb = entry.get("readBack") or []
    return "\n".join(str(x) for x in rb) if isinstance(rb, list) else str(rb)


# ---------------------------------------------------------------- the slice
def load_slice(slice_dir, book_dir=None):
    slice_dir = os.path.abspath(slice_dir)
    S = {"dir": slice_dir, "id": os.path.basename(slice_dir.rstrip(os.sep))}
    S["book_dir"] = book_dir or book_of(slice_dir)

    def text(name):
        p = os.path.join(slice_dir, name)
        return read(p) if os.path.isfile(p) else ""

    for name in ("tasks.md", "nebula-brief.md", "questions.md", "chg.md", "release.md",
                 "release-brief.md"):
        S[name] = text(name)
    S["book"] = Book(S["book_dir"], S["chg.md"])

    # tasks.md (S5): id | task | side | entity | rows | proofs | needs [| layer | agent ...]
    S["tasks"] = []
    for tb in md.tables(S["tasks.md"]):
        if tb["header"][:4] == ["id", "task", "side", "entity"]:
            S["tasks"] += [r for r in tb["rows"] if r.get("id")]
    S["has_layer"] = any("layer" in r for r in S["tasks"])

    # the slice's proofs: the agreed rows of <book>/data/proofs.json that prove an id the slice touches
    S["proofs"] = set(prove.slice_proofs(S["book"].B, S["book_dir"], slice_dir)["proofs"]) if S["book"].B else set()

    # questions.md (S3, and the move questions this skill adds): book question blocks
    S["questions"] = {d.get("id", ""): d for d, _ in md.fenced(S["questions.md"], "question")}

    # nebula-brief.md (S6): read-limit cares that are not n/a, per brief
    S["read_limits"] = {}
    for head, body in sections(S["nebula-brief.md"]):
        m = re.match(r"^(brief\.\d+) · ", head)
        if not m:
            continue
        for tb in md.tables(body):
            if tb["header"][:2] == ["care", "for this build"]:
                for r in tb["rows"]:
                    if r.get("care") == "read-limit" and not r.get("for this build", "").startswith("n/a"):
                        S["read_limits"][m.group(1)] = r.get("for this build", "")

    # saved UnifyApps Headless reports
    S["build_reports"] = load_reports(os.path.join(slice_dir, "build"))
    S["release_reports"] = load_reports(os.path.join(slice_dir, "release"))

    # release.md
    rel = S["release.md"]
    S["fm"] = md.front_matter(rel)
    S["sections"] = sections(rel)
    sec = dict(S["sections"])
    S["sec"] = sec
    S["released"] = first_table(sec.get(SECTIONS[0]), ["id", "what"])
    S["moved"] = first_table(sec.get(SECTIONS[1]), ["id", "what"])
    S["moved_none"] = none_line(sec.get(SECTIONS[1]))
    S["undo"] = numbered_steps(sec.get(SECTIONS[2]))
    S["watch"] = first_table(sec.get(SECTIONS[3]), ["what"])
    S["watch_none"] = none_line(sec.get(SECTIONS[3]))
    S["runs"] = first_table(sec.get(SECTIONS[4]), ["run", "item"])

    # release-brief.md: one "## rb.<n> · <title>" per UnifyApps Headless agent call, each with a release-brief block
    S["briefs"] = {}
    for head, body in sections(S["release-brief.md"]):
        m = re.match(r"^(rb\.\d+) · ", head)
        if m:
            block = next((d for d, _ in md.fenced(body, "release-brief")), {})
            S["briefs"][m.group(1)] = {"head": head, "block": block, "body": body}
    S["brief_heads"] = [h for h, _ in sections(S["release-brief.md"])]
    return S


def rows(tb):
    return tb["rows"] if tb else []


def tasks_by_id(S):
    return {t["id"]: t for t in S["tasks"]}


def task_kind(t):
    return (t.get("entity", "").split(":", 1)[0]).strip().lower()


MOVE_SIDE = "move"      # tasks.md side of a data move task (LINE.md): S6 builds the one-off, only S7 runs it


def is_data_move(t):
    return (t.get("side", "").strip().lower() == MOVE_SIDE or t.get("layer", "").strip().lower() == DATA_MOVE
            or task_kind(t) == "data move")


def waits_on(t):
    """The q. ids a task waits on (tasks.md 'waits on')."""
    return [i for i in re.findall(r"\bq\.[a-z0-9][a-z0-9.-]*[a-z0-9]", t.get("waits on", ""))]


def answered(q):
    """A question block the person answered."""
    a = (q.get("answer") or "").strip().lower()
    return (q.get("status") or "").strip() == "answered" and a not in ("", "none") and not a.startswith("agent")


def report_paths(cell):
    """'build/brief.2.json, build/brief.4.json' -> both paths. One built thing may come from 2 briefs."""
    return [p.strip() for p in (cell or "").split(",") if p.strip()]


NOT_A_YES = re.compile(r"not asked|\bnone\b|\btodo\b|pending|\bmade up\b|<fill|\bno one\b|nobody", re.I)
VERSION = re.compile(r"version:?\s*(\d+)", re.I)
SLICE_PATH = re.compile(r"\b((?:release|build|evidence)/[\w.\-]+\.[a-z]{2,4})\b")
