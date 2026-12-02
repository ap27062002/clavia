#!/usr/bin/env python3
"""Move one app's script-written facts from markdown tables to <book>/data/, once.

    python3 convert.py <book> <work> [--repo <app repo>]

It reads the old shapes through the existing readers (md.tables, parse.parse, prove's agreed_hash) and writes
proofs, answers, gaps, findings and lessons through data.save. A proof row's old `last run` pass or fail becomes
one run per check in runs.json. It writes no tickets.json: no old shape holds tickets, and data.load reads a
missing file as empty. Every row it cannot place is printed with its id and why. It ends with data.check and
exits 1 on any fault. It also exits 1, and keeps every old page, when data.check refuses a row. Otherwise it
moves the old pages it replaced to <work>/notes/before-data/ (old_files), never deleting them, and names every
line no reader took (a lesson written as prose, a `last run` note): its words stay there, which no script reads.
It keeps the gap list's done/ files, which scan-gaps' join still reads.

--repo is the git checkout that holds <book> and <work>, when they are a copy outside it. Without it, git runs
in the folder of each file. It gives the date of the last commit that touched proofs.md and skills-todo.md.
Delete this script once both apps have moved (builder/data-shape.md).
"""
import argparse
import collections
import datetime
import importlib.util
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SKILLS = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(SKILLS, "check-today", "scripts"))
import data  # noqa: E402
import md  # noqa: E402
import skills_todo  # noqa: E402
from parse import NO_CASE_YET, OLD_PROOFS_COLS, PROOFS_COLS, parse  # noqa: E402


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


# by its path: check-today has a common.py of its own
prove = _load("prove_common", os.path.join(SKILLS, "prove", "scripts", "common.py"))

WHERE_SEGMENT = re.compile(r"(?:^|;\s+)((?:screen|stored|api|run)(?:/(?:screen|stored|api|run))*|fail if)\s*:\s*",
                           re.I)
# a finding bullet: "- **<label>** F-<date>-<n> · <text>", "- F-<date>-<n> · <text>" (no label), or an id in the
# older lower-case shape "f.<slug>", which gets an F- id (one app held 39 of those, and 619 bullets with no label)
# A struck-out bullet, "- ~~**<label>** F-<date>-<n>~~ <mark> · <text>", is a finding closed before convert.
FINDING = re.compile(r"^- (?P<struck>~~)?(?:\*\*(?P<label>[^*]+)\*\* )?"
                     r"(?P<id>F-(?P<date>\d{4}-\d{2}-\d{2})-[0-9A-Za-z-]+|f\.[a-z0-9.-]+)(?:~~)?"
                     r"(?P<mark>[^·]*?)\s*·\s*(?P<text>.*)$")
# the id, then ":" and no "·": "- F-<date>-<n> (<date>): <text>" or "- **F-<date>-<n>: <text>"
FINDING_COLON = re.compile(r"^- (?:\*\*)?(?P<id>F-(?P<date>\d{4}-\d{2}-\d{2})-[0-9A-Za-z-]+)(?P<mark> \([^)]*\))?:\s+"
                           r"(?P<text>.*)$")
# the label, a note in brackets, then the id: "- **doubt** (closed 2026-11-19: ...) F-<date>-<n> · <text>"
FINDING_LATE_ID = re.compile(r"^- \*\*(?P<label>[^*]+)\*\* \((?P<mark>.*?)\) "
                             r"(?P<id>F-(?P<date>\d{4}-\d{2}-\d{2})-[0-9A-Za-z-]+)\s*·\s*(?P<text>.*)$")
# a top-level bullet that starts with a finding id: one that FINDING does not read is a finding lost
ID_BULLET = re.compile(r"^- (?:~~)?(?:\*\*[^*]+\*\* )?(?:\*\*)?(?:F-\d{4}-\d{2}-\d{2}-|f\.[a-z0-9])")
SLUG_DATE = re.compile(r"^(\d{4}-\d{2}-\d{2})-(.+)$")
FILED = re.compile(r"\s*->\s*#(\d+)\s*$")
OTHER_KIND = "other"
CAPITAL_RUN = re.compile(r"^(PASS|FAIL)\b[^0-9]*?(\d{4}-\d{2}-\d{2})")
DATE_FIRST_RUN = re.compile(r"^(\d{4}-\d{2}-\d{2})\s+(pass|fail)\b\s*(.*)$")
CLOSED = "closed"   # findings/closed/<part>.md: findings closed before convert
CLOSED_BECOMES = "closed before convert on 2026-12-02"
STRUCK_BECOMES = "struck out before convert on 2026-12-02"


class Out:
    """Every line convert prints about a row, counted by kind and reason for the summary. A line with lost=True
    names a row that is in no data file: while one exists, convert keeps the old pages and exits 1."""

    def __init__(self):
        self.counts = collections.Counter()
        self.lost = []

    def row(self, kind, rid, why, reason=None, lost=False):
        self.counts[(kind, reason or why)] += 1
        print(f"{kind} {rid}: {why}")
        if lost:
            self.lost.append(f"{kind} {rid}: {why}")


def file_date(path, repo, kind):
    """The date of the last git commit that touched path, else today, said out loud. repo is None, or (the
    checkout, the folder of the copy that stands for it), when the book and work folders are a copy."""
    if repo:
        cmd = ["git", "-C", repo[0], "log", "-1", "--format=%cs", "--", os.path.relpath(path, repo[1])]
    else:
        cmd = ["git", "-C", os.path.dirname(path), "log", "-1", "--format=%cs", "--", os.path.basename(path)]
    d = subprocess.run(cmd, capture_output=True, text=True, check=False).stdout.strip()
    if d:
        print(f"{kind}: date {d}, the last git commit that touched {os.path.basename(path)}")
        return d
    d = datetime.date.today().isoformat()
    print(f"{kind}: no git history for {path}; date {d}, today")
    return d


def read_table_rows(path, header):
    """Every row of every table in path whose header is `header`, with each bad line printed."""
    if not os.path.isfile(path):
        return [], []
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    rows, bad = [], []
    for tb in md.tables(text):
        if tb["header"] == header:
            rows += tb["rows"]
            bad += tb["bad"]
    return rows, bad


def say_bad_lines(kind, bad, header, out):
    """md.tables pads a short line and cuts a long one. A cut line lost its last cells, so it is lost."""
    for line, raw in bad:
        if len(md.split_row(raw)) > len(header):
            out.row(kind, f"line {line}", f"the row has {len(md.split_row(raw))} cells under {len(header)} columns; "
                    "its last cells are cut", "row cut", lost=True)
        else:
            out.row(kind, f"line {line}", "the row has the wrong number of cells, read padded")


def split_code_row(line):
    """md.split_row, but a pipe inside a `code` span is text. One app wrote `Marketwise | Static list members`
    unescaped in a lesson, so the line had 9 cells, not 7."""
    s = line.strip()
    s = s[1:] if s.startswith("|") else s
    s = s[:-1] if s.endswith("|") and not s.endswith("\\|") else s
    cells, cur, code, prev = [], "", False, ""
    for ch in s:
        if ch == "`":
            code = not code
        if ch == "|" and not code and prev != "\\":
            cells.append(cur)
            cur = ""
        else:
            cur += ch
        prev = ch
    cells.append(cur)
    return [c.strip().replace("\\|", "|") for c in cells]


def table_lines(path, headers):
    """The line numbers of every table in path whose header is one of `headers`: header, rule line and rows."""
    if not os.path.isfile(path):
        return set()
    with open(path, encoding="utf-8") as fh:
        text = fh.read()
    read = set()
    for tb in md.tables(text):
        if tb["header"] in headers:
            read |= {tb["line"], tb["line"] + 1} | {r["_line"] for r in tb["rows"]}
    return read


def say_unread(kind, path, read, out, prose_lost=False):
    """Every bullet and table line of a page convert will remove that no reader took is a row lost. Prose is
    counted and said; with prose_lost each paragraph is lost too (one app wrote lessons as prose under dated
    headings, 481 lines)."""
    if not os.path.isfile(path):
        return
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().splitlines()
    prose, front, last = [], lines[:1] == ["---"], 0
    for n, line in enumerate(lines, 1):
        if front:
            front = not (n > 1 and line == "---")
            continue
        if n in read or not line.strip() or line.startswith(("#", "<!--", " ", "\t")):
            continue
        if line.startswith(("- ", "|")):
            out.row(kind, f"line {n}", f"a {'bullet' if line[0] == '-' else 'table line'} no reader takes, not "
                    f"carried: {line[:80]!r}", "line not carried", lost=True)
        else:
            if prose_lost and last != n - 1:
                out.row(kind, f"line {n}", f"a prose paragraph no reader takes, not carried: {line[:80]!r}",
                        "prose not carried", lost=True)
            prose.append(n)
            last = n
            continue
        last = 0
    if prose and not prose_lost:
        out.row(kind, os.path.basename(path), f"{len(prose)} prose lines are not rows and are not carried (first at "
                f"line {prose[0]})", "prose not carried")


# ---- proofs ---------------------------------------------------------------------------------

def checks_of(row):
    """The oracle cell split into checks. Each check gets its own 'where: ...' part of expected when expected
    is written that way, else the whole expected text."""
    expected = row["expected"].strip()
    body = expected[1:-1] if len(expected) > 1 and expected[0] == expected[-1] == '"' else expected
    parts = collections.defaultdict(list)
    marks = list(WHERE_SEGMENT.finditer(body))
    if marks and marks[0].start() == 0:
        for m, nxt in zip(marks, marks[1:] + [None]):
            seg = body[m.end(): nxt.start() if nxt else len(body)].strip()
            for w in m.group(1).lower().split("/"):
                parts[w].append(seg)
    out, unknown = [], []
    for w in (x.strip() for x in row["oracle"].split(",")):
        if w in data.WHERE:
            out.append({"where": w, "what": "; ".join(parts[w]) if parts.get(w) else body})
        elif w:
            unknown.append(w)
    return out, unknown


def convert_proofs(book, B, repo, out):
    page = os.path.join(book, "proofs.md")
    rows, bad = read_table_rows(page, PROOFS_COLS)
    old_rows, _ = read_table_rows(page, OLD_PROOFS_COLS)
    say_bad_lines("proofs", bad, PROOFS_COLS, out)
    for r in old_rows:
        out.row("proofs", r["id"], "the row is in the old 8-column shape; run upgrade_book.py first", "old shape",
                lost=True)
    say_unread("proofs", page, table_lines(page, [PROOFS_COLS, OLD_PROOFS_COLS, STATES_COLS]), out)
    with open(page, encoding="utf-8") if os.path.isfile(page) else io.StringIO() as fh:
        m = re.search(r"^old_ids:\s*(.+)$", fh.read().split("\n---", 1)[0], re.M)
    if m and m.group(1).strip() not in ("", "[]"):
        out.row("proofs", "old_ids", f"the page's own old_ids {m.group(1).strip()[:120]!r} are not carried", "old_ids")
    date = None
    new, runs = [], []
    for r in rows:
        rid = r["id"].strip()
        if not rid:
            out.row("proofs", f"line {r['_line']}", "a row with no id; not carried", "no id", lost=True)
            continue
        checks, unknown = checks_of(r)
        if unknown:
            out.row("proofs", rid, f"oracle names {', '.join(unknown)}, which is no check kind; left out",
                    "unknown oracle word", lost=True)
        source = (r.get("source") or "").strip()
        m = prove.AGREED_HASH.search(source)
        row = {"id": rid, "feature": prove.feature_of_row(B, r) or "", "proves": prove.split_list(r["proves"]),
               "setup": r["setup"], "action": r["action"], "expected": r["expected"], "checks": checks,
               "status": r["status"].strip(), "agreed": None,
               "test_case": None if r["test case"].strip() in (NO_CASE_YET, "") else r["test case"].strip(),
               "source": re.sub(r";?\s*agreed hash [0-9a-f]{16}", "", source).strip()}
        if not row["feature"]:
            out.row("proofs", rid, "no home feature (prove.feature_of_row); feature left empty", "no feature")
        if row["status"] == "agreed":
            date = date or file_date(page, repo, "proofs")
            if m:
                h = m.group(1)
            else:
                h = prove.agreed_hash(B, r)
                out.row("proofs", rid, "agreed with no hash in source; a fresh agreed_hash was made", "fresh hash")
            row["agreed"] = {"by": "convert", "date": date, "hash": h}
        elif m:
            out.row("proofs", rid, f"a draft row whose source held agreed hash {m.group(1)}; the hash is dropped",
                    "draft with a hash")
        runs += runs_of_last_run(r, row, out)
        rebuilt = dict(setup=row["setup"], action=row["action"], expected=row["expected"],
                       oracle=", ".join(c["where"] for c in checks), proves=r["proves"])
        if prove.agreed_hash(B, rebuilt) != prove.agreed_hash(B, r):
            out.row("proofs", rid, f"the hash of the row rebuilt from data differs (oracle cell {r['oracle']!r})",
                    "rebuilt hash differs")
        new.append(row)
    return new, runs


def runs_of_last_run(r, row, out):
    """One run per check from the old `last run` cell, all with its result. An agreed row's date moves back to the
    run's date when that is earlier, as data.proof_result counts only runs from the agreed date on."""
    last = (r.get("last run") or "").strip()
    result, day, evidence = prove.run_of(last)
    m = DATE_FIRST_RUN.match(last)
    if result == prove.NOT_RUN and m:   # some rows were written "<date> pass <evidence>"
        day, result, evidence = m.group(1), m.group(2), m.group(3).strip()
    m = CAPITAL_RUN.match(last)
    if result == prove.NOT_RUN and m:   # some rows were written "PASS, run <date> ..., case <id>"
        result, day, evidence = m.group(1).lower(), m.group(2), last
    if result == prove.NOT_RUN:
        if last and last != prove.NOT_RUN:
            out.row("proofs", row["id"], f"last run {last!r} is neither pass nor fail; not carried", "odd last run",
                    lost=True)
        return []
    time = f"{day}T00:00:00+00:00"
    wheres = list(dict.fromkeys(c["where"] for c in row["checks"]))
    if row["agreed"] and day < row["agreed"]["date"]:
        row["agreed"]["date"] = day
    out.row("proofs", row["id"], f"last run {result} {day} carried as {len(wheres)} runs", "last run carried")
    return [{"id": f"run.{row['id']}.{w}.{time}", "proof": row["id"], "where": w, "result": result, "time": time,
             "evidence": [e.strip() for e in evidence.split(", ") if e.strip()], "by": "convert from last run"}
            for w in wheres]


# ---- answers --------------------------------------------------------------------------------

STATES_COLS = ["screen", "state", "rows"]


def convert_states(book, out):
    """The Screen states table of the old proofs.md: one row per screen and state, naming the proof rows that show
    it, or `n/a: <why>` when the screen cannot reach that state."""
    rows, bad = read_table_rows(os.path.join(book, "proofs.md"), STATES_COLS)
    say_bad_lines("states", bad, STATES_COLS, out)
    new = {}
    for r in rows:
        screen, state, cell = r["screen"].strip(), r["state"].strip(), r["rows"].strip()
        if not screen or not state:
            out.row("states", f"line {r['_line']}", "a row with no screen or no state; not carried", "no screen",
                    lost=True)
            continue
        row = {"id": f"state.{screen}.{state}", "screen": screen, "state": state, "rows": []}
        if cell.startswith("n/a"):
            row["na"] = cell
        else:
            row["rows"] = [x.strip() for x in re.split(r"[,;\s]+", cell) if x.strip()]
        had = new.get(row["id"])
        if had is None:
            new[row["id"]] = row
        elif had == row:
            # a table pasted twice (one app's book held 7 screens twice): one copy is enough
            out.row("states", row["id"], "listed twice the same, kept once")
        else:
            had["rows"] = had["rows"] + [x for x in row["rows"] if x not in had["rows"]]
            if row.get("na") and had.get("na") and row["na"] != had["na"]:
                had["na"] = f"{had['na']} · {row['na']}"
                out.row("states", row["id"], "listed twice with two n/a reasons; both kept, joined by ' · '",
                        "two n/a reasons")
            elif row.get("na"):
                had["na"] = row["na"]
            out.row("states", row["id"], "listed twice with different cells; proof rows and the n/a reason joined")
    return list(new.values())


def convert_answers(work, B, out):
    page, cols = os.path.join(work, "pm", "answers.md"), ["question", "who", "date", "answer"]
    rows, bad = read_table_rows(page, cols)
    say_bad_lines("answers", bad, cols, out)
    say_unread("answers", page, table_lines(page, [cols]), out)
    by_q = collections.defaultdict(list)
    for r in rows:
        by_q[r["question"].strip()].append(r)
    new = []
    for q, group in by_q.items():
        d = B["questions"].get(q)
        level = ((d or {}).get("level") or "").strip()
        if not d:
            out.row("answers", q, "question not in the book, level main", "question not in the book")
        elif level not in ("main", "edge", ""):
            out.row("answers", q, f"question level is {level!r}, level main", "odd question level")
        level = level if level in ("main", "edge") else "main"   # a block with no level: is main, as in prove
        group = sorted(group, key=lambda r: (r["date"].strip(), r["_line"]))
        for n, r in enumerate(group, 1):
            rid = f"ans.{q}" if n == len(group) else f"ans.{q}.{n}"
            if len(group) > 1:
                out.row("answers", rid, f"answer {n} of {len(group)} to {q} (line {r['_line']}); "
                        "the newest keeps ans.<question>", "answered more than once")
            new.append({"id": rid, "question": q, "level": level, "answer": r["answer"], "by": r["who"].strip(),
                        "date": r["date"].strip()})
    return new


# ---- gaps -----------------------------------------------------------------------------------

def convert_gaps(work, out):
    p = os.path.join(work, "gaps", "gaps.json")
    if not os.path.isfile(p):
        return []
    with open(p, encoding="utf-8") as fh:
        d = json.load(fh)
    rows = d.get("rows", []) if isinstance(d, dict) else d
    if isinstance(d, dict):
        print(f"gaps: not carried, the file's own keys {', '.join(k for k in d if k != 'rows')}")
    return rows


# ---- findings -------------------------------------------------------------------------------

def finding_kind(label):
    """(kind, label kept in the text or None). A label the spec lacks becomes `other`, its words kept."""
    k = re.split(r" \(|,", label.strip().lower(), maxsplit=1)[0].strip().replace("book error", "book-error")
    if k in data.SPECS["findings"]["enums"]["kind"]:
        return k, None
    return OTHER_KIND, label.strip()


# skills an app's old findings may name, deleted by the rewrite (builder/rebuild-plan.md)
OLD_SKILLS = {"check-today", "decide-cases", "make-decisions", "plan-tasks", "hand-to-nebula", "release-to-test",
              "write-back", "review-pack", "write-proofs"}


def found_by(text, skills):
    """A '(write-proofs review pr3.01, slice.x)' tail, else the words after 'found by', else unknown."""
    m = re.search(r"\(([a-z][a-z-]*)\b([^()]*)\)\.?\s*$", text)
    if m and m.group(1) in skills:
        return (m.group(1) + m.group(2)).strip()
    m = re.search(r"\b[Ff]ound by ([^.;:()]+)", text)
    return m.group(1).strip()[:120] if m else "unknown"


def bold_kind(text):
    """(kind, None) from a bold label that opens the text, "**gap: <title>** · ...", when the spec has that kind.
    Some bullets put the id first and the label after it. The text keeps the label."""
    m = re.match(r"\*\*([a-z][a-z-]*)(?::|\*\*)", text)
    return (m.group(1), None) if m and m.group(1) in data.SPECS["findings"]["enums"]["kind"] else (OTHER_KIND, None)


def new_finding(fid, day, label, text, part, mark="", struck=False):
    """One finding row. An older lower-case id f.<slug> gets an F- id: the date its slug starts with, else the
    day convert ran, and the old id is kept in the text."""
    kind, label = finding_kind(label) if label else bold_kind(text)
    if not day:
        old, m = fid, SLUG_DATE.match(fid[2:])
        day, slug = (m.group(1), m.group(2)) if m else (datetime.date.today().isoformat(), fid[2:])
        fid, text = f"F-{day}-{slug}", f"{text} (was {old})"
    return {"id": fid, "kind": kind, "part": part, "text": text, "options": [], "date": day, "status": "open",
            "_label": label, "_mark": mark.strip(), "_struck": struck}


TABLE_ID = re.compile(r"(~~)?(F-(\d{4}-\d{2}-\d{2})-[0-9A-Za-z-]+|f\.[a-z0-9.-]*[a-z0-9])(?:~~)?(.*)")


def table_findings(path, lines, part, out):
    """Findings written as table rows, "| <id> | <kind> | what | ... |" (one app's older pages held 403, 60 of them
    under a bullet with no header line). Every cell after the kind goes in the text, so a row with an unescaped |
    loses no words. A table line in no findings table that starts with an id is read the same way, said.
    (rows, the lines read)"""
    tables, read = [], set()
    for tb in md.tables("\n".join(lines)):
        if tb["header"][:3] == ["id", "kind", "what"]:
            read |= {tb["line"], tb["line"] + 1}
            tables += [(r["_line"], tb["header"]) for r in tb["rows"]]
    tables += [(n, None) for n, ln in enumerate(lines, 1) if n not in read and ln.startswith("|")
               and TABLE_ID.fullmatch(md.split_row(ln)[0]) and n not in {t[0] for t in tables}]
    rows = []
    for n, header in sorted(tables):
        read.add(n)
        cells = md.split_row(lines[n - 1])
        # the id cell may be struck out and carry a mark: "~~f.<slug>~~ **FIXED by LB-52**"
        m = TABLE_ID.fullmatch(cells[0].strip())
        if not m or len(cells) < 3:
            out.row("findings", f"{os.path.basename(path)}:{n}", f"a findings table row with no finding id, not "
                    f"carried: {lines[n - 1][:80]!r}", "table row not carried", lost=True)
            continue
        if header and len(cells) == len(header):
            text = cells[2] + "".join(f" · {h}: {c}" for h, c in zip(header[3:], cells[3:]) if c.strip())
        else:
            text = " | ".join(cells[2:])
            out.row("findings", m.group(2), f"line {n} has {len(cells)} cells" + (
                f" under {len(header)} columns" if header else " and no table header") +
                "; every cell after the kind kept as the text", "table row with odd cells" if header else
                "table row with no header")
        rows.append(new_finding(m.group(2), m.group(3), cells[1].strip() or None, text.strip(), part, m.group(4),
                                bool(m.group(1))))
    return rows, read


def read_findings(path, part, skills, out):
    """The findings of one file: its bullets, and the rows of a findings table. A wrapped line joins the line
    above; an indented '- ' is an option."""
    rows, cur = [], None
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().splitlines()
    rows, read = table_findings(path, lines, part, out)
    for n, line in enumerate(lines, 1):
        m = FINDING.match(line) or FINDING_COLON.match(line) or FINDING_LATE_ID.match(line)
        if n in read:
            cur = None
        elif m:
            g = m.groupdict()
            cur = new_finding(g["id"], g["date"], g.get("label"), g["text"].strip(), part, g["mark"] or "",
                              bool(g.get("struck")))
            rows.append(cur)
        elif re.match(r"^- \S", line):
            # a top-level bullet in no finding shape is said, never skipped in silence; one that starts with a
            # finding id is a finding lost
            lost = bool(ID_BULLET.match(line))
            out.row("findings", f"{os.path.basename(path)}:{n}", f"bullet not in a finding shape, not carried: "
                    f"{line[:80]!r}", "finding not carried" if lost else "bullet not carried", lost=lost)
            cur = None
        elif cur and re.match(r"^\s+- ", line):
            cur["options"].append(line.strip()[2:].strip())
        elif cur and line.startswith((" ", "\t")) and line.strip():
            if cur["options"]:
                cur["options"][-1] += " " + line.strip()
            else:
                cur["text"] += " " + line.strip()
        else:
            cur = None
    for r in rows:
        r["found_by"] = found_by(r["text"], skills)
        label, mark, struck = r.pop("_label"), r.pop("_mark"), r.pop("_struck")
        if label:
            r["text"] = f"[{label}] {r['text']}"
            out.row("findings", r["id"], f"kind {label!r} is not in the spec; kind other, the label kept in text",
                    "kind other")
        if struck:
            r["status"], r["becomes"] = "dropped", STRUCK_BECOMES + (f": {mark}" if mark else "")
            out.row("findings", r["id"], "struck out; carried as dropped", "struck out")
        elif mark:
            out.row("findings", r["id"], f"the bullet is marked {mark!r} but carried as open", "marked after the id")
    return rows


def convert_findings(work, out):
    folder = os.path.join(work, "findings")
    if not os.path.isdir(folder):
        return []
    skills = set(os.listdir(SKILLS)) | OLD_SKILLS
    new, seen = [], {}
    for name in sorted(os.listdir(folder)):
        p = os.path.join(folder, name)
        if os.path.isdir(p) and name == CLOSED:
            files = [(os.path.join(p, f), f) for f in sorted(os.listdir(p)) if f.endswith(".md")]
        elif os.path.isdir(p):
            out.row("findings", f"{name}/", "a folder that is not closed/; not read", "folder not read")
            continue
        elif name == "README.md":
            print("findings: README.md is the folder's own notes, not read")
            continue
        elif name.endswith(".md"):
            files = [(p, name)]
        else:
            continue
        for path, fname in files:
            new += placed_findings(path, fname, name == CLOSED, skills, seen, out)
    return new


def placed_findings(path, name, closed, skills, seen, out):
    """The bullets of one file, with ids made unique against `seen`. A closed one is dropped, saying so."""
    new = []
    for r in read_findings(path, name[:-3], skills, out):
        if closed and r["status"] != "dropped":
            r["status"], r["becomes"] = "dropped", CLOSED_BECOMES
        if r["id"] in seen:
            same = {k: v for k, v in seen[r["id"]].items() if k != "part"} == \
                   {k: v for k, v in r.items() if k != "part"}
            if same:
                out.row("findings", r["id"], f"the same bullet again in {name}; kept once", "same bullet twice")
                continue
            n = 2
            while f"{r['id']}.{n}" in seen:
                n += 1
            out.row("findings", r["id"], f"a second bullet with this id in {name}; it is {r['id']}.{n}",
                    "id used twice")
            r["id"] = f"{r['id']}.{n}"
        seen[r["id"]] = r
        new.append(r)
    return new


# ---- lessons --------------------------------------------------------------------------------

def lesson_status(row, fix, out, rid):
    """status and its fields from the status cell, then the '-> #N' tail of the smallest fix."""
    cell = row["status"].strip()
    f = {}
    m = FILED.search(fix)
    if m:
        f["issue"] = int(m.group(1))
    low = cell.lower()
    if low == "open":
        status = "filed" if m else "open"
    elif low.startswith("fixed:") and cell[6:].strip():
        status, f["fault"] = "fixed", cell[6:].strip()
    elif low.startswith("not fixing:") and cell[11:].strip():
        status, f["reason"] = "not fixing", cell[11:].strip()
    elif low.startswith("filed:") and re.search(r"(\d+)\s*$", cell):
        status, f["issue"] = "filed", int(re.search(r"(\d+)\s*$", cell).group(1))
    else:
        status = "filed" if m else "open"
        f["reason"] = cell
        out.row("lessons", rid, f"status cell {cell!r} is none of the 4 shapes; {status}, the cell kept as reason",
                "odd status cell")
    return status, f


# a todo line under prose, by its cell count: the full row, the row with no status, and with no step either
SHORT_TODO_COLS = {7: ["id", "slice", "skill", "step", "what", "smallest fix", "status"],
                   6: ["id", "slice", "skill", "step", "what", "smallest fix"],
                   5: ["id", "slice", "skill", "what", "smallest fix"]}


def fit_cells(cells, line, n, cols, out, rid):
    """Cells of a todo line with more cells than its columns. A pipe inside a `code` span is text when that gives
    the right count; else the extra cells join the last column, so no words are lost. Said either way."""
    code = split_code_row(line)
    if len(code) == len(cols):
        out.row("lessons", rid, f"line {n} has {len(cells)} cells; read with each pipe inside `code` as text",
                "pipes inside code")
        return code
    out.row("lessons", rid, f"line {n} has {len(cells)} cells under {len(cols)} columns; the last "
            f"{len(cells) - len(cols) + 1} cells joined as {cols[-1]}", "extra cells joined")
    return cells[:len(cols) - 1] + [" | ".join(cells[len(cols) - 1:])]


def headerless_todo_rows(page, read, out):
    """Todo lines md.tables cannot see, as they sit under prose with no header line above them."""
    if not os.path.isfile(page):
        return []
    rows = []
    with open(page, encoding="utf-8") as fh:
        for n, line in enumerate(fh.read().splitlines(), 1):
            if n in read or not line.startswith("| todo."):
                continue
            cells = md.split_row(line)
            if len(cells) not in SHORT_TODO_COLS and len(split_code_row(line)) in SHORT_TODO_COLS:
                cells = split_code_row(line)
                out.row("lessons", cells[0], f"line {n} read with each pipe inside `code` as text", "pipes inside code")
            elif len(cells) > max(SHORT_TODO_COLS):
                cells = fit_cells(cells, line, n, SHORT_TODO_COLS[max(SHORT_TODO_COLS)], out, cells[0])
            cols = SHORT_TODO_COLS.get(len(cells))
            if not cols:
                out.row("lessons", cells[0], f"line {n} has {len(cells)} cells and no table header; cannot place",
                        "cannot place", lost=True)
                continue
            out.row("lessons", cells[0], f"line {n} has no table header; read as {' | '.join(cols)}",
                    f"row with no table header, {len(cells)} cells")
            rows.append(dict({"step": "", "status": "open"}, **dict(zip(cols, cells)), _line=n))
    return rows


def line_dates(page, repo):
    """{line number: the date the line was written}, from git blame of the page's own text. A line no commit
    holds yet is left out. {} when git cannot blame it."""
    if repo:
        cmd = ["git", "-C", repo[0], "blame", "--line-porcelain", "--contents", page, "--",
               os.path.relpath(page, repo[1])]
    else:
        cmd = ["git", "-C", os.path.dirname(page), "blame", "--line-porcelain", "--contents", page, "--",
               os.path.basename(page)]
    got = subprocess.run(cmd, capture_output=True, text=True, check=False)
    dates, line, sha, t = {}, 0, "", 0
    for ln in got.stdout.splitlines() if got.returncode == 0 else []:
        head = re.match(r"^([0-9a-f]{40}) \d+ (\d+)", ln)
        if head:
            sha, line = head.group(1), int(head.group(2))
        elif ln.startswith("author-time "):
            t = int(ln.split()[1])
        elif ln.startswith("author-tz ") and sha.strip("0"):
            tz = ln.split()[1]
            off = (1 if tz[0] == "+" else -1) * (int(tz[1:3]) * 60 + int(tz[3:5]))
            dates[line] = datetime.datetime.fromtimestamp(t, datetime.timezone(datetime.timedelta(minutes=off))) \
                .date().isoformat()
    return dates


def convert_lessons(work, repo, out):
    page = os.path.join(work, "notes", "skills-todo.md")
    rows, bad = read_table_rows(page, skills_todo.TODO_HEADER)
    lines = []
    if os.path.isfile(page):
        with open(page, encoding="utf-8") as fh:
            lines = fh.read().splitlines()
    by_line = {r["_line"]: r for r in rows}
    for line, raw in bad:
        cells = md.split_row(raw)
        if len(cells) > len(skills_todo.TODO_HEADER):
            cells = fit_cells(cells, raw, line, skills_todo.TODO_HEADER, out, cells[0])
            by_line[line].update(zip(skills_todo.TODO_HEADER, cells))
        else:
            out.row("lessons", f"line {line}", "the row has the wrong number of cells, read padded")
    rows += headerless_todo_rows(page, set(by_line), out)
    todo_lines = {n for n, ln in enumerate(lines, 1) if ln.startswith("| todo.")}   # each said above
    say_unread("lessons", page, table_lines(page, [skills_todo.TODO_HEADER]) | todo_lines, out, prose_lost=True)
    went = sum(1 for d, _s, names in os.walk(work) for n in names if n == skills_todo.WENT_FILE)
    print(f"lessons: {went} went-wrong.md files add no row; each only points at todo ids")
    if not rows:
        return []
    date = file_date(page, repo, "lessons")
    dates = line_dates(page, repo)
    print(f"lessons: {sum(1 for r in rows if r['_line'] in dates)} rows dated by git blame of their own line, "
          f"{sum(1 for r in rows if r['_line'] not in dates)} by the page's last commit")
    text = "\n".join(lines)
    groups = collections.defaultdict(list)
    for r in rows:
        groups[r["id"].strip()].append(r)
    new = []
    for rid, group in groups.items():
        keep = [group[0]]
        for r in group[1:]:
            twin = next((k for k in keep if all(k[c].strip() == r[c].strip() for c in ("slice", "skill", "step", "what"))
                         and FILED.sub("", k["smallest fix"]).strip() == FILED.sub("", r["smallest fix"]).strip()),
                        None)
            if twin is None:
                keep.append(r)
                continue
            if FILED.search(r["smallest fix"]) and not FILED.search(twin["smallest fix"]) or \
                    twin["status"].strip() == "open" and r["status"].strip() != "open":
                keep[keep.index(twin)] = r
            out.row("lessons", rid, f"lines {twin['_line']} and {r['_line']} are one lesson; merged", "merged twin")
        for n, r in enumerate(keep):
            lid = rid
            if n:
                lid = skills_todo.new_id(r["skill"], r["step"], r["what"], text + " ".join(x["id"] for x in new))
                out.row("lessons", rid, f"line {r['_line']} is another lesson under this id; it is {lid}",
                        "id used twice, new id")
            fix = r["smallest fix"]
            status, extra = lesson_status(r, fix, out, lid)
            row = {"id": lid, "skill": r["skill"].strip(), "step": r["step"].strip(), "what": r["what"],
                   "smallest_fix": FILED.sub("", fix).strip(),
                   "evidence": [r["slice"].strip()] if r["slice"].strip() else [], "date": dates.get(r["_line"], date),
                   "status": status}
            row.update(extra)
            new.append(row)
    return new


# ---- main -----------------------------------------------------------------------------------

def place(kind, rows, out):
    """The rows that fit the spec. A row that does not is printed with its faults, never written."""
    good = []
    for r in rows:
        f = data.faults(kind, [r])
        if f:
            out.row(kind, r.get("id"), "cannot place: " + "; ".join(f), "cannot place", lost=True)
        else:
            good.append(r)
    return good


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("book")
    ap.add_argument("work")
    ap.add_argument("--repo", help="the git checkout that holds book and work, when they are a copy")
    a = ap.parse_args(argv)
    book, work = os.path.abspath(a.book), os.path.abspath(a.work)
    repo = (a.repo, os.path.dirname(book)) if a.repo else None
    out = Out()
    B = parse(book)
    proofs, runs = convert_proofs(book, B, repo, out)
    made = {"proofs": proofs, "runs": runs, "states": convert_states(book, out), "answers": convert_answers(work, B, out),
            "gaps": convert_gaps(work, out), "findings": convert_findings(work, out),
            "lessons": convert_lessons(work, repo, out)}
    for kind, rows in made.items():
        good = place(kind, rows, out)
        if kind == "runs" and not good:
            print("convert runs: no last run to carry, no file written")
            continue
        data.save(book, kind, good)
        print(f"convert {kind}: {len(good)} rows written, {len(rows) - len(good)} not placed")
    print("tickets: no old shape, no file written")
    for (kind, reason), n in sorted(out.counts.items()):
        print(f"count {kind} {reason}: {n}")
    bad = 0
    for kind, n, f in data.check(book):
        if f:
            bad += 1
            print(f"{kind} FAULT " + " | ".join(f[:5]))
        elif kind != "cross":
            print(f"{kind} ok {n} rows")
    if bad:
        return 1
    refused = [line for line in out.lost if ": cannot place" in line]
    if refused:
        print(f"\nkept the old pages: data.py refused {len(refused)} rows. Fix each in the old pages, then run convert "
              "again:")
        for line in refused:
            print(f"  refused: {line}")
        return 1
    keep = os.path.join(work, "notes", BEFORE_DATA)
    for path in old_files(book, work):
        dest = os.path.join(keep, os.path.basename(path))
        os.makedirs(keep, exist_ok=True)
        os.replace(path, dest)
        print(f"moved {os.path.relpath(path)} to {os.path.relpath(dest)}: its rows are in data/ now")
    for line in out.lost:
        print(f"  only in {BEFORE_DATA}/: {line}")
    if out.lost:
        print(f"{len(out.lost)} lines are in no data file; their words stay in {os.path.relpath(keep)}, which no "
              "script reads")
    return 0


BEFORE_DATA = "before-data"


def old_files(book, work):
    """The old pages this script moved into data/ and nothing reads any more. They move to
    <work>/notes/before-data/, never deleted, so a line no reader took (one app wrote 359 lessons as prose) keeps
    its words, and the book check (K05) no longer finds proofs.md in the book. The gap list's done/ files stay:
    scan-gaps' join still rebuilds the gap list from them."""
    paths = [os.path.join(book, "proofs.md"), os.path.join(work, "pm", "answers.md"),
             os.path.join(work, "notes", "skills-todo.md"), os.path.join(work, "gaps", "gaps.json")]
    return [p for p in paths if os.path.isfile(p)]


if __name__ == "__main__":
    sys.exit(main())
