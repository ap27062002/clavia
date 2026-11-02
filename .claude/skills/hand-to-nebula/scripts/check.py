"""Check nebula-brief.md for one slice.

Run:  python3 check.py <slice-dir> --book <book-dir> [--results <dir> [--after-release]]

Prints one line per check: <CHECK-ID> <block|report> <count> <first 5 failing>.
Exit code 1 when any blocking count is above 0.
With --results, also checks the UnifyApps Headless reports saved after the build (one JSON file per brief).
Build briefs (side backend or frontend) run before release-to-test (S7), so --results checks only their tasks.
Test briefs run after S7; add --after-release to check their reports too.
"""
import argparse
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.realpath(__file__)))
from common import (RAN_WORDS, BACKEND_PARTS, BACKEND_SETUP_WORDS, BACKEND_TEST_AGENT, BRIEF_KEYS,  # noqa: E402
                    BRIEF_SECTIONS, CARES, EXTRA_CARES, KEEP_AS_IS, KINDS_OF_AGENT, PLACEHOLDER, READS_OF_AGENT,
                    RELEASE_KINDS, SCREEN_TEST_AGENT, SIDE_OF_AGENT, SIDES, SIDES_OF_AGENT, SRC, TABLE_OF,
                    PASS_WORDS, REVIEW_CLOSED, SAVE_ONLY_READS, BookText, entity_kind, id_list, is_na, limit_care, limits_for,
                    norm, read_briefs, read_limits, read_proof_tests, read_proofs, read_tasks)
# H16 reads the agent rule from the files itself: the tasks.md agent cell and the proofs.md oracle, setup and
# action cells. It never calls test_agents, which draft.py uses (LINE.md, lesson 9).


def run(slice_dir, book_dir, results=None, after_release=False):
    tasks = read_tasks(os.path.join(slice_dir, "tasks.md"))
    proofs = read_proofs(os.path.join(slice_dir, "proofs.md"))
    proof_tests = read_proof_tests(os.path.join(slice_dir, "proofs.md"))
    book = BookText(book_dir, os.path.join(slice_dir, "chg.md"), os.path.join(slice_dir, "cases.md"))
    doc = read_briefs(os.path.join(slice_dir, "nebula-brief.md"))
    by_task = {t["id"]: t for t in tasks}
    out = []

    def add(cid, what, fails, blocking=True):
        out.append((cid, "block" if blocking else "report", what, list(fails)))

    briefs = doc["briefs"]
    hazards = {h["id"]: h for h in doc["hazards"]}
    limits = read_limits(slice_dir)
    limit_ids = {lim["id"].strip() for lim in limits}
    meta = {b["head_id"]: b["meta"] for b in briefs}
    home = {}
    twice = []
    for b in briefs:
        for t in id_list(b["meta"].get("tasks")):
            if t in home:
                twice.append(f"{t} in {home[t]} and {b['head_id']}")
            home[t] = b["head_id"]

    # H01 every task has exactly one brief
    add("H01", "task with no brief, or in two briefs",
        [f"{t['id']}: no brief" for t in tasks if t["id"] not in home] + twice +
        [f"{t}: not in tasks.md" for t in home if t not in by_task])

    # H02 every brief names a proof
    add("H02", "brief names no proof", [b["head_id"] for b in briefs if not id_list(b["meta"].get("proofs"))])

    # H03 every proof a brief names is in proofs.md, and its locked result is quoted word for word
    bad = []
    for b in briefs:
        named = id_list(b["meta"].get("proofs"))
        rows = {r["proof"]: r["locked result"] for r in rows_of(b, "Proofs it must pass")}
        for p in named:
            if p not in proofs:
                bad.append(f"{b['head_id']}: {p} not in proofs.md")
            elif p not in rows:
                bad.append(f"{b['head_id']}: {p} has no row under Proofs it must pass")
            elif norm(rows[p]) != norm(proofs[p]):
                bad.append(f"{b['head_id']}: {p} locked result differs from proofs.md")
        for p in rows:
            if p not in named:
                bad.append(f"{b['head_id']}: {p} has a row but is not in the brief block")
    add("H03", "proof missing from proofs.md, or quoted wrong", bad)

    # H04 every proof of a task is in that task's brief
    add("H04", "a task's proof is not in its brief",
        [f"{t['id']}: {p}" for t in tasks if t["id"] in home for p in t["proofs"]
         if p not in id_list(meta[home[t["id"]]].get("proofs"))] +
        [f"{t['id']}: task names no proof" for t in tasks if not t["proofs"]])

    # H05 every id under How to think exists in the book, the change note or cases.md, quoted word for word
    bad = []
    for b in briefs:
        for r in rows_of(b, "How to think about it"):
            i = r["id"]
            if not book.has(i):
                bad.append(f"{b['head_id']}: {i} not in the book, chg.md or cases.md")
            elif norm(r["text in the book"]) != norm(book.quote(i)):
                bad.append(f"{b['head_id']}: {i} text differs from the book")
            if r["role"] not in ("build", "keep"):
                bad.append(f"{b['head_id']}: {i} role '{r['role']}' is not build or keep")
    add("H05", "rule or row id not in the book, or quoted wrong", bad)

    # H06 every row a task names is under How to think in its brief, as build;
    #     every ripple and part-way row of an action the task builds is there too, as keep or build;
    #     a task that names only `a~<holder>` rows gets only the rows of `a` at those holders (keep_rows_for)
    bad = []
    for t in tasks:
        b = brief_of(briefs, home.get(t["id"]))
        if not b:
            continue
        have = {r["id"]: r["role"] for r in rows_of(b, "How to think about it")}
        for r in t["rows"]:
            if have.get(r) != "build":
                bad.append(f"{t['id']}: {r} not under How to think in {b['head_id']} as build")
        for k, a in book.keep_rows_for(t["rows"]).items():
            if k not in have:
                bad.append(f"{b['head_id']}: {k} (a row of {a}) is missing")
    add("H06", "a task's row, or a row of a touched action, is missing from its brief", bad)

    # H07 one agent per brief; every task's side is the agent's side
    bad = []
    for b in briefs:
        ag, side = b["meta"].get("agent", ""), b["meta"].get("side", "")
        if ag not in SIDE_OF_AGENT:
            bad.append(f"{b['head_id']}: agent '{ag}' is not one UnifyApps Headless agent")
            continue
        if side not in SIDES_OF_AGENT[ag]:
            bad.append(f"{b['head_id']}: side '{side}' but {ag} is {SIDE_OF_AGENT[ag]}")
        for t in id_list(b["meta"].get("tasks")):
            ts = by_task.get(t, {}).get("side")
            if ts not in SIDES:
                bad.append(f"{t}: side '{ts}' is not backend, frontend, test or move")
            elif ts != side or ts not in SIDES_OF_AGENT[ag]:
                bad.append(f"{b['head_id']}: {t} is {ts}, but the brief is {side} with {ag}")
    add("H07", "brief mixes sides, or a task goes to an agent of another side", bad)

    # H08 each UnifyApps Headless kind is one the agent builds; no release kinds
    bad = []
    for b in briefs:
        ag = b["meta"].get("agent", "")
        for r in rows_of(b, "What to build"):
            k = r["nebula kind"]
            if k in RELEASE_KINDS:
                bad.append(f"{b['head_id']}: {r['task']} is a release ({k}); release-to-test does it")
            elif k not in KINDS_OF_AGENT.get(ag, set()):
                bad.append(f"{b['head_id']}: {r['task']} kind '{k}' is not built by {ag}")
        built = {r["task"] for r in rows_of(b, "What to build")}
        for t in id_list(b["meta"].get("tasks")):
            if t not in built:
                bad.append(f"{b['head_id']}: {t} has no row under What to build")
    add("H08", "UnifyApps Headless kind the agent does not build, or a release", bad)

    # H09 build order: a brief comes after every brief that holds a task it needs
    bad = []
    for b in briefs:
        try:
            w = int(b["meta"].get("wave", "0"))
        except ValueError:
            bad.append(f"{b['head_id']}: wave is not a number")
            continue
        waits = set(id_list(b["meta"].get("waits_on")))
        for t in id_list(b["meta"].get("tasks")):
            for n in by_task.get(t, {}).get("needs", []):
                hb = home.get(n)
                if not hb or hb == b["head_id"]:
                    continue
                if int(meta[hb].get("wave", "0") or 0) >= w:
                    bad.append(f"{b['head_id']}: wave {w} but {t} needs {n} in {hb} (wave {meta[hb].get('wave')})")
                if hb not in waits:
                    bad.append(f"{b['head_id']}: waits_on does not name {hb}")
    add("H09", "brief is not after a brief it needs", bad)

    # H10 the care table answers every care, each with a line or n/a; a line has a source
    bad = []
    for b in briefs:
        rows = rows_of(b, "What to take care of")
        got = [r["care"] for r in rows]
        for c in CARES:
            if c not in got:
                bad.append(f"{b['head_id']}: no {c} row")
        for r in rows:
            if r["care"] in hazards or r["care"] in limit_ids:
                continue
            if r["care"] not in CARES and r["care"] not in EXTRA_CARES:
                bad.append(f"{b['head_id']}: care '{r['care']}' is not on the list")
            if is_na(r["for this build"]):
                continue
            src = r["source"].strip()
            ok = bool(SRC.search(src)) or any(book.has(i) for i in re.findall(r"see (\S+)", src))
            if not ok:
                bad.append(f"{b['head_id']}: {r['care']} has no code quote or 'see <book id>' source")
    add("H10", "care missing, or a care line with no source", bad)

    # H11 every task has a read-back row, read with a tool of its own agent
    bad = []
    for b in briefs:
        ag = b["meta"].get("agent", "")
        rows = rows_of(b, "Read-back evidence to return")
        have = {r["task"] for r in rows}
        for t in id_list(b["meta"].get("tasks")):
            if t not in have:
                bad.append(f"{b['head_id']}: {t} has no read-back row")
        for r in rows:
            tools = re.findall(r"[a-z][a-z_-]+", r["read with"])
            if not any(x in READS_OF_AGENT.get(ag, set()) for x in tools):
                bad.append(f"{b['head_id']}: {r['task']} reads with '{r['read with']}', not a read {ag} has")
            # e2e2.34: deliver_steps is a write. It shows the test case was saved, never that a proof passed,
            # and never a stored row, an api reply or a run.
            if tools and set(tools) <= SAVE_ONLY_READS:
                if PASS_WORDS.search(r["the read-back must show"]):
                    bad.append(f"{b['head_id']}: {r['task']} reads with {r['read with']}, which shows only that "
                               f"the test is saved; a pass comes from prove (S8)")
                oracles = {o.strip() for p in by_task.get(r["task"], {}).get("proofs", [])
                           for o in proof_tests.get(p, {}).get("oracle", "").split(",")}
                if oracles & {"stored", "api", "run"}:
                    bad.append(f"{b['head_id']}: {r['task']} proves {', '.join(sorted(oracles & {'stored', 'api', 'run'}))}"
                               f", but {r['read with']} cannot read it")
    add("H11", "task with no read-back, a read another agent owns, or a save (deliver_steps) used as a read", bad)

    # H12 shape: front matter, sections in order, brief block keys, no blank cell, no fill mark, prose, a not-to-touch line
    bad = list(doc["bad"])
    fm = doc["fm"]
    for k in ("id", "kind", "slice", "status"):
        if not fm.get(k):
            bad.append(f"front matter has no {k}")
    if fm.get("kind") and fm["kind"] != "nebula-brief":
        bad.append("front matter kind is not nebula-brief")
    for ln in doc["text"].splitlines():
        if ln.startswith("## ") and not ln.startswith("## brief."):
            bad.append(f"'{ln}': every ## heading is one UnifyApps Headless agent call (## brief.<n> · <title>)")
    if PLACEHOLDER.search(doc["text"]):
        bad.append(f"{len(PLACEHOLDER.findall(doc['text']))} fill marks left")
    for b in briefs:
        bid = b["head_id"]
        if b["meta"].get("id") != bid:
            bad.append(f"{bid}: brief block id is not the heading id")
        for k in BRIEF_KEYS:
            if k not in b["meta"]:
                bad.append(f"{bid}: brief block has no {k}")
        if b["sections"] != BRIEF_SECTIONS:
            bad.append(f"{bid}: sections {b['sections']} are not {BRIEF_SECTIONS}")
        for name, want in TABLE_OF.items():
            tb = b["tables"].get(name)
            if not tb:
                bad.append(f"{bid}: {name} has no table")
            elif tb["header"] != want:
                bad.append(f"{bid}: {name} table header is not '{' | '.join(want)}'")
            else:
                for r in tb["rows"]:
                    for k in want:
                        if not r.get(k, "").strip():
                            bad.append(f"{bid}: {name} row {r.get(want[0])} has a blank {k}")
        for r in rows_of(b, "How to think about it"):
            m = r["what it means for this build"].strip().lower()
            if r["role"] == "build" and m in (KEEP_AS_IS, "", "n/a"):
                bad.append(f"{bid}: {r['id']} is a build row but says what it means for this build: '{m}'")
        prose = [ln for ln in b["prose"].get("How to think about it", "").splitlines()
                 if ln.strip() and not ln.startswith("|")]
        if not prose:
            bad.append(f"{bid}: How to think about it has no sentences under the table")
        lines = [ln for ln in b["prose"].get("What not to touch", "").splitlines() if ln.startswith("- ")]
        if not lines:
            bad.append(f"{bid}: What not to touch has no line")
    add("H12", "shape fault, blank cell or fill mark", bad)

    # H16 a test task goes to the agent that can make its proof's setup. The brief's agent is the one the
    #     tasks.md row names; a screen-only proof goes to the UI test author; a proof with a stored, api or run
    #     part, or a setup that needs the engine, a timer or a worker, has a test brief for the automation agent.
    bad = []
    agents_of_proof = {}
    for t in tasks:
        if entity_kind(t["entity"]) != "test" or t["id"] not in home:
            continue
        got = meta[home[t["id"]]].get("agent", "")
        if t["agent"] and got != t["agent"]:
            bad.append(f"{t['id']}: tasks.md names {t['agent']}, but {home[t['id']]} sends it to {got}")
        if got not in (SCREEN_TEST_AGENT, BACKEND_TEST_AGENT):
            bad.append(f"{t['id']}: {home[t['id']]} sends a test to {got}, which runs no tests")
        for p in t["proofs"]:
            agents_of_proof.setdefault(p, set()).add(got)
    for p, got in agents_of_proof.items():
        cells = proof_tests.get(p, {"oracle": "", "setup": "", "action": ""})
        parts = {x.strip().lower() for x in cells["oracle"].split(",") if x.strip()}
        backend = parts & BACKEND_PARTS or BACKEND_SETUP_WORDS.search(cells["setup"] + " " + cells["action"])
        screen = "screen" in parts or not parts
        if backend and BACKEND_TEST_AGENT not in got:
            bad.append(f"{p}: oracle '{cells['oracle']}' needs a backend test run, but its test briefs go only to "
                       f"{', '.join(sorted(got))}")
        if not screen and SCREEN_TEST_AGENT in got:
            bad.append(f"{p}: oracle '{cells['oracle']}' has no screen part, but a test brief sends it to "
                       f"{SCREEN_TEST_AGENT}")
        if not backend and BACKEND_TEST_AGENT in got:
            bad.append(f"{p}: a screen proof whose setup needs no backend run is sent to {BACKEND_TEST_AGENT}")
    add("H16", "test task sent to an agent that cannot make its proof's setup", bad)

    # H17 every person's answer a task waits on (tasks.md 'waits on') is named in its brief's questions
    add("H17", "a task waits on a person's answer that its brief does not name",
        [f"{t['id']}: waits on {q}, but {home[t['id']]} has no 'questions: [{q}]'" for t in tasks
         if t["id"] in home for q in t["waits_on"] if q not in id_list(meta[home[t["id"]]].get("questions"))])

    # H18 every brief carries every known hazard, with its text and its exact search, as a care row
    bad = []
    for b in briefs:
        have = {r["care"]: r for r in rows_of(b, "What to take care of")}
        for hid, h in hazards.items():
            r = have.get(hid)
            if not r:
                bad.append(f"{b['head_id']}: no {hid} row")
            elif norm(r["for this build"]) != norm(h["hazard"]) or \
                    r["source"].strip() != f"search: {h['search'].strip()}":
                bad.append(f"{b['head_id']}: {hid} row is not the hazard and 'search: {h['search'].strip()}' word for word")
    add("H18", "a brief does not carry a known hazard with its exact search", bad)

    # H19 every brief carries every row of <work>/tool-limits.md whose tool its agent uses, word for word (#9)
    bad = []
    for b in briefs:
        have = {r["care"]: r for r in rows_of(b, "What to take care of")}
        for lim in limits_for(b["meta"].get("agent", ""), limits):
            care, line, src = limit_care(lim)
            r = have.get(care)
            if not r:
                bad.append(f"{b['head_id']}: no {care} row ({lim['tool'].strip()} limit)")
            elif norm(r["for this build"]) != norm(line) or norm(r["source"]) != norm(src):
                bad.append(f"{b['head_id']}: {care} row is not the limit, 'Do instead' and '{src}' word for word")
    add("H19", "a brief does not carry a recorded limit of a tool it uses", bad)

    # H13 one scenario per test brief; one app per code app brief
    bad = []
    for b in briefs:
        ag = b["meta"].get("agent", "")
        ts = id_list(b["meta"].get("tasks"))
        if (ag == "ua:test-author-agent" or b["meta"].get("side") == "test") and len(ts) != 1:
            bad.append(f"{b['head_id']}: a test brief proves one test task; it has {len(ts)}")
        if ag == "ua:code-app-agent":
            apps = {by_task.get(t, {}).get("entity", "") for t in ts}
            if len(apps) > 1:
                bad.append(f"{b['head_id']}: a code-app-agent call works on one app; it has {sorted(apps)}")
    add("H13", "test brief with more than one scenario, or code app brief with two apps", bad)

    # H14 the build order table and the task map agree with the brief blocks
    bad = []
    order = {r["brief"]: r for r in doc["order"]}
    for b in briefs:
        r = order.get(b["head_id"])
        if not r:
            bad.append(f"{b['head_id']}: not in Build order")
            continue
        if r["agent"] != b["meta"].get("agent") or r["wave"] != b["meta"].get("wave") or \
                set(id_list(r["tasks"])) != set(id_list(b["meta"].get("tasks"))) or \
                set(id_list(r["waits on"])) != set(id_list(b["meta"].get("waits_on"))):
            bad.append(f"{b['head_id']}: Build order row differs from the brief block")
    for x in order:
        if x not in meta:
            bad.append(f"{x}: in Build order but has no brief")
    seen = {}
    for r in doc["map"]:
        seen[r["task"]] = r
        if home.get(r["task"]) != r["brief"]:
            bad.append(f"{r['task']}: task map says {r['brief']}, brief blocks say {home.get(r['task'])}")
    bad += [f"{t['id']}: not in the task map" for t in tasks if t["id"] not in seen]
    add("H14", "build order or task map differs from the briefs", bad)

    # reports
    named = {p for b in briefs for p in id_list(b["meta"].get("proofs"))}
    add("R01", "proof in proofs.md that no brief names", sorted(set(proofs) - named), blocking=False)
    add("R02", "backend brief where every care is n/a",
        [b["head_id"] for b in briefs if SIDE_OF_AGENT.get(b["meta"].get("agent")) == "backend" and
         all(is_na(r["for this build"]) for r in rows_of(b, "What to take care of") if r["care"] in CARES)],
        blocking=False)
    add("R03", "build row whose book status is unknown or conflict (an open question)",
        sorted({f"{b['head_id']}: {r['id']}" for b in briefs for r in rows_of(b, "How to think about it")
                if r["role"] == "build" and book.status.get(r["id"]) in ("unknown", "conflict")}), blocking=False)
    rv = os.path.join(slice_dir, "brief-review.md")
    open_rows = []
    if os.path.exists(rv):
        for ln in open(rv):
            cells = [c.strip() for c in ln.strip().strip("|").split("|")]
            # e2e2.34: with no round 2, the writer closes what it fixed ("fixed by writer: <brief, row, what
            # changed>") and what went back ("sent to <step>: <why>"). Any other status but a reviewer's
            # "fixed" stays open, so a fixed finding no longer counts as open for ever.
            if len(cells) == 6 and cells[0].startswith("rv") and cells[4] == "yes" and \
                    not REVIEW_CLOSED.match(cells[5]):
                open_rows.append(f"{cells[0]} ({cells[5] or 'no status'})")
    add("R04", "blocking review finding still open (status not 'fixed', 'fixed by writer: <what>' or "
        "'sent to <step>: <why>')", open_rows, blocking=False)

    if results:
        add("H15", "task with no ok UnifyApps Headless report, or an ok report with no read-back naming it",
            check_results(results, tasks, home, after_release, sorted(hazards)))
    return out


def check_results(results, tasks, home, after_release=False, hazard_ids=()):
    """Each saved UnifyApps Headless report: {"tasks":[{"id","status","readBack":[...],"hazards":{<id>: <what the search
    returned>}}]} keyed by our task id. Before release (the default) only build tasks need a report: test
    briefs run after S7."""
    got, bad = {}, []
    ours = {t["id"] for t in tasks}
    for p in sorted(glob.glob(os.path.join(results, "*.json"))):
        try:
            data = json.load(open(p))
        except ValueError:
            return [f"{os.path.basename(p)}: not JSON"]
        for e in data.get("tasks", []):
            if e.get("id") not in ours:
                bad.append(f"{os.path.basename(p)}: entry id '{e.get('id')}' is not a task id of tasks.md; "
                           f"save each entry with our task id")
            got[e.get("id")] = e
    for t in tasks:
        if t["side"] == "test" and not after_release:
            continue
        e = got.get(t["id"])
        unanswered = [h for h in hazard_ids if e and not str((e.get("hazards") or {}).get(h, "")).strip()]
        if not e:
            bad.append(f"{t['id']}: no report")
        elif e.get("status") != "ok":
            bad.append(f"{t['id']}: status {e.get('status')}")
        elif not e.get("readBack"):
            bad.append(f"{t['id']}: ok with no read-back line")
        elif unanswered:
            bad.append(f"{t['id']}: the report does not say what the search returned for {', '.join(unanswered)}")
        elif t["side"] == "move":
            rb = " ".join(str(x) for x in (e.get("readBack") or []))
            m = RAN_WORDS.search(rb)
            if m:
                bad.append(f"{t['id']}: a move task's report says '{m.group(0)}': S6 builds the one-off and never "
                           "runs it; release-to-test (S7) runs it after the person's answer")
    return bad


def rows_of(b, name):
    tb = b["tables"].get(name)
    if not tb or tb["header"] != TABLE_OF[name]:
        return []
    return tb["rows"]


def brief_of(briefs, bid):
    return next((b for b in briefs if b["head_id"] == bid), None)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("slice_dir")
    ap.add_argument("--book", required=True)
    ap.add_argument("--results")
    ap.add_argument("--after-release", action="store_true",
                    help="with --results: also check the test briefs' reports (they run after S7)")
    a = ap.parse_args()
    out = run(a.slice_dir, a.book, a.results, a.after_release)
    blocked = 0
    for cid, level, what, fails in out:
        print(f"{cid} {level} {len(fails)} {fails[:5]}  # {what}")
        if level == "block" and fails:
            blocked += 1
    print(f"{'FAIL' if blocked else 'PASS'}: {blocked} blocking checks failed")
    sys.exit(1 if blocked else 0)


if __name__ == "__main__":
    main()
