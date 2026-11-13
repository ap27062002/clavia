#!/usr/bin/env python3
"""Tests for lead-loop's nightly scripts, each with a planted fault on the Taskboard sample.

    python3 test_nightly.py
"""
import contextlib
import glob
import importlib.util
import io
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
SKILL = os.path.dirname(HERE)
SKILLS = os.path.dirname(SKILL)
PLUGIN = os.path.dirname(SKILLS)
sys.path.insert(0, os.path.join(PLUGIN, "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
FIX = os.path.join(SKILL, "fixtures", "nightly")
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(FIX, "repo", "product-book.json")
FAILS = []


def check(name, cond):
    print(("ok   " if cond else "FAIL ") + name)
    if not cond:
        FAILS.append(name)


def load(name):
    spec = importlib.util.spec_from_file_location("nightly_" + name, os.path.join(HERE, name + ".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def test_no_skill_names_the_old_findings_file():
    out = subprocess.run(["git", "grep", "-n", "findings.md", "--", "skills"], cwd=PLUGIN,
                         capture_output=True, text=True).stdout.splitlines()
    left = [l for l in out if not re.search(r"round-\d+-findings\.md|finders/findings\.md|test_nightly\.py", l)]
    check(f"no skill names <work>/findings.md any more (left: {left[:3]})", left == [])


def test_pick_feature():
    pf = load("pick_feature")
    book = os.path.join(FIX, "repo", "prd")
    found = pf.features(book)
    ids = [f[0] for f in found]
    check(f"the features are the live feature pages, in book order ({ids})",
          ids == ["feat.projects", "feat.tasks", "feat.people", "feat.labels"])
    check("each feature knows its part folder", dict((f[0], f[1]) for f in found)["feat.tasks"] == "part-2-tasks")
    check("a feature never reviewed comes first, in book order", pf.pick(ids, {}) == "feat.projects")
    last = {"feat.projects": "2026-10-20", "feat.tasks": "2026-10-18", "feat.people": "2026-10-19", "feat.labels": "2026-10-21"}
    check("then the one reviewed longest ago", pf.pick(ids, last) == "feat.tasks")
    check("planted: a feature never reviewed beats an old one", pf.pick(ids, dict(last, **{"feat.labels": ""})) == "feat.labels"
          and pf.pick(ids, {k: v for k, v in last.items() if k != "feat.people"}) == "feat.people")
    check("a tie goes to book order", pf.pick(ids, dict.fromkeys(ids, "2026-10-20")) == "feat.projects")
    B = pf.parse.parse(book)
    check("a feature's actions are the ones whose home feature it is", pf.feature_actions(B, "feat.tasks") == ["task.task-delete"])
    check("the pages are the feature page, its action pages and the screens that call them",
          pf.feature_pages(B, "feat.tasks", "part-2-tasks/feature-tasks.md")
          == ["part-2-tasks/feature-tasks.md", "part-2-tasks/task/task-delete.md", "screens/tasks.md"])
    check("planted: another feature never gets the screen page",
          "screens/tasks.md" not in pf.feature_pages(B, "feat.labels", "part-4-labels/feature-labels.md"))
    homes = pf.thing_homes(B)
    check(f"planted: a thing with no feature action goes to the first live feature its page lists ({homes})",
          homes.get("person") == "feat.labels" and pf.home_feature(B, "person.f.name", homes) == "feat.labels")
    check("planted: a thing whose page lists none goes to the first feature of its part",
          homes.get("project") == "feat.projects" and "part-1-projects/project/00-about.md"
          in pf.feature_pages(B, "feat.projects", "part-1-projects/feature-projects.md"))
    check("planted: a row on a removed action goes to its thing's feature",
          pf.home_feature(B, "task.task-archive.r.x", homes) == "feat.tasks" and "task.task-archive" not in pf.feature_actions(B, "feat.tasks"))
    check("an action's rows go to its own home feature; a screen id has none",
          pf.home_feature(B, "task.task-delete.r.confirm", homes) == "feat.tasks" and pf.home_feature(B, "screen.tasks.delete", homes) is None)


def nightly_work():
    td = tempfile.mkdtemp(prefix="nightly-")
    work = os.path.join(td, "prd-work")
    os.makedirs(os.path.join(work, "gaps", "done"))
    os.makedirs(os.path.join(work, "findings"))
    return work


def night_book():
    """The sample book of the night's fixtures, as code_findings.py reads it."""
    return load("code_findings")._scan_common().parse(os.path.join(FIX, "repo", "prd"))


def test_code_findings_home_feature():
    """#198: a gap row from the night had no feature, so G12 blocked the PR that changed the list."""
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        gap = json.load(fh)[0]
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    B = night_book()
    home = B["actions"]["task.task-delete"]["feature"]
    got = cf.route([gap, dict(gap, id="t1", book_id="task.f.none-such", slice="slice.task-t1"),
                    dict(gap, id="c1", book_id="nothing.at.all", slice="slice.nothing-c1"),
                    dict(gap, id="c2", book_id="nothing.at.all.two", slice="slice.nothing-c2", feature=home),
                    dict(gap, id="c3", book_id="nothing.at.all.three", slice="slice.nothing-c3", feature="feat.tasks.scope.gone")],
                   nightly_work(), "part-2-tasks", "2026-10-27", alias_map, B)
    rows = {r["id"].rsplit(":", 1)[-1]: r for r in got["gap_rows"]}
    why = {r["id"]: r["why"] for r in got["refused"]}
    check(f"planted: a finding on an action page gets that page's feature ({rows.get('n1', {}).get('feature')})",
          bool(home) and rows.get("n1", {}).get("feature") == home)
    check("planted: a finding on a thing gets its thing's feature", rows.get("t1", {}).get("feature") == home)
    check(f"planted: a finding the book gives no home is refused, not written to block the list later ({why.get('c1')})",
          "G12" in why.get("c1", "") and "c1" not in rows)
    check("planted: the judge may name the feature of a finding the book gives no home", rows.get("c2", {}).get("feature") == home)
    check(f"planted: a feature that is not a live row is refused ({why.get('c3')})", "G12" in why.get("c3", ""))


def test_slice_home_is_where_filing_places_it():
    """PLANTED: a night row takes its slice's feature from the list. The list's first row of the slice is a rejected
    one that names another feature, so the old reader (first row not dropped) gave the night row a second feature,
    and G12 refused the slice. The feature is the one filing places the slice by: its confirmed rows'."""
    cf = load("code_findings")
    work = nightly_work()

    def row(rid, status, feature):
        return {"id": rid, "slice": "slice.task-add", "status": status, "feature": feature, "book_id": "task.add.r." + rid}
    rows = [row("a", "rejected", "feat.labels.scope.edit"), row("b", "confirmed", "feat.tasks.scope.add"),
            row("c", "confirmed", "feat.tasks.scope.add"), row("d", "dropped", "feat.labels.scope.edit")]
    with open(os.path.join(work, "gaps", "gaps.json"), "w") as fh:
        json.dump({"rows": rows}, fh)
    homes = cf.slice_homes_on_list(work, cf._scan_common())
    check(f"planted: a slice's home on the list is its confirmed rows' feature, not its first row's ({homes})",
          homes == {"slice.task-add": "feat.tasks.scope.add"})


def test_code_findings_one_home_per_slice():
    """A night row took its home from its book id, and a slice's other rows from the slice's trigger. So the list
    named 2 features for one slice, and G12 stopped the next run. The whole path: route, join.py, check.py."""
    cf = load("code_findings")
    sc = cf._scan_common()
    td = tempfile.mkdtemp(prefix="nightly-slice-")
    book, work = os.path.join(td, "prd"), os.path.join(td, "prd-work")
    shutil.copytree(os.path.join(SKILLS, "write-prd", "book", "scripts", "fixtures", "sample-book"), book)
    os.makedirs(os.path.join(work, "gaps", "done"))
    os.makedirs(os.path.join(td, "src"))
    with open(os.path.join(td, "src", "x.ts"), "w") as fh:
        fh.write("completeTask(id)\n")
    with open(os.path.join(book, "slices.md"), "a") as fh:
        fh.write("| slice.project-archive | project.archive | actor.member | an archived project leaves the list "
                 "| project.archive, task.complete |  | ready |\n")
    B = sc.parse(book)
    trigger_home, own_home = sc.home_feature(B, "project.archive"), sc.home_feature(B, "task.complete")
    source = 'fe:x.ts "completeTask(id)"'
    first = sc.row("missing-action", "project.archive", "part-1-work", "a", "b", source=source, slice_="slice.project-archive",
                   status="confirmed", feature=trigger_home, rid="missing-action:project.archive")
    old = sc.row("rule-differs", "task.remind", "part-1-work", "a", "b", source=source, slice_="slice.task-reminders",
                 status="confirmed", feature=own_home, rid="rule-differs:task.remind")
    sc.save_json(os.path.join(work, "gaps", "candidates.json"),
                 {"book": book, "as_built": None, "inventory": None, "made_at": "2026-11-06", "rows": [first, old]})
    run_script([sys.executable, os.path.join(SKILLS, "scan-gaps", "scripts", "join.py"), os.path.join(work, "gaps")], capture_output=True)

    def gap(fid, book_id, slice_, **more):
        return dict({"id": fid, "verdict": "kept", "route": "gap", "kind": "rule-differs", "book_id": book_id, "slice": slice_,
                     "target_says": "a", "code_does": "b", "source": source, "why": "w", "fix_size": "small",
                     "touches": ["x.ts"], "user_impact": "u"}, **more)

    got = cf.route([gap("s1", "task.complete", "slice.project-archive"),
                    gap("s2", "task.complete", "slice.project-archive", feature=own_home),
                    gap("s3", "project.archive", "slice.made-up"), gap("s4", "task.complete", "slice.made-up"),
                    gap("s5", "project.archive", "slice.task-reminders")],
                   work, "part-1-work", "2026-11-06", {"fe": os.path.join(td, "src")}, B)
    homes = {r["id"].rsplit(":", 1)[-1]: r["feature"] for r in got["gap_rows"]}
    check(f"the sample's 2 actions have 2 homes ({trigger_home}, {own_home})", trigger_home != own_home and trigger_home and own_home)
    check(f"planted: a night row in a slices.md slice takes its trigger's feature ({homes.get('s1')})", homes.get("s1") == trigger_home)
    check(f"planted: so does one the judge named another feature for ({homes.get('s2')})", homes.get("s2") == trigger_home)
    check(f"planted: 2 night rows in one made-up slice name one feature ({homes.get('s3')}, {homes.get('s4')})",
          homes.get("s3") == trigger_home and homes.get("s4") == trigger_home)
    check(f"planted: a night row in a slice the list already holds takes that slice's feature ({homes.get('s5')})", homes.get("s5") == own_home)
    check(f"nothing is refused for its home ({got['refused']})", got["refused"] == [])
    run_script([sys.executable, os.path.join(SKILLS, "scan-gaps", "scripts", "join.py"), os.path.join(work, "gaps")], capture_output=True)
    done = run_script([sys.executable, os.path.join(SKILLS, "scan-gaps", "scripts", "check.py"), os.path.join(work, "gaps")],
                          capture_output=True, text=True)
    g12 = next((ln for ln in done.stdout.splitlines() if ln.startswith("G12 ")), "")
    check(f"check.py passes G12 on the joined list ({g12[:120]})", g12.startswith("G12 block 0 "))
    shutil.rmtree(td, ignore_errors=True)


def test_refused_finding_keeps_how_bad_it_is():
    """judged.json is never committed, so the PR line is all that is left of a refused finding. With no severity,
    a privacy finding the book gives no home looks like any other."""
    cf, pb = load("code_findings"), load("pr_body")
    with open(os.path.join(FIX, "judged.json")) as fh:
        gap = json.load(fh)[0]
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    got = cf.route([dict(gap, id="p1", book_id="nothing.at.all", slice="slice.nothing-send-log", severity="privacy",
                         code_does="The send log copies each person's email address.", user_impact="Every send keeps an address for good."),
                    {k: v for k, v in dict(gap, id="p2", severity="law").items() if k != "user_impact"},
                    dict(gap, id="p3", severity=5)],
                   nightly_work(), "part-2-tasks", "2026-10-27", alias_map, night_book())
    refused = {r["id"]: r for r in got["refused"]}
    check(f"planted: a refused finding keeps its severity and user impact ({refused.get('p1')})",
          refused.get("p1", {}).get("severity") == "privacy" and refused.get("p1", {}).get("user_impact") == "Every send keeps an address for good.")
    check(f"planted: a severity that is not text is refused, not a crash ({refused.get('p3', {}).get('why')})", "G4" in refused.get("p3", {}).get("why", ""))
    _t, body, _d = pb.body({"not_written": [dict(r, why="refused: " + r["why"]) for r in got["refused"]]})
    line = next((ln for ln in body.splitlines() if ln.startswith("- p1:")), "")
    check(f"planted: its PR line says how bad it is and what goes wrong ({line})",
          "severity: privacy" in line and "impact: Every send keeps an address for good." in line)
    line = next((ln for ln in body.splitlines() if ln.startswith("- p2:")), "")
    check(f"planted: a finding with no impact gives its severity and no empty impact ({line})", "severity: law" in line and "impact:" not in line)


def test_code_findings():
    cf = load("code_findings")
    work = nightly_work()
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    got = cf.route(judged, work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    check("a proven gap becomes one gap row", [r["book_id"] for r in got["gap_rows"]] == ["task.task-delete.r.confirm"])
    done = os.path.join(work, "gaps", "done", "part-2-tasks-nightly-2026-10-27.json")
    check("the gap row is written to done/, for join.py", os.path.exists(done))
    check("a planted quote that is not on its line is refused", [r["id"] for r in got["refused"]] == ["n5"])
    check("a dropped finding is written nowhere", all(r.get("id") != "n4" for k in got for r in got[k]))
    part_text = open(os.path.join(work, "findings", "part-2-tasks.md")).read()
    check("planted id-from-a-count: a book error's id comes from its words, not the next count",
          re.search(r"- \*\*book-error\*\* F-2026-10-27-\d{6} · ", part_text) is not None)
    cq = open(os.path.join(work, "findings", "code-quality.md")).read()
    check("a code-quality finding goes to code-quality.md", "copy the same Delete button" in cq)
    many = [dict(judged[2], id=f"q{i}", code_does=f"Copy number {i}.") for i in range(40)]
    got2 = cf.route(many, nightly_work(), "part-2-tasks", "2026-10-27", alias_map, night_book())
    check(f"planted: 40 kept findings, all 40 written, none lost to a cap ({len(got2['code_quality'])})",
          len(got2["code_quality"]) == 40 and got2["not_written"] == [])
    check("the gap row carries fix_size, touches and user_impact",
          got["gap_rows"][0]["fix_size"] == "small" and got["gap_rows"][0]["touches"] == ["app/pages/tasks.tsx"]
          and got["gap_rows"][0]["user_impact"].startswith("Every delete"))
    check("a bullet carries a fix line under it",
          "  - fix: medium · touches: app/pages/tasks.tsx, the label component · impact: None today" in cq)


def test_code_findings_source_with_a_line_number():
    """#273, #271: the code finder wrote 16 sources as `file:line "quote"`, and the quote check read each
    one as not a source, so the line numbers were removed by hand."""
    cf = load("code_findings")
    check("planted: a line number after the path is dropped",
          cf.plain_source('fe:pages/tasks.tsx:12 "deleteTask(task.id)"') == 'fe:pages/tasks.tsx "deleteTask(task.id)"'
          and cf.plain_source('fe:pages/tasks.tsx:12-14 "deleteTask(task.id)"') == 'fe:pages/tasks.tsx "deleteTask(task.id)"')
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    lined = [dict(f, source=f["source"].replace(" \"", ":7 \"", 1)) for f in judged if f.get("verdict") == "kept"
             and f.get("id") != "n5"]
    got = cf.route(lined, nightly_work(), "part-2-tasks", "2026-10-27", {"fe": os.path.join(FIX, "repo", "app")}, night_book())
    check(f"planted: kept findings whose sources name a line are written, not refused ({got['refused']})",
          lined and got["refused"] == [] and got["gap_rows"] and ":7 " not in got["gap_rows"][0]["source"])


def test_judge_never_drops_a_gap_for_n1():
    """#273: the judge dropped a code finding that differs from a book row as "a gap on <id>, for N1".
    N1 runs before N2, so it had already run that night, and the gap was lost."""
    card = open(os.path.join(SKILL, "agents", "code-judge.md")).read()
    check("planted: the judge card never drops a gap for N1", 'dropped, "a gap on' not in card)
    check("it keeps it as a gap row on that book row instead", "`route: gap`, `kind:\n   rule-differs`" in card)
    text = open(os.path.join(SKILL, "SKILL.md")).read()
    check("SKILL.md names no per-agent folder that no step makes", "agents/<agent name>/" not in text)
    for card in (os.path.join(SKILLS, "scan-gaps", "agents", "gap-confirmer.md"), os.path.join(SKILL, "agents", "code-finder.md")):
        words = open(card).read()
        check(f"planted #273: {os.path.basename(card)}, run many at once, makes its own helper folder with mktemp -d "
              f"and never runs another agent's file", "`mktemp -d`" in words and "never run a file you" in words.replace("\n  ", " "))


def test_code_findings_bad_input():
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    work = nightly_work()
    no_id = {k: v for k, v in judged[0].items() if k != "book_id"}
    bad_slice = dict(judged[0], id="s1", slice="not a slice")
    bad_route = dict(judged[1], id="r1", route="mystery")
    no_src = {k: v for k, v in judged[1].items() if k != "source"}
    no_src["id"] = "m2"
    got = cf.route([judged[1], dict(no_id, id="m1"), bad_slice, bad_route, no_src], work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    why = {r["id"]: r["why"] for r in got["refused"]}
    check("a finding missing book_id is refused, not a crash", why.get("m1") == "missing book_id")
    check("a finding missing source is refused", why.get("m2") == "missing source")
    check("a bad slice is refused", why.get("s1", "").startswith("bad slice"))
    check("an unknown route is refused", why.get("r1", "").startswith("unknown route"))
    check("good findings are still written", len(got["book_errors"]) == 1)
    no_size = {k: v for k, v in dict(judged[1], id="f1").items() if k != "fix_size"}
    got = cf.route([no_size, dict(judged[1], id="f2", fix_size="huge"), dict(judged[1], id="f3", touches="app/pages/tasks.tsx"),
                    {k: v for k, v in dict(judged[1], id="f4").items() if k != "user_impact"}], nightly_work(),
                   "part-2-tasks", "2026-10-27", alias_map, night_book())
    why = {r["id"]: r["why"] for r in got["refused"]}
    check(f"planted: a finding with no fix_size is refused ({why.get('f1')})", why.get("f1") == "missing fix_size")
    check(f"planted: a fix_size that is not small, medium or large is refused ({why.get('f2')})", "huge" in why.get("f2", ""))
    check(f"planted: touches that is not a list is refused ({why.get('f3')})", "touches" in why.get("f3", ""))
    check(f"planted: a finding with no user_impact is refused ({why.get('f4')})", why.get("f4") == "missing user_impact")
    check("a refused finding keeps its line, so the PR can list it", all(r.get("source") for r in got["refused"]))
    judged[1]["code_does"] = "line one\nline two"
    w2 = nightly_work()
    cf.route([judged[1]], w2, "part-2-tasks", "2026-10-27", alias_map, night_book())
    check("newlines in code_does become spaces", "line one line two" in open(os.path.join(w2, "findings", "part-2-tasks.md")).read())


def test_code_findings_rows_pass_the_gap_check():
    """#67: a gap row the night writes passes scan-gaps' own row checks, and a quote with a double quote is kept."""
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        gap = json.load(fh)[0]
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    findings = [
        dict(gap, id="k1", kind="value-at-limit"),
        dict(gap, id="d1", severity="one-way-door", book_id="task.task-delete.r.d1"),
        dict(gap, id="d2", severity="one-way-door", book_id="task.task-delete.r.d2",
             reason="cannot undo: the task and its comments are gone for good"),
        dict(gap, id="q1", book_id="task.task-delete.r.q1", source='fe:pages/tasks.tsx "<span title="Delete task">"'),
        dict(gap, id="v1", severity="urgent", book_id="task.task-delete.r.v1"),
    ]
    got = cf.route(findings, nightly_work(), "part-2-tasks", "2026-10-27", alias_map, night_book())
    why = {r["id"]: r["why"] for r in got["refused"]}
    written = {r["id"].rsplit(":", 1)[-1]: r for r in got["gap_rows"]}
    check(f"planted: a kind not on scan-gaps' list is refused ({why.get('k1')})", "G3" in why.get("k1", ""))
    check(f"planted: a one-way-door gap with no 'cannot undo:' reason is refused ({why.get('d1')})", "G10" in why.get("d1", ""))
    check(f"planted: a severity not on scan-gaps' list is refused ({why.get('v1')})", "G4" in why.get("v1", ""))
    check("a one-way-door gap with its reason is kept, reason on the row",
          written.get("d2", {}).get("reason") == "cannot undo: the task and its comments are gone for good")
    check(f"planted: a finding quoting a line with a double quote is kept ({why.get('q1')})",
          "q1" in written and '"' not in written["q1"]["source"].split(" ", 1)[1][1:-1])
    sc = cf._scan_common()
    check("every written row passes scan-gaps' own row checks", all(not cf.row_problems(r, sc, night_book()) for r in got["gap_rows"]))


def test_code_findings_twice():
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    work = nightly_work()
    cf.route(judged, work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    p = os.path.join(work, "findings", "part-2-tasks.md")
    q = os.path.join(work, "findings", "code-quality.md")
    before = (open(p).read(), open(q).read())
    got = cf.route(judged, work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    check("a second run adds no bullets", (open(p).read(), open(q).read()) == before)
    check("a second run says already written", sorted(r["why"] for r in got["not_written"]).count("already written") == 3)


def test_not_in_book():
    """Planted: the fixture code emails a task's owner on delete, and the fixture book never says so."""
    code = open(os.path.join(FIX, "repo", "app", "pages", "tasks.tsx")).read()
    book = "".join(open(os.path.join(d, f)).read() for d, _, fs in os.walk(os.path.join(FIX, "repo", "prd")) for f in fs)
    check("planted: the fixture code sends an email on delete", "sendEmail(task.ownerEmail" in code)
    check("planted: no page of the fixture book names an email", "email" not in book.lower())
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    found = next(f for f in judged if f.get("kind") == "not-in-book")
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    work = nightly_work()
    got = cf.route(judged, work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    night = os.path.join(work, "nightly", "2026-10-27", "not-in-book.json")
    listed = json.load(open(night))
    check(f"the not-in-book finding is listed for N3 ({listed})",
          [x["book_id"] for x in listed] == ["task.task-delete"] and listed[0]["finding_id"].startswith("F-2026-10-27-"))
    check("its source is cut to a plain quote that is still in the code",
          listed[0]["source"] == 'fe:pages/tasks.tsx "sendEmail(task.ownerEmail"')
    part_text = open(os.path.join(work, "findings", "part-2-tasks.md")).read()
    check("it is also a book-error bullet with its missed_by step",
          f"**book-error** {listed[0]['finding_id']} · Deleting a task emails its owner" in part_text and "pass 5" in part_text)
    check("only the not-in-book finding is listed, not the other book error", len(got["not_in_book"]) == 1)
    again = cf.route(judged, work, "part-2-tasks", "2026-10-27", alias_map, night_book())
    check("a re-run lists it again, under the same id, as not new",
          json.load(open(night)) == listed and [f["new"] for f in again["not_in_book"]] == [False])
    w2 = nightly_work()
    bad = cf.route([dict(found, id="g1", route="gap"), {k: v for k, v in dict(found, id="m1").items() if k != "missed_by"},
                    dict(found, id="q1", source='fe:pages/tasks.tsx "notifyEveryone("')], w2, "part-2-tasks", "2026-10-27", alias_map, night_book())
    why = {r["id"]: r["why"] for r in bad["refused"]}
    check(f"planted: a not-in-book finding routed as a gap is refused ({why.get('g1')})", "route book-error" in why.get("g1", ""))
    check("planted: a not-in-book finding with no missed_by is refused", why.get("m1") == "missing missed_by")
    check("planted: a not-in-book quote that is not in the code is refused", "q1" in why)
    many = [dict(found, id=f"e{i}", code_does=f"Sends email number {i}.") for i in range(25)]
    others = [dict(judged[2], id=f"c{i}", code_does=f"Copy number {i}.") for i in range(15)]
    w3 = nightly_work()
    got3 = cf.route(many + others, w3, "part-2-tasks", "2026-10-27", alias_map, night_book())
    check(f"planted: 25 not-in-book findings, all 25 go to N3 ({len(got3['not_in_book'])})",
          len(got3["not_in_book"]) == 25 and got3["not_written"] == [])
    check("and the other 15 are all written too", len(got3["code_quality"]) == 15)


def test_cards_name_their_files_and_rules():
    finder = open(os.path.join(SKILL, "agents", "code-finder.md")).read()
    judge = open(os.path.join(SKILL, "agents", "code-judge.md")).read()
    for job in ("edge-cases", "mirrors", "not-in-book", "repeated-code", "flow"):
        check(f"the finder card has the {job} job", f"### Job: {job}" in finder)
    check("the finder reads the feature's pages from report.json", "`pages`" in finder and "report.json" in finder)
    check("planted: the finder card has no cap on findings", "At most" not in finder and "no cap" in finder)
    for k in ("fix_size", "touches", "user_impact"):
        check(f"the finder and the judge both name {k}", k in finder and k in judge)
    check("the judge never drops a finding for a big fix", "Never drop a finding because the fix is big" in judge)
    check("the finder writes found-<job>.json", "found-<job>.json" in finder)
    check("the judge writes judged.json in code_findings.py's shape", "judged.json" in judge and '"route"' in judge)
    check("the judge must not be a finder", "found nothing" in judge)
    check("the judge says a second run is safe", "already written" in judge)
    check("the judge lists the keys a kept finding needs", all(k in judge for k in ("code_does", "source", "target_says", "book_id", "slice")))
    check("the finder lists the five severity words", all(w in finder for w in ("law", "privacy", "one-way-door", "part-way", "normal")))
    check("the judge uses the checker's slice shape", "slice.<thing>-<slug>" in judge)
    check("the not-in-book job writes what the code does, not what it should do", "the code\nmay be wrong" in finder)
    check("the judge drops a not-in-book finding the book already says", "the book has <id>" in judge)
    check("no app name in the cards", not re.search(r"marketwise|marketo|unifyapps", finder + judge, re.I))


def git_repo_with_commit(message):
    td = tempfile.mkdtemp(prefix="nightly-git-")
    run = lambda *a: subprocess.run(["git", *a], cwd=td, capture_output=True, text=True, check=True).stdout.strip()
    run("init", "-q")
    run("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-q", "--allow-empty", "-m", message)
    return td, run("rev-parse", "HEAD")


def test_close_findings():
    cl = load("close_findings")
    work = nightly_work()
    fdir = os.path.join(work, "findings")
    with open(os.path.join(fdir, "part-2-tasks.md"), "w") as fh:
        fh.write("# Findings: part-2-tasks\n\n- **bug** F-2026-10-01-1 · Delete has no confirm.\n  - detail\n"
                 "- **bug** F-2026-10-01-2 · Rename drops spaces.\n")
    repo, sha = git_repo_with_commit("Fix the delete confirm (F-2026-10-01-1)")
    got = cl.close(fdir, {"F-2026-10-01-1": sha, "F-2026-10-01-2": sha}, "2026-10-28", repo, set())
    check("a close whose commit names the id is done", got["closed"] == ["F-2026-10-01-1"])
    check("planted: a close whose commit does not name the id is refused", [r["id"] for r in got["refused"]] == ["F-2026-10-01-2"])
    open_text = open(os.path.join(fdir, "part-2-tasks.md")).read()
    closed_text = open(os.path.join(fdir, "closed", "part-2-tasks.md")).read()
    check("the closed bullet and its detail moved to closed/", "F-2026-10-01-1" in closed_text and "  - detail" in closed_text and "F-2026-10-01-1" not in open_text)
    check("the closed bullet says when and why", f"(closed 2026-10-28: {sha[:12]})" in closed_text)
    got2 = cl.close(fdir, {"F-2026-10-01-2": "TB-7"}, "2026-10-28", repo, {"TB-7"})
    check("a Done ticket is proof too", got2["closed"] == ["F-2026-10-01-2"])
    got3 = cl.close(fdir, {"F-2026-10-01-9": "TB-7"}, "2026-10-28", repo, {"TB-7"})
    check("planted: an id that is not in the folder is refused", got3["refused"][0]["why"].startswith("no open finding"))
    got4 = cl.close(fdir, {"F-2026-10-01-1": "TB-7"}, "2026-10-28", repo, {"TB-7"})
    check("planted: an already closed finding is not found again", got4["refused"][0]["why"].startswith("no open finding"))


def test_close_findings_id_on_two_open_bullets():
    cl = load("close_findings")
    work = nightly_work()
    fdir = os.path.join(work, "findings")
    a, b = os.path.join(fdir, "part-1-a.md"), os.path.join(fdir, "part-2-b.md")
    with open(a, "w") as fh:
        fh.write("- **bug** F-2026-10-01-1 · The wrong finding.\n")
    with open(b, "w") as fh:
        fh.write("- **bug** F-2026-10-01-1 · The finding that was fixed.\n")
    repo, sha = git_repo_with_commit("Fix it (F-2026-10-01-1)")
    got = cl.close(fdir, {"F-2026-10-01-1": sha}, "2026-10-28", repo, set())
    check("planted id-on-two-open-bullets: the close is refused and names both files",
          got["closed"] == [] and "part-1-a.md" in got["refused"][0]["why"] and "part-2-b.md" in got["refused"][0]["why"])
    check("planted id-on-two-open-bullets: the wrong finding stays open",
          "F-2026-10-01-1" in open(a).read() and not os.path.exists(os.path.join(fdir, "closed", "part-1-a.md")))
    os.remove(b)
    os.makedirs(os.path.join(fdir, "closed"), exist_ok=True)
    with open(os.path.join(fdir, "closed", "part-2-b.md"), "w") as fh:
        fh.write("- **bug** F-2026-10-01-1 · The finding that was fixed. (closed 2026-10-20: TB-1)\n")
    got = cl.close(fdir, {"F-2026-10-01-1": sha}, "2026-10-28", repo, set())
    check("a twin already in closed/ does not stop the close of the one open bullet", got["closed"] == ["F-2026-10-01-1"])


def test_close_findings_whole_word():
    cl = load("close_findings")
    work = nightly_work()
    fdir = os.path.join(work, "findings")
    with open(os.path.join(fdir, "part-2-tasks.md"), "w") as fh:
        fh.write("# Findings: part-2-tasks\n\n- **bug** F-2026-10-01-1 · One.\n")
    repo, sha = git_repo_with_commit("Fix F-2026-10-01-12")
    got = cl.close(fdir, {"F-2026-10-01-1": sha}, "2026-10-28", repo, set())
    check("planted: a commit naming -12 is not proof for -1", got["closed"] == [] and len(got["refused"]) == 1)


def test_close_findings_anchor_and_cli():
    cl = load("close_findings")
    work = nightly_work()
    fdir = os.path.join(work, "findings")
    with open(os.path.join(fdir, "a-notes.md"), "w") as fh:
        fh.write("# a\n\n- see F-2026-10-01-1 for context\n")
    with open(os.path.join(fdir, "b-real.md"), "w") as fh:
        fh.write("# b\n\n- **bug** F-2026-10-01-1 · Real one.\n")
    repo, sha = git_repo_with_commit("Fix F-2026-10-01-1")
    got = cl.close(fdir, {"F-2026-10-01-1": sha}, "2026-10-28", repo, set())
    check("planted: a bullet that only mentions the id is not closed", "see F-2026-10-01-1" in open(os.path.join(fdir, "a-notes.md")).read() and os.path.exists(os.path.join(fdir, "closed", "b-real.md")) and got["closed"] == ["F-2026-10-01-1"])
    got = cl.close(fdir, {"F-2026-10-01-1": "-x"}, "2026-10-28", repo, set())
    check("a ref starting with a dash is refused", got["refused"] != [])
    script = os.path.join(SKILL, "scripts", "close_findings.py")
    r = run_script([sys.executable, script, "--findings", fdir, "--date", "2026-10-28", "--close", "F-2026-10-01-9"], capture_output=True, text=True)
    check("the CLI exits 1 on a refusal, with a plain message", r.returncode == 1 and "Traceback" not in r.stderr)


def test_close_findings_split_shapes():
    cl = load("close_findings")
    fdir = os.path.join(nightly_work(), "findings")
    with open(os.path.join(fdir, "for-the-owner.md"), "w") as fh:
        fh.write("# Findings: for-the-owner\n\n"
                 "- **ai-assistant (TB-938, 2026-10-24)** F-2026-10-18-2 · Spaces and brackets in the bold part.\n"
                 "  - a sub-line that names F-2026-10-18-3\n"
                 "- F-2026-10-18-51 · No bold part at all.\n"
                 "- **bug** see F-2026-10-18-4 · only a mention, not the leading id\n"
                 "Some text that names F-2026-10-18-5 in the middle.\n")
    repo, sha = git_repo_with_commit("Fix F-2026-10-18-2 F-2026-10-18-51 F-2026-10-18-3 F-2026-10-18-4 F-2026-10-18-5")
    got = cl.close(fdir, {f"F-2026-10-18-{n}": sha for n in (2, 51, 3, 4, 5)}, "2026-10-28", repo, set())
    check("a bold part with spaces and brackets is closed", "F-2026-10-18-2" in got["closed"])
    check("a bullet with no bold part is closed", "F-2026-10-18-51" in got["closed"])
    check("planted: an id on a sub-line, a mention, or mid-text is not closed",
          sorted(r["id"] for r in got["refused"]) == ["F-2026-10-18-3", "F-2026-10-18-4", "F-2026-10-18-5"])
    left = open(os.path.join(fdir, "for-the-owner.md")).read()
    check("the mentions stay in the open file", "see F-2026-10-18-4" in left and "names F-2026-10-18-5" in left)


def test_close_findings_by_diff():
    """#271: a close was refused on every open finding because the commit message had to name the id,
    and people who fix code do not know finding ids. A commit whose diff removes the quoted line proves it."""
    cl = load("close_findings")
    row = lambda line: f"export function TaskRow() {{\n  {line}\n}}\n"
    repo = git_repo({"app/pages/tasks.tsx": row("deleteTask(task.id)"), "admin/pages/tasks.tsx": row("deleteTask(task.id)")})
    g = lambda *a: subprocess.run(["git", *a], cwd=repo, capture_output=True, text=True, check=True).stdout.strip()

    def commit(rel, line, message):
        with open(os.path.join(repo, rel), "w") as fh:
            fh.write(row(line))
        g("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qam", message)
        return g("rev-parse", "HEAD")

    semicolon = commit("app/pages/tasks.tsx", "deleteTask(task.id);", "Add a semicolon")
    helper = commit("app/pages/tasks.tsx", "const go = (task) => deleteTask(task.id)", "Move the call into a helper")
    fixed = commit("app/pages/tasks.tsx", "confirmThenDelete(task.id)", "Ask before a task is deleted")
    admin = commit("admin/pages/tasks.tsx", "confirmThenDelete(task.id)", "Ask on the admin page too")
    alias_map = {"fe": os.path.join(repo, "app")}
    fdir = os.path.join(nightly_work(), "findings")
    page = os.path.join(fdir, "part-2-tasks.md")
    with open(page, "w") as fh:
        fh.write("- **book-error** F-2026-10-27-123456 · Delete runs with no confirm (fe:pages/tasks.tsx \"deleteTask(task.id)\")\n"
                 "  - fix: small · touches: app/pages/tasks.tsx · impact: a task is lost\n"
                 "- **book-error** F-2026-10-27-654321 · Delete runs at once (fe:pages/tasks.tsx:2 \"deleteTask(task.id)\")\n")
    one = "F-2026-10-27-123456"
    for ref, what in ((semicolon, "a format-only change (a ; added)"), (helper, "the call moved into a helper"),
                      (admin, "the same path under another alias's folder (admin/, not app/)")):
        got = cl.close(fdir, {one: ref}, "2026-10-28", repo, set(), alias_map=alias_map)
        check(f"planted #271: {what} is not proof, so the finding stays open ({got['closed']})", got["closed"] == [])
    got = cl.close(fdir, {one: fixed}, "2026-10-28", repo, set())
    check("planted #271: with no alias map, no diff is proof", got["closed"] == [])
    got = cl.close(fdir, {one: fixed}, "2026-10-28", repo, set(), alias_map=alias_map)
    closed = open(os.path.join(fdir, "closed", "part-2-tasks.md")).read() if got["closed"] else ""
    check(f"planted: a commit whose diff removes the quoted words from its file closes it, with no id in its message ({got})",
          got["closed"] == [one] and "its diff removes the quoted line" in closed)
    got = cl.close(fdir, {"F-2026-10-27-654321": fixed}, "2026-10-28", repo, set(), alias_map=alias_map)
    check(f"planted: a source with a line number (fe:pages/tasks.tsx:2) closes by diff too ({got})",
          got["closed"] == ["F-2026-10-27-654321"])
    with open(page, "w") as fh:
        fh.write("- **book-error** F-2026-10-27-111111 · Delete runs with no confirm (fe:pages/tasks.tsx \"deleteTask(task.id)\")\n")
    commit("app/pages/tasks.tsx", "deleteTask(task.id)", "Undo the confirm")
    got = cl.close(fdir, {"F-2026-10-27-111111": fixed}, "2026-10-28", repo, set(), alias_map=alias_map)
    check("planted #271: a fix whose words a later commit put back is not proof", got["closed"] == [])


def git_repo(files):
    td = tempfile.mkdtemp(prefix="nightly-repo-")
    for rel, text in files.items():
        os.makedirs(os.path.dirname(os.path.join(td, rel)) or td, exist_ok=True)
        with open(os.path.join(td, rel), "w") as fh:
            fh.write(text)
    g = lambda *a: subprocess.run(["git", *a], cwd=td, capture_output=True, text=True, check=True)
    g("init", "-q"); g("add", "-A"); g("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "start")
    return td


def test_root_notes():
    rn = load("root_notes")
    repo = git_repo({"README.md": "x", "OLD_PLAN.md": "plan", "notes/README.md": "| `OLD_PLAN.md` | a plan |\n",
                     "app/x.ts": "// see OLD_PLAN.md §2\n", "app/w.ts": "// see notes/OLD_PLAN.md already\n"})
    check("a loose root note is listed", rn.loose(repo, None) == ["OLD_PLAN.md"])
    got = rn.move(repo, "OLD_PLAN.md", "notes")
    x = open(os.path.join(repo, "app/x.ts")).read()
    check("the move rewrites the code comment once", got["moved"] and "see notes/OLD_PLAN.md §2" in x and "notes/notes/" not in x)
    check("a pointer that already has the new path is left alone", open(os.path.join(repo, "app/w.ts")).read() == "// see notes/OLD_PLAN.md already\n")
    check("the README row is found", got["readme_row"])
    repo2 = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "", "app/z.ts": "// OLD_PLAN.md\n"})
    got2 = rn.move(repo2, "OLD_PLAN.md", "notes")
    check("a note with no README row says so", got2["moved"] and got2["readme_row"] is False)


def test_root_notes_refusals():
    rn = load("root_notes")
    repo = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "", "app/z.ts": "// OLD_PLAN.md\n",
                     "app/q.ts": "// other\n"})
    with open(os.path.join(repo, "app/latin.txt"), "wb") as fh:
        fh.write(b"// OLD_PLAN.md \xe9\n")
    subprocess.run(["git", "add", "-A"], cwd=repo, check=True)
    subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", "latin"], cwd=repo, check=True)
    with open(os.path.join(repo, "app/q.ts"), "w") as fh:
        fh.write("// my unrelated edit\n")
    got = rn.move(repo, "OLD_PLAN.md", "notes")
    check("planted: a pointer that cannot be rewritten refuses", got["moved"] is False and got["left"] != [])
    check("planted: a refused move puts the file back", os.path.exists(os.path.join(repo, "OLD_PLAN.md")) and not os.path.exists(os.path.join(repo, "notes/OLD_PLAN.md")))
    check("planted: a refused move restores the pointer files", open(os.path.join(repo, "app/z.ts")).read() == "// OLD_PLAN.md\n")
    check("planted: an unrelated uncommitted edit survives a refused move", open(os.path.join(repo, "app/q.ts")).read() == "// my unrelated edit\n")
    for bad in ("../x", "/tmp"):
        check(f"planted: --to {bad} is refused", rn.move(repo, "OLD_PLAN.md", bad)["moved"] is False)
    repo3 = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "", "app/r.ts": "// ../OLD_PLAN.md\n", "app/b.ts": "// bare OLD_PLAN.md\n"})
    got3 = rn.move(repo3, "OLD_PLAN.md", "notes")
    check("planted: a ../NAME.md pointer refuses and the repo is unchanged",
          got3["moved"] is False and open(os.path.join(repo3, "app/b.ts")).read() == "// bare OLD_PLAN.md\n"
          and os.path.exists(os.path.join(repo3, "OLD_PLAN.md")) and subprocess.run(["git", "status", "--short"], cwd=repo3, capture_output=True, text=True).stdout == "")
    repo4 = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "", "app/k.ts": "// OLD_PLAN.md.bak and OLD_PLAN.mdx and OLD_PLAN.md\n"})
    got4 = rn.move(repo4, "OLD_PLAN.md", "notes")
    k = open(os.path.join(repo4, "app/k.ts")).read()
    check("planted: NAME.md.bak is not rewritten and does not block", got4["moved"] and k == "// OLD_PLAN.md.bak and OLD_PLAN.mdx and notes/OLD_PLAN.md\n")
    check("a file that does not exist is refused, not a traceback", rn.move(repo, "NOPE.md", "notes")["moved"] is False)
    check("a missing --to folder is refused", rn.move(repo, "OLD_PLAN.md", "nowhere")["moved"] is False)
    script = os.path.join(HERE, "root_notes.py")
    r = run_script([sys.executable, script, "move", "NOPE.md", "--to", "notes"], cwd=repo, capture_output=True, text=True)
    check("the CLI exits 1 with a plain reason", r.returncode == 1 and "Traceback" not in r.stderr and "refused" in r.stdout)
    r = run_script([sys.executable, script, "move", "-x.md", "--to", "notes"], cwd=repo, capture_output=True, text=True)
    check("a name starting with a dash is not read as an option", r.returncode != 0 and "Traceback" not in r.stderr)


def test_no_step_removes_slice_files():
    """#274: N5.3 ran git rm on every slice file but evidence.md, as scratch. But a slice folder is the
    committed record of its slice: dev-loop's PR check needs the files of its path (size_slice.FILES_BY_PATH),
    review-pack writes review.md there, and done reads release.md. One night removed nearly 800 of them.
    No nightly step removes a slice file now."""
    text = open(os.path.join(SKILL, "SKILL.md")).read()
    check("planted: SKILL.md names no step that removes slice files",
          "slice_scratch" not in text and "slice files" not in text and "N5.3" not in text)
    check("planted: no nightly script runs git rm on the slice folders",
          not os.path.exists(os.path.join(HERE, "slice_scratch.py"))
          and not any('"rm"' in text and "slices" in text for text in
                      (open(os.path.join(HERE, n)).read() for n in os.listdir(HERE) if n.endswith(".py") and not n.startswith("test_"))))
    size = open(os.path.join(SKILLS, "dev-loop", "scripts", "size_slice.py")).read()
    check("dev-loop's PR check still names the slice files a PR must commit", "FILES_BY_PATH" in size and "today.md" in size)


def test_pr_body():
    pb = load("pr_body")
    rep = {"date": "2026-10-27", "feature": "feat.tasks", "part": "part-2-tasks", "pages": ["a.md", "b.md"],
           "counts": {"gap_rows": 3, "book_questions": 2, "findings_closed": 5, "cleanup_commits": 4},
           "failures": [], "not_written": [{"id": "n9", "why": "refused: missing user_impact", "code_does": "Sends a mail.",
                                            "source": 'fe:a.tsx "mail("'}],
           "findings": [{"id": "F-1", "route": "book-error", "fix_size": "small", "touches": ["a.tsx"], "user_impact": "Small one."},
                        {"id": "F-2", "route": "code-quality", "fix_size": "large", "touches": ["a.tsx", "feat.people"],
                         "user_impact": "Big one."},
                        {"id": "nightly:2026-10-27:n1", "route": "gap", "fix_size": "medium", "touches": ["b.tsx"],
                         "user_impact": "Middle one."}],
           "draft": False, "agent_runs": 8, "minutes": 41}
    title, body, draft = pb.body(rep)
    check("the title names the feature and date, in the shape pick_feature reads back",
          title == "Nightly review: feat.tasks, 2026-10-27" and load("pick_feature").REVIEWED.match(title).groups()
          == ("feat.tasks", "2026-10-27"))
    check("the body names the feature, its part and its page count", "`feat.tasks` (part-2-tasks), 2 book pages" in body)
    big, mid, small = body.index("Big one."), body.index("Middle one."), body.index("Small one.")
    check("findings are listed biggest fix first, each with what goes wrong for a person", big < mid < small
          and "- F-2 (code-quality): Big one. Touches: a.tsx, feat.people." in body)
    check("a refused finding is listed with its line", 'n9: refused: missing user_impact · Sends a mail. (fe:a.tsx "mail(")' in body)
    first = body.splitlines()[0]
    check("the counts come first", first.startswith("**3** new gap rows") and "**5** findings closed" in first)
    check("a clean night is ready, not draft", draft is False)
    check("not-written findings are listed", "n9" in body)
    check("cost is recorded", "8 agent runs" in body and "41 minutes" in body)
    rep["failures"] = [{"step": "3", "what": "check.py: 2 blocking"}]
    _t, body2, draft2 = pb.body(rep)
    check("planted: a failure makes a draft and goes to the top", draft2 and body2.startswith("**Failed steps**"))
    t3, b3, d3 = pb.body({"feature": "feat.projects"})
    check("planted: a report with only a feature still gives a body and is a draft", bool(b3) and d3 is True and "unknown" in t3)
    full = {"date": "2026-10-27", "feature": "feat.tasks", "counts": {"gap_rows": 1}}
    check("a full clean report is ready", pb.body(full)[2] is False)
    check("planted: no date is a draft", pb.body({k: v for k, v in full.items() if k != "date"})[2] is True)
    check("planted: no feature is a draft", pb.body({k: v for k, v in full.items() if k != "feature"})[2] is True)
    check("planted: no counts is a draft", pb.body({k: v for k, v in full.items() if k != "counts"})[2] is True)
    check("draft: true alone makes a draft", pb.body(dict(full, draft=True))[2] is True)
    bad = os.path.join(tempfile.mkdtemp(), "bad.json")
    open(bad, "w").write("not json{")
    r0 = run_script([sys.executable, os.path.join(HERE, "pr_body.py"), "--report", bad], capture_output=True, text=True)
    check("a non-JSON report is a plain refusal", r0.returncode == 1 and "Traceback" not in r0.stderr and "refused" in r0.stdout)
    r = run_script([sys.executable, os.path.join(HERE, "pr_body.py"), "--report", "/nonexistent.json"], capture_output=True, text=True)
    check("a missing report file is a plain refusal", r.returncode == 1 and "Traceback" not in r.stderr and "refused" in r.stdout)


def test_pr_body_review_floor():
    """#93: N3's book review read 31 of 310 today rows (10%, half its floor) and the PR was ready.
    A missed floor, or no review at all, is now a failed step and makes the PR a draft."""
    td = tempfile.mkdtemp(prefix="nightly-floor-")
    rep = _write_report(td, {"date": "2026-10-31", "feature": "feat.tasks", "counts": {"gap_rows": 1}})

    def night(review=None, name="review.md"):
        for n in ("review.md", "review-facts.md"):
            if os.path.exists(os.path.join(td, n)):
                os.remove(os.path.join(td, n))
        if review is not None:
            with open(os.path.join(td, name), "w") as fh:
                fh.write("# Book review, part-2-tasks\n\n" + review + "\n\n| id | page | kind | evidence | blocking |\n")
        return run_cli(td, os.path.join(HERE, "pr_body.py"), "--report", rep).stdout

    out = night("- today rows sampled: 31 of 310")
    check("planted: a review header with 10% read makes the PR body a draft",
          out.splitlines()[1:2] == ["draft"] and "**Failed steps**" in out and "31 of 310" in out)
    check("a review at the floor (62 of 310) is ready", night("today rows sampled: 62 of 310").splitlines()[1:2] == ["ready"])
    check("a small part needs every row, not 30 (12 of 12 is ready, 11 of 12 a draft)",
          night("today rows sampled: 12 of 12").splitlines()[1:2] == ["ready"]
          and night("today rows sampled: 11 of 12").splitlines()[1:2] == ["draft"])
    check("planted: a night with no review file is a draft", night().splitlines()[1:2] == ["draft"])
    check("planted: a review with no sampled line is a draft", "no line 'today rows sampled" in night("10 rows read"))
    check("a split pass 4 is read from review-facts.md",
          night("today rows sampled: 70 of 310", "review-facts.md").splitlines()[1:2] == ["ready"])
    shutil.rmtree(td)


GIT_ENV = dict(os.environ, GIT_AUTHOR_NAME="t", GIT_AUTHOR_EMAIL="t@t", GIT_COMMITTER_NAME="t", GIT_COMMITTER_EMAIL="t@t")


def test_feature_built_from_borrowed_actions():
    """#302: a feature whose steps and work rows all name actions homed in other features had no action
    of its own, so N1 scanned only the feature id and its pages held only the feature page."""
    td = tempfile.mkdtemp(prefix="nightly-borrowed-")
    book = os.path.join(td, "prd")
    shutil.copytree(os.path.join(FIX, "repo", "prd"), book)
    with open(os.path.join(book, "part-2-tasks", "feature-board.md"), "w") as fh:
        fh.write("---\nid: feat.board\nkind: feature\ntitle: Board\npart: part-2-tasks\ndepth: full\nstatus: draft\n---\n\n"
                 "# Board\n\n## 2. In and out\n| id | in or out | what | reason | source |\n|---|---|---|---|---|\n"
                 "| feat.board.scope.board | in | clear done tasks from the board | the board stays short | "
                 "fe:pages/tasks.tsx \"deleteTask(task.id)\" |\n\n"
                 "## 3. How a user does it\n| id | step | screen control | action |\n|---|---|---|---|\n"
                 "| feat.board.step.clear | clear a done task | screen.tasks.delete | task.task-delete |\n\n"
                 "## 4. Work with no screen\n| id | what | actor | action |\n|---|---|---|---|\n"
                 "| feat.board.work.sweep | each night, done tasks leave the board | actor.member | task.task-delete |\n")
    page = os.path.join(book, "part-2-tasks", "task", "task-delete.md")
    with open(page, "a") as fh:
        fh.write("\n#### task.task-delete.r.from-board · A board clear asks once for all\n\n"
                 "**When** a person clears done tasks from the board, **the system shall** ask once for all of them.\n\n"
                 "```rule\nid: task.task-delete.r.from-board\nstatus: decided\ndecision: none\nquestions: []\n"
                 "feature: feat.board.scope.board\nsources:\n  - fe:pages/tasks.tsx \"deleteTask(task.id)\"\n```\n")
    pf, nc = load("pick_feature"), load("new_candidates")
    B = pf.parse.parse(book)
    check("the board has no action homed in it", pf.feature_actions(B, "feat.board") == [])
    check(f"planted: the actions its steps and work rows name are borrowed ({pf.borrowed_actions(B, 'feat.board')})",
          pf.borrowed_actions(B, "feat.board") == ["task.task-delete"])
    pages = pf.feature_pages(B, "feat.board", "part-2-tasks/feature-board.md")
    check(f"planted: its pages hold the borrowed action's page and the screen that starts it ({pages})",
          "part-2-tasks/task/task-delete.md" in pages and "screens/tasks.md" in pages)
    only = nc.only_ids(B, "feat.board", pf)
    check(f"planted: N1 scans the borrowed action, not only the feature id ({only})", "task.task-delete" in only)
    homes = pf.thing_homes(B)
    check("a rule on the borrowed page that names this feature is homed here, so N1 keeps it tonight",
          pf.home_feature(B, "task.task-delete.r.from-board", homes) == "feat.board")
    check("and the action's other rules stay with their own feature, so no row is scanned on two nights",
          pf.home_feature(B, "task.task-delete.r.confirm", homes) == "feat.tasks")
    check("the action's own feature does not borrow its own action", pf.borrowed_actions(B, "feat.tasks") == [])


def test_new_candidates_refuses_an_old_inventory():
    """#266: find.py only warned that the inventory named older automation versions than the files on
    disk (15 warnings one night), and N1 went on, so the confirmers judged gaps against old code."""
    td = tempfile.mkdtemp(prefix="nightly-old-inv-")
    repo = os.path.join(td, "repo")
    shutil.copytree(os.path.join(FIX, "repo"), repo)
    folder = os.path.join(repo, "backend", "automations")
    os.makedirs(folder)
    for v in (4, 7):
        with open(os.path.join(folder, f"task-delete_{v}.json"), "w") as fh:
            fh.write('{"steps": []}\n')
    inv_path = os.path.join(repo, "prd-work", "inventory.json")
    os.makedirs(os.path.dirname(inv_path))

    def inventory(version):
        with open(inv_path, "w") as fh:
            json.dump({"sources": [{"alias": "be", "root": "../backend", "kind": "unifyapps"}],
                       "automations": [{"id": "task-delete", "version": version,
                                        "source": f'be:automations/task-delete_{version}.json "steps"'}]}, fh)

    nc = load("new_candidates")
    rep = _write_report(td, {"date": "2026-10-27", "feature": "feat.tasks"})
    flags = ["--inventory", inv_path, "--out", os.path.join(td, "gaps")]
    book = os.path.join(repo, "prd")
    inventory(4)
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(io.StringIO()):
        code = nc.find(book, rep, flags)
    check(f"planted #266: with the real find.py, an inventory older than the code on disk stops N1 and names the code reader ({code})",
          code == 1 and "refused" in out.getvalue() and "readers/unifyapps/read.py" in out.getvalue())
    plugin = os.path.join(td, "plugin")
    for rel in ("scripts", "skills"):
        shutil.copytree(os.path.join(PLUGIN, rel), os.path.join(plugin, rel), ignore=shutil.ignore_patterns("fixtures", "test_*"))
    copy = os.path.join(plugin, "skills", "scan-gaps", "scripts", "find.py")
    text = open(copy).read()
    with open(copy, "w") as fh:
        fh.write(text.replace("run the code reader again before you trust these gaps", "read the code again first"))
    nc.FIND_PY = copy
    out = io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(io.StringIO()):
        code = nc.find(book, rep, flags)
    check(f"planted #266: new words in find.py's warning do not turn the refusal off ({code})",
          code == 1 and "read the code again first" in out.getvalue() and "refused" in out.getvalue())
    nc.FIND_PY = os.path.join(PLUGIN, "skills", "scan-gaps", "scripts", "find.py")
    inventory(7)
    with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
        code = nc.find(book, rep, flags)
    check(f"a current inventory goes on ({code})", code == 0)
    n1 = next(l for l in open(os.path.join(SKILL, "SKILL.md")) if l.startswith("| N1 |"))
    check("N1 runs the code reader before find.py", n1.index("readers/unifyapps/read.py") < n1.index("new_candidates.py find"))


def book_repo(book=None):
    """A git repo holding a copy of a book under prd/, the ignore line, and one commit on main."""
    td = tempfile.mkdtemp(prefix="nightly-book-")
    shutil.copytree(book or os.path.join(FIX, "repo", "prd"), os.path.join(td, "prd"))
    with open(os.path.join(td, ".gitignore"), "w") as fh:
        fh.write("prd-work/nightly/\n")
    g = lambda *a: subprocess.run(["git", *a], cwd=td, capture_output=True, text=True, env=GIT_ENV)
    g("init", "-q", "-b", "main")
    g("add", "-A")
    g("commit", "-qm", "start")
    return td, g


def night(repo, g, date, *extra):
    """N0 for one night: a fresh branch nightly/<date> from main, then pick_feature.py."""
    g("checkout", "-q", "-B", f"nightly/{date}", "main")
    rep = os.path.join(repo, "prd-work", "nightly", date, "report.json")
    r = run_script([sys.executable, os.path.join(HERE, "pick_feature.py"), "--book", "prd", "--date", date,
                        "--report", rep, *extra], cwd=repo, capture_output=True, text=True, env=GIT_ENV)
    return r, rep


def test_pick_feature_report():
    repo, g = book_repo()
    r, rep = night(repo, g, "2026-10-27")
    got = json.load(open(rep)) if os.path.exists(rep) else {}
    check(f"N0 prints the feature and writes it, its part and its pages ({r.stdout.strip()} {r.stderr.strip()[-200:]})",
          r.stdout.strip() == "feat.projects" and got.get("feature") == "feat.projects" and got.get("part") == "part-1-projects"
          and got.get("pages") == ["part-1-projects/feature-projects.md", "part-1-projects/project/00-about.md"]
          and all(got.get(k) == v for k, v in (("counts", {}), ("failures", []), ("not_written", []))))
    check("N0 makes the night's review commit", g("log", "-1", "--format=%s").stdout.strip() == "Nightly review: feat.projects, 2026-10-27")
    got["counts"]["gap_rows"] = 4
    json.dump(got, open(rep, "w"))
    r2 = run_script([sys.executable, os.path.join(HERE, "pick_feature.py"), "--book", "prd", "--date", "2026-10-27",
                         "--report", rep], cwd=repo, capture_output=True, text=True, env=GIT_ENV)
    check("planted: a second N0 the same night keeps tonight's feature, its counts, and makes no second commit",
          r2.stdout.strip() == "feat.projects" and json.load(open(rep))["counts"] == {"gap_rows": 4}
          and g("rev-list", "--count", "HEAD").stdout.strip() == "2")
    r3, rep3 = night(repo, g, "2026-10-28", "--feature", "feat.labels")
    check("--feature skips the pick", r3.stdout.strip() == "feat.labels" and json.load(open(rep3))["feature"] == "feat.labels")
    _r, rep_t = night(repo, g, "2026-10-26", "--feature", "feat.tasks")
    check(f"planted #291: N0 writes how many rules the feature's pages hold ({json.load(open(rep_t)).get('rules')})",
          json.load(open(rep, encoding="utf-8")).get("rules") == 0 and json.load(open(rep_t)).get("rules") == 1)
    _t, b_t, _d = load("pr_body").body(json.load(open(rep_t)))
    check("planted #291: the PR body prints the feature's rule count", "holding 1 rules" in b_t)
    with open(os.path.join(repo, "left-over.txt"), "w") as fh:
        fh.write("another run's file")
    r_dirty, rep_dirty = night(repo, g, "2026-10-25")
    check(f"planted #270: a worktree with another run's files is refused before the review commit ({r_dirty.stdout.strip()[:120]})",
          r_dirty.returncode == 1 and "left-over.txt" in r_dirty.stdout and not os.path.exists(rep_dirty)
          and not g("log", "-1", "--format=%s").stdout.startswith("Nightly review"))
    g("checkout", "-q", "nightly/2026-10-26")
    r_again = run_script([sys.executable, os.path.join(HERE, "pick_feature.py"), "--book", "prd", "--date", "2026-10-26",
                              "--report", rep_t], cwd=repo, capture_output=True, text=True, env=GIT_ENV)
    check("a second N0 the same night is not refused for the files tonight's steps wrote",
          r_again.returncode == 0 and r_again.stdout.strip() == "feat.tasks")
    os.remove(os.path.join(repo, "left-over.txt"))
    r4, _ = night(repo, g, "2026-10-29", "--feature", "feat.nope")
    check(f"planted: a --feature with no page is a plain refusal ({r4.stdout.strip()[:90]})",
          r4.returncode == 1 and "feat.nope" in r4.stdout and "Traceback" not in r4.stderr)
    g("checkout", "-q", "main")
    r5 = run_script([sys.executable, os.path.join(HERE, "pick_feature.py"), "--book", "prd", "--date", "2026-10-30",
                         "--report", os.path.join(repo, "prd-work", "nightly", "2026-10-30", "report.json")],
                        cwd=repo, capture_output=True, text=True, env=GIT_ENV)
    check(f"planted: on a person's branch N0 refuses and names the fresh worktree ({r5.stdout.strip()[:80]})",
          r5.returncode == 1 and "nightly/2026-10-30" in r5.stdout and "worktree" in r5.stdout
          and g("rev-list", "--count", "main").stdout.strip() == "1")
    g("update-ref", "refs/remotes/origin/nightly/2026-10-31", "main")
    r6, _ = night(repo, g, "2026-10-31")
    check("planted: origin/nightly/<date> exists, so tonight already ran", r6.returncode == 1 and "already ran" in r6.stdout)
    bad = os.path.join(repo, "prd-work", "nightly", "2026-11-02", "report.json")
    os.makedirs(os.path.dirname(bad))
    open(bad, "w").write("[1]")
    r7, _ = night(repo, g, "2026-11-02")
    check("planted: a report that is not an object is a plain refusal", r7.returncode == 1 and "Traceback" not in r7.stderr and "refused" in r7.stdout)
    r8 = run_script([sys.executable, os.path.join(HERE, "pick_feature.py"), "--book", "prd", "--date", "27-10-2026",
                         "--report", "x.json"], cwd=repo, capture_output=True, text=True)
    check("planted: a bad date is a plain refusal", r8.returncode == 1 and "Traceback" not in r8.stderr)


def test_pick_feature_scratch_ignored():
    """#77: the night's scratch folder is never committed, so git must ignore it before N0 starts."""
    repo, g = book_repo()
    os.remove(os.path.join(repo, ".gitignore"))
    g("commit", "-qam", "no ignore line")
    r, rep = night(repo, g, "2026-10-27")
    check(f"planted: with no ignore line, pick_feature.py refuses and names the line to add ({r.stdout.strip()})",
          r.returncode == 1 and "prd-work/nightly/" in r.stdout and not os.path.exists(rep))
    with open(os.path.join(repo, ".gitignore"), "w") as fh:
        fh.write("prd-work/nightly/\n")
    r, rep = night(repo, g, "2026-10-27")
    check("planted: an ignore line not committed is a changed file, so N0 still refuses", r.returncode == 1)
    g("checkout", "-q", "main")
    g("add", ".gitignore")
    g("commit", "-qm", "ignore the night's scratch folder")
    r, rep = night(repo, g, "2026-10-27")
    check("with the ignore line committed, pick_feature.py starts the night", r.returncode == 0 and os.path.exists(rep))


def test_rotation_reviews_every_feature():
    """Over N nights, each of N features is reviewed once, whether the night's PR is merged or not."""
    for merged in (True, False):
        repo, g = book_repo()
        picked = []
        for day in range(1, 5):
            date = f"2026-11-{day:02d}"
            r, _ = night(repo, g, date)
            picked.append(r.stdout.strip())
            if merged:
                g("checkout", "-q", "main")
                g("merge", "-q", "--squash", f"nightly/{date}")
                g("commit", "-q", "--allow-empty", "-m", f"Nightly review: {picked[-1]}, {date} (#{day})")
            else:
                g("update-ref", f"refs/remotes/origin/nightly/{date}", f"nightly/{date}")
        how = "merged" if merged else "never merged, only pushed"
        check(f"4 nights review all 4 features once, PRs {how} ({picked})",
              sorted(picked) == ["feat.labels", "feat.people", "feat.projects", "feat.tasks"])
        r, _ = night(repo, g, "2026-11-05")
        check(f"night 5 goes back to the feature reviewed longest ago, PRs {how}", r.stdout.strip() == picked[0])
    repo, g = book_repo()
    night(repo, g, "2026-11-01")
    g("update-ref", "refs/remotes/origin/nightly/2026-11-01", "nightly/2026-11-01")
    g("checkout", "-q", "main")
    with open(os.path.join(repo, "prd", "part-4-labels", "feature-colours.md"), "w") as fh:
        fh.write("---\nid: feat.colours\nkind: feature\ntitle: Colours\nstatus: draft\n---\n\n# Colours\n")
    with open(os.path.join(repo, "prd", "part-1-projects", "feature-old.md"), "w") as fh:
        fh.write("---\nid: feat.old\nkind: feature\ntitle: Old\nstatus: removed\n---\n\n# Old\n")
    g("add", "-A")
    g("commit", "-qm", "two more feature pages")
    picked = []
    for d in range(2, 7):
        picked.append(night(repo, g, f"2026-11-{d:02d}")[0].stdout.strip())
        g("update-ref", f"refs/remotes/origin/nightly/2026-11-{d:02d}", f"nightly/2026-11-{d:02d}")
    check(f"planted: a feature added later gets its turn, and a removed one never does ({picked})",
          "feat.colours" in picked and "feat.old" not in picked and len(set(picked)) == 5)


def test_new_candidates_find_under_zsh():
    """#73: N1's find step gets each --only flag as its own word, in zsh too."""
    if not shutil.which("zsh"):
        check("zsh is not installed, so the zsh case is not run", True)
        return
    td = tempfile.mkdtemp(prefix="nightly-zsh-")
    book = os.path.join(FIX, "repo", "prd")
    rep = _write_report(td, {"date": "2026-10-27", "feature": "feat.tasks"})
    line = next(l for l in open(os.path.join(SKILL, "SKILL.md")) if l.startswith("| N1 |"))
    cmd = re.search(r"`(python3 <plugin>/skills/lead-loop/scripts/new_candidates\.py find [^`]*)`", line)
    check("SKILL.md's N1 runs find.py through new_candidates.py find", cmd is not None)
    if not cmd:
        return
    text = (cmd.group(1).replace("<plugin>", PLUGIN).replace("<book>", book)
            .replace("<work>/nightly/<date>/report.json", rep)
            .replace("<inventory.json>", os.path.join(td, "inventory.json")).replace("<as-built book>", os.path.join(td, "as-built"))
            .replace("<work>", os.path.join(td, "prd-work")).replace("<date>", "2026-10-27"))
    r = subprocess.run(["zsh", "-f", "-c", text], capture_output=True, text=True)
    check(f"planted: under zsh, find.py accepts every --only flag ({r.stderr.strip()[-160:]})",
          "unrecognized arguments" not in r.stderr and r.returncode != 2 and "as-built" in r.stderr + r.stdout)


def test_new_candidates():
    nc = load("new_candidates")
    pf = load("pick_feature")
    B = pf.parse.parse(os.path.join(FIX, "repo", "prd"))
    check("find.py's --only list is the feature, its actions and their things",
          nc.only_ids(B, "feat.tasks", pf) == ["feat.tasks", "task.task-delete", "task"])
    td = tempfile.mkdtemp(prefix="nightly-nc-")
    cands = os.path.join(td, "candidates.json")
    json.dump({"made_at": "x", "rows": [
        {"id": "rule-differs:task.task-delete.r.confirm", "book_id": "task.task-delete.r.confirm", "part": "part-2-tasks"},
        {"id": "field:task.f.title", "book_id": "task.f.title", "part": "part-2-tasks"},
        {"id": "rule-differs:task-label.x.r.c", "book_id": "task-label.x.r.c", "part": "part-2-tasks"},
        {"id": "field:person.f.name", "book_id": "person.f.name", "part": "part-3-people"},
        {"id": "seed:for-the-owner.md:4", "book_id": "", "part": "unplaced"}]}, open(cands, "w"))
    kept = nc.keep_feature(cands, B, "feat.tasks", pf)
    ids = [r["id"] for r in json.load(open(cands))["rows"]]
    check(f"the feature keeps its own rows, a thing row and the seeded row ({ids})", kept == 3 and
          ids == ["rule-differs:task.task-delete.r.confirm", "field:task.f.title", "seed:for-the-owner.md:4"])
    check("planted: a row of another thing that only starts with the same word is dropped", "task-label" not in str(ids))
    check("planted: a row of a thing that falls to another feature is dropped", "person" not in str(ids))
    check("find.py's --only list holds a thing that falls to the feature", "person" in nc.only_ids(B, "feat.labels", pf))
    script = os.path.join(HERE, "new_candidates.py")
    no_feature = _write_report(td, {"date": "2026-10-27"})
    r = run_script([sys.executable, script, "find", "--book", os.path.join(FIX, "repo", "prd"), "--report", no_feature,
                        "--", "--inventory", "x", "--out", td], capture_output=True, text=True)
    check("planted: a report with no feature is refused, so find.py never scans the whole book", r.returncode == 1 and "N0" in r.stdout)
    rep = _write_report(td, {"date": "2026-10-27", "feature": "feat.tasks"})
    r = run_script([sys.executable, script, "find", "--book", os.path.join(FIX, "repo", "prd"), "--report", rep,
                        "--", "--inventory", "x"], capture_output=True, text=True)
    check("planted: find with no --out is refused", r.returncode == 1 and "--out" in r.stdout)
    work = os.path.join(td, "prd-work")
    os.makedirs(os.path.join(work, "gaps"))
    scratch = os.path.join(work, "nightly", "2026-10-27", "gaps")
    os.makedirs(scratch)
    gaps = os.path.join(work, "gaps", "gaps.json")
    json.dump({"rows": [{"id": "rule-differs:task.delete.r.a", "part": "part-2-tasks"}]}, open(gaps, "w"))
    json.dump({"rows": [{"id": "rule-differs:task.delete.r.a", "part": "part-2-tasks"},
                        {"id": "rule-differs:task.edit.r.b", "part": "part-2-tasks"},
                        {"id": "seed:for-the-owner.md:4", "part": "unplaced"},
                        {"id": "rule-differs:task.move.r.c", "part": "part-3-people"}]}, open(os.path.join(scratch, "candidates.json"), "w"))
    rep = os.path.join(work, "nightly", "2026-10-27", "report.json")
    json.dump({"date": "2026-10-27", "feature": "feat.tasks", "counts": {"gap_rows": 1}}, open(rep, "w"))
    before = open(gaps).read()
    args = [sys.executable, script, "count", "--scratch", scratch, "--gaps", gaps, "--report", rep]
    r = run_script(args, capture_output=True, text=True)
    got = json.load(open(rep))["counts"]
    check(f"new candidates: every row find kept that gaps.json lacks, in any part ({got})",
          r.returncode == 0 and got == {"gap_rows": 1, "new_candidates": 3})
    check("planted: a candidate already in gaps.json is not counted", "task.delete" not in str(nc.new_ids(scratch, gaps)))
    run_script(args, capture_output=True, text=True)
    check("a re-run gives the same count", json.load(open(rep))["counts"]["new_candidates"] == 3)
    check("count never writes <work>/gaps/", open(gaps).read() == before and os.listdir(os.path.join(work, "gaps")) == ["gaps.json"])
    r = run_script([sys.executable, script, "count", "--scratch", os.path.join(td, "nope"), "--gaps", gaps, "--report", rep], capture_output=True, text=True)
    check("planted: a missing scratch folder is a plain refusal", r.returncode == 1 and "Traceback" not in r.stderr and "refused" in r.stdout)


def test_new_candidates_confirm():
    nc = load("new_candidates")
    script = os.path.join(HERE, "new_candidates.py")
    td = tempfile.mkdtemp(prefix="nightly-confirm-")
    work = os.path.join(td, "prd-work")
    os.makedirs(os.path.join(work, "gaps", "done"))
    scratch = os.path.join(work, "nightly", "2026-10-27", "gaps")
    os.makedirs(os.path.join(scratch, "todo"))
    gaps = os.path.join(work, "gaps", "gaps.json")
    json.dump({"rows": [{"id": "rule-differs:task.delete.r.a", "part": "part-2-tasks", "status": "confirmed"}]}, open(gaps, "w"))
    cands = [{"id": "rule-differs:task.delete.r.a", "part": "part-2-tasks", "status": "candidate"},
             {"id": "rule-differs:task.edit.r.b", "part": "part-2-tasks", "status": "candidate"},
             {"id": "sibling-differs:task.edit~task.create.rollback", "part": "part-2-tasks", "status": "candidate"},
             {"id": "missing-action:task.archive", "part": "part-2-tasks", "status": "candidate"},
             {"id": "seed:for-the-owner.md:4", "part": "unplaced", "status": "candidate"},
             {"id": "rule-differs:person.x.r.c", "part": "part-3-people", "status": "candidate"}]
    json.dump({"rows": cands}, open(os.path.join(scratch, "candidates.json"), "w"))
    json.dump([cands[0]], open(os.path.join(scratch, "todo", "part-2-tasks.json"), "w"))
    json.dump([cands[5]], open(os.path.join(scratch, "todo", "part-3-people.json"), "w"))
    json.dump([cands[0]], open(os.path.join(scratch, "todo", "part-9-old.json"), "w"))
    r = run_script([sys.executable, script, "todo", "--scratch", scratch, "--gaps", gaps],
                       capture_output=True, text=True)
    todo_ids = {f: [x["id"] for x in json.load(open(os.path.join(scratch, "todo", f)))] for f in os.listdir(os.path.join(scratch, "todo"))}
    check(f"todo holds the new candidates, one file per part, the feature's rows in other parts too ({sorted(todo_ids)})",
          r.returncode == 0 and sorted(todo_ids) == ["part-2-tasks.json", "part-3-people.json", "unplaced.json"]
          and len(todo_ids["part-2-tasks.json"]) == 3)
    check("planted: a candidate gaps.json already has is not sent to a confirm agent", "rule-differs:task.delete.r.a" not in str(todo_ids))
    check("planted: an old todo file left by find.py is removed", "part-9-old.json" not in todo_ids)
    # what the confirm agents and scan-gaps' join.py leave in the scratch folder
    joined = [dict(cands[0], status="confirmed"),
              dict(cands[1], status="confirmed", code_does="x", source='fe:a.tsx "y"', slice="slice.task-edit"),
              dict(cands[2], status="dropped", reason="same rule on both"),
              cands[3], dict(cands[4], status="confirmed", part="part-4-labels"), dict(cands[5], status="confirmed"),
              {"id": "access:task.edit", "part": "part-2-tasks", "status": "confirmed"}]
    json.dump({"rows": joined}, open(os.path.join(scratch, "gaps.json"), "w"))
    rep = os.path.join(work, "nightly", "2026-10-27", "report.json")
    json.dump({"date": "2026-10-27", "feature": "feat.tasks", "counts": {"new_candidates": 4}}, open(rep, "w"))
    args = [sys.executable, script, "keep", "--scratch", scratch, "--gaps", gaps, "--work", work, "--report", rep]
    r = run_script(args, capture_output=True, text=True)
    out = os.path.join(work, "gaps", "done", "feat.tasks-nightly-2026-10-27-confirmed.json")
    kept = {x["id"]: x for x in json.load(open(out))["rows"]}
    counts = json.load(open(rep))["counts"]
    check(f"keep copies the checked new rows, whole ({r.stdout.strip()})", r.returncode == 0
          and sorted(kept) == sorted([cands[1]["id"], cands[2]["id"], cands[4]["id"], cands[5]["id"], "access:task.edit"])
          and kept[cands[1]["id"]]["source"] == 'fe:a.tsx "y"')
    check("planted: a row still `candidate` is never copied", cands[3]["id"] not in kept)
    check("planted: a seeded row the agent placed in another part is still copied", cands[4]["id"] in kept)
    check("planted: a row an agent added is copied", "access:task.edit" in kept)
    check("planted: a row gaps.json already has is not copied again", cands[0]["id"] not in kept)
    check("a row of the feature in another part is copied too", cands[5]["id"] in kept)
    check(f"keep sets the counts ({counts})", counts == {"new_candidates": 4, "confirmed_gaps": 4, "dropped_candidates": 1, "candidates_left": 1})
    # join.py ran: gaps.json now holds the kept rows; a re-run must write the same file
    json.dump({"rows": [dict(cands[0], status="confirmed")] + list(kept.values())}, open(gaps, "w"))
    before = open(out).read()
    r = run_script(args, capture_output=True, text=True)
    check("planted: a re-run after join.py keeps the same rows, not an empty file", r.returncode == 0 and open(out).read() == before
          and json.load(open(rep))["counts"]["confirmed_gaps"] == 4)
    os.remove(os.path.join(scratch, "gaps.json"))
    r = run_script(args, capture_output=True, text=True)
    check("planted: no scratch gaps.json (join.py not run) is a plain refusal", r.returncode == 1 and "Traceback" not in r.stderr and "join.py" in r.stdout)
    json.dump({"date": "27-10-2026", "feature": "feat.tasks"}, open(rep, "w"))
    r = run_script(args, capture_output=True, text=True)
    check("planted: a bad date in the report is a plain refusal", r.returncode == 1 and "Traceback" not in r.stderr)


def test_pr_body_confirmed():
    pb = load("pr_body")
    _t, b, _d = pb.body({"date": "2026-10-27", "part": "part-2-tasks", "counts": {
        "gap_rows": 3, "new_candidates": 10, "confirmed_gaps": 6, "dropped_candidates": 3, "candidates_left": 1}})
    check("confirmed candidates count as new gap rows", "**9** new gap rows" in b)
    check("the PR says where the gap rows came from", "**3** from the code review, **6** of **10** new candidates confirmed, **3** dropped" in b)
    check("candidates left unchecked are named", "**1** new gap candidates left unchecked" in b)
    _t, b2, _d = pb.body({"date": "2026-10-27", "part": "part-2-tasks", "counts": {
        "new_candidates": 4, "confirmed_gaps": 2, "dropped_candidates": 2, "candidates_left": 0}})
    check("planted: nothing left, no 'run scan-gaps' line", "run scan-gaps" not in b2)

def test_code_findings_no_id():
    cf = load("code_findings")
    with open(os.path.join(FIX, "judged.json")) as fh:
        judged = json.load(fh)
    alias_map = {"fe": os.path.join(FIX, "repo", "app")}
    no_id = {k: v for k, v in judged[1].items() if k != "id"}
    got = cf.route([no_id, judged[2]], nightly_work(), "part-2-tasks", "2026-10-27", alias_map, night_book())
    check("planted: a kept finding with no id is refused, not a crash",
          [(r["id"], r["why"]) for r in got["refused"]] == [("?", "missing id")])
    check("the rest are still written", len(got["code_quality"]) == 1)


def test_pr_body_candidates():
    pb = load("pr_body")
    _t, b, d = pb.body({"date": "2026-11-01", "feature": "feat.tasks", "counts": {}, "failures": [], "not_written": []})
    check("a night with nothing found is still ready", d is False)
    _t, b2, _d = pb.body({"date": "2026-10-27", "feature": "feat.tasks", "counts": {"new_candidates": 7}})
    check("new candidates are shown with what to do next", "**7** new gap candidates — run scan-gaps to confirm." in b2)
    check("no new candidates, no line", "gap candidates" not in b)


def run_cli(cwd, *args):
    return run_script([sys.executable, *args], cwd=cwd, capture_output=True, text=True)


def test_one_night():
    """N0 -> N2 -> N5.1 -> N5.2 list -> N7 on a copy of the Taskboard fixture, through the CLIs SKILL.md names."""
    td = tempfile.mkdtemp(prefix="nightly-one-")
    repo = os.path.join(td, "repo")
    shutil.copytree(os.path.join(FIX, "repo"), repo)
    work = os.path.join(repo, "prd-work")
    os.makedirs(os.path.join(work, "findings"))
    os.makedirs(os.path.join(work, "gaps", "done"))
    with open(os.path.join(work, "findings", "for-the-owner.md"), "w") as fh:
        fh.write("# Findings: for-the-owner\n\n- **ai-assistant (TB-938, 2026-10-24)** F-2026-10-18-2 · A split-style bullet.\n"
                 "- F-2026-10-18-51 · Stays open.\n")
    for rel, text in (("prd-work/slices/slice.a/evidence.md", "e"), ("prd-work/slices/slice.a/today.md", "t"), ("OLD_PLAN.md", "plan")):
        os.makedirs(os.path.dirname(os.path.join(repo, rel)), exist_ok=True)
        with open(os.path.join(repo, rel), "w") as fh:
            fh.write(text)
    g = lambda *a: subprocess.run(["git", *a], cwd=repo, capture_output=True, text=True, check=True, env=GIT_ENV).stdout.strip()
    g("init", "-q", "-b", "main"); g("add", "-A"); g("commit", "-qm", "start")
    g("commit", "-q", "--allow-empty", "-m", "Fix the assistant reply (F-2026-10-18-2)")
    g("checkout", "-q", "-b", "nightly/2026-10-27")
    sha = g("rev-parse", "HEAD")
    env_before = os.environ["PRODUCT_BOOK_SETTINGS"]
    os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(repo, "product-book.json")
    try:
        date = "2026-10-27"
        rep = os.path.join(work, "nightly", date, "report.json")
        s = lambda name: os.path.join(HERE, name)
        r0 = run_script([sys.executable, s("pick_feature.py"), "--book", "prd", "--date", date, "--report", rep, "--feature",
                             "feat.tasks"], cwd=repo, capture_output=True, text=True, env=GIT_ENV)
        check(f"one night: N0 picks the feature and makes the report ({r0.stdout.strip()} {r0.stderr[-200:]})",
              r0.stdout.strip() == "feat.tasks" and os.path.exists(rep))
        cf = [s("code_findings.py"), "--work", work, "--judged", os.path.join(FIX, "judged.json"), "--report", rep]
        r2 = run_cli(repo, *cf)
        r2b = run_cli(repo, *cf)
        check("one night: N2 runs twice with no crash", r2.returncode == 0 and r2b.returncode == 0)
        with open(rep) as fh:
            refused = [n for n in json.load(fh)["not_written"] if n["id"] == "n5"]
        check(f"one night: report.json keeps a refused finding's severity and impact ({refused})",
              len(refused) == 1 and refused[0].get("severity") == "normal" and refused[0].get("user_impact") == "planted")
        r51 = run_cli(repo, s("close_findings.py"), "--findings", os.path.join(work, "findings"), "--date", date,
                      "--close", f"F-2026-10-18-2={sha}", "--report", rep)
        check("one night: N5.1 closes a split-style bullet with spaces in its bold part", r51.returncode == 0 and "1 closed" in r51.stdout)
        r52 = run_cli(repo, s("root_notes.py"), "list")
        check("one night: N5.2 lists the loose root note", "OLD_PLAN.md" in r52.stdout.split())
        check("one night: the slice files stay, as the slice's committed record",
              os.path.exists(os.path.join(work, "slices", "slice.a", "today.md")))
        with open(os.path.join(os.path.dirname(rep), "review.md"), "w") as fh:
            fh.write("# Book review, feat.tasks\n\ntoday rows sampled: 30 of 120\n")
        r7 = run_cli(repo, s("pr_body.py"), "--report", rep)
        out = r7.stdout.splitlines()
        counts = json.load(open(rep))["counts"]
        check(f"one night: N7 title names feature and date ({out[:1]})", out[:1] == ["Nightly review: feat.tasks, 2026-10-27"])
        check(f"one night: a clean night is ready ({out[1:2]})", out[1:2] == ["ready"])
        check(f"one night: counts are 1 gap row (not doubled by the re-run) and 1 closed ({counts})",
              counts.get("gap_rows") == 1 and counts.get("findings_closed") == 1)
        check("one night: the body shows the counts", out[2].startswith("**1** new gap rows") and "**1** findings closed" in out[2])
        check(f"one night: 1 not-in-book finding, not doubled by the re-run ({counts.get('not_in_book')})", counts.get("not_in_book") == 1)
        check(f"planted #291: N2 counts its book errors and code-quality findings, once ({counts})",
              counts.get("book_errors") == 2 and counts.get("code_quality") == 1)
        check("one night: the body shows the not-in-book count", any(l.startswith("Not in the book: **1**") for l in out))
        got = json.load(open(rep))
        check(f"one night: each finding is written once, with its fix size, even after the re-run ({len(got['findings'])})",
              len(got["findings"]) == 4 and {f["fix_size"] for f in got["findings"]} == {"small", "medium", "large"})
        check("one night: the refused finding is in the PR with its line", any("n5: refused" in l and "deleteTask" not in l
                                                                              and "words that are not there" in l for l in out))
        check("one night: the large fix is listed first", out.index("Large (1):") < out.index("Medium (1):") < out.index("Small (2):"))
    finally:
        os.environ["PRODUCT_BOOK_SETTINGS"] = env_before


def test_skill_md_names_every_nightly_script():
    text = open(os.path.join(SKILL, "SKILL.md")).read()
    for s in ("pick_feature.py", "new_candidates.py", "code_findings.py", "close_findings.py", "root_notes.py",
              "pr_body.py", "code-finder.md", "code-judge.md", "reviewer.md"):
        check(f"SKILL.md names {s}", s in text)
    check("SKILL.md says the night never writes to Atlas", "never writes to Atlas" in text)
    n2 = next(l for l in text.splitlines() if l.startswith("| N2 |"))
    n3 = next(l for l in text.splitlines() if l.startswith("| N3 |"))
    check("N2 starts 5 finders, with the not-in-book and flow jobs", "5 agents" in n2 and "`not-in-book`" in n2 and "`flow`" in n2)
    check("N2 has no cap", "no cap" in n2 and "At most" not in n2)
    check("the night never runs in a person's checkout", "never in a\nperson's checkout" in text)
    check("every night reviews a feature: no cleanup-only night, no part rotation",
          "cleanup-only" not in text and "--part" not in text and "--feature <feature id>" in text)
    check("N3 writes not-in-book.json into the book as today rows or questions, with a level, never decided",
          "not-in-book.json" in n3 and "`today`" in n3 and "never `decided`" in n3 and "q.<slug>" in n3 and "K79" in n3)
    steps = re.findall(r"^\| (N\d) \|", text, re.M)
    check(f"the N steps have no gap ({steps})", steps == [f"N{i}" for i in range(len(steps))])
    check("N1 writes to a scratch folder with --as-built", "--out <work>/nightly/<date>/gaps" in text and "--as-built" in text)
    check("N0 creates the report", "--report <work>/nightly/<date>/report.json" in text)
    check("N1 confirms its new candidates with scan-gaps' own confirm card", "gap-confirmer.md" in text and "new_candidates.py keep" in text
          and "gap-reviewer.md" in text)
    check("N1 no longer leaves every candidate to a person", "a person confirms new candidates" not in text)
    settings_text = open(os.path.join(PLUGIN, "SETTINGS.md")).read()
    check("SETTINGS.md uses N-names, not step numbers", "step 6" not in settings_text.lower())
    settings = open(os.path.join(PLUGIN, "SETTINGS.md")).read()
    for k in ("nightly.mirror_pairs", "nightly.root_files_allowed"):
        check(f"SETTINGS.md has {k}", k in settings)
    check("planted: SETTINGS.md no longer has nightly.parts", "nightly.parts" not in settings)


def test_kept_is_not_a_failure():
    """Planted: a root note pointed at only from a do-not-edit file is kept, counted, listed under kept,
    and is not a failure and does not make a draft."""
    repo = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "| `OLD_PLAN.md` | a plan |\n",
                     "backend/export_7.json": '{"note": "see OLD_PLAN.md"}\n',
                     "prd-work/slices/slice.a/evidence.md": "e", "prd-work/slices/slice.a/today.md": "t",
                     "prd-work/slices/slice.a/cases.md": "see slices/slice.a/plan.md",
                     "prd-work/slices/slice.a/plan.md": "p",
                     "prd/part-1/x/y.md": "quote from prd-work/slices/slice.a/today.md:3\n"})
    rep = os.path.join(repo, "prd-work", "nightly", "2026-10-28", "report.json")
    os.makedirs(os.path.dirname(rep))
    with open(rep, "w") as fh:
        json.dump({"date": "2026-10-28", "feature": "feat.projects", "part": "part-1-projects", "counts": {}, "failures": [],
                   "not_written": []}, fh)
    r52 = run_cli(repo, os.path.join(HERE, "root_notes.py"), "move", "OLD_PLAN.md", "--to", "notes", "--report", rep)
    check(f"planted: a note cited only from a do-not-edit file is kept, exit 0 ({r52.stdout.strip()})",
          r52.returncode == 0 and r52.stdout.startswith("kept OLD_PLAN.md") and os.path.exists(os.path.join(repo, "OLD_PLAN.md")))
    check("planted: the do-not-edit file is never rewritten",
          open(os.path.join(repo, "backend/export_7.json")).read() == '{"note": "see OLD_PLAN.md"}\n')
    got = json.load(open(rep))
    check(f"planted: kept items are not failures ({got.get('failures')})", got.get("failures") == [])
    check(f"planted: kept items are counted ({got['counts']})",
          got["counts"].get("notes_kept") == 1)
    kept = {k["file"]: k for k in got.get("kept", [])}
    check("planted: each kept item names the file that cites it",
          kept.get("OLD_PLAN.md", {}).get("cited_by") == ["backend/export_7.json"])
    pb = load("pr_body")
    _t, body, draft = pb.body(got)
    check("planted: kept items do not make the PR a draft", draft is False and "Failed steps" not in body)
    check("the PR lists kept items as kept lines", "**Kept, as expected**: 1 root notes." in body
          and "kept `OLD_PLAN.md`" in body and "backend/export_7.json" in body)
    repo2 = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "", "backend/x.json": "OLD_PLAN.md",
                      "app/r.ts": "// ./OLD_PLAN.md\n"})
    rn = load("root_notes")
    got2 = rn.move(repo2, "OLD_PLAN.md", "notes")
    check("planted: a pointer outside do-not-edit that cannot be rewritten is still a failure, not kept",
          got2["moved"] is False and not got2.get("kept"))


def _merge_repos(main_files, branch_files):
    """An origin repo with a start commit, a clone on branch nightly, then main and the branch each change files."""
    base = git_repo({"prd/00-contents.md": "c0\n", "prd/generated/grid.md": "g0\n", "prd/part-1/a.md": "a0\n", "notes/n.md": "n0\n"})
    g = lambda cwd, *a: subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t", *a], cwd=cwd, capture_output=True, text=True)
    g(base, "branch", "-M", "main")
    clone = tempfile.mkdtemp(prefix="nightly-clone-")
    subprocess.run(["git", "clone", "-q", base, clone], check=True, capture_output=True)
    g(clone, "config", "user.name", "t"); g(clone, "config", "user.email", "t@t")
    g(clone, "checkout", "-q", "-b", "nightly")
    for cwd, files in ((base, main_files), (clone, branch_files)):
        for rel, text in files.items():
            with open(os.path.join(cwd, rel), "w") as fh:
                fh.write(text)
        g(cwd, "add", "-A"); g(cwd, "commit", "-qm", "change")
    return clone


def test_merge_main():
    mm = load("merge_main")
    calls = []

    def fake_build(repo, book):
        calls.append(book)
        with open(os.path.join(repo, book, "00-contents.md"), "w") as fh:
            fh.write("rebuilt\n")
        return True, "built"

    clone = _merge_repos({"prd/00-contents.md": "c-main\n", "prd/generated/grid.md": "g-main\n", "prd/part-1/b.md": "b\n"},
                         {"prd/00-contents.md": "c-night\n", "prd/generated/grid.md": "g-night\n", "prd/part-1/a.md": "a-night\n"})
    got = mm.merge(clone, "prd", "main", build=fake_build)
    st = subprocess.run(["git", "status", "--porcelain"], cwd=clone, capture_output=True, text=True).stdout
    log = subprocess.run(["git", "log", "--format=%P", "-1"], cwd=clone, capture_output=True, text=True).stdout.split()
    check(f"planted: a built-file conflict is resolved and committed ({got})",
          got["merged"] and sorted(got["conflicts"]) == ["prd/00-contents.md", "prd/generated/grid.md"] and st == "" and len(log) == 2)
    check("planted: main's built file is taken, then the book is rebuilt",
          calls == ["prd"] and open(os.path.join(clone, "prd/generated/grid.md")).read() == "g-main\n"
          and open(os.path.join(clone, "prd/00-contents.md")).read() == "rebuilt\n"
          and open(os.path.join(clone, "prd/part-1/a.md")).read() == "a-night\n" and os.path.exists(os.path.join(clone, "prd/part-1/b.md")))
    clone2 = _merge_repos({"notes/n.md": "n-main\n", "prd/generated/grid.md": "g-main\n"},
                          {"notes/n.md": "n-night\n", "prd/generated/grid.md": "g-night\n"})
    head = subprocess.run(["git", "rev-parse", "HEAD"], cwd=clone2, capture_output=True, text=True).stdout
    got2 = mm.merge(clone2, "prd", "main", build=fake_build)
    st2 = subprocess.run(["git", "status", "--porcelain"], cwd=clone2, capture_output=True, text=True).stdout
    check(f"planted: a hand-file conflict aborts the merge and names the file ({got2})",
          got2["merged"] is False and got2["conflicts"] == ["notes/n.md"] and st2 == ""
          and subprocess.run(["git", "rev-parse", "HEAD"], cwd=clone2, capture_output=True, text=True).stdout == head
          and open(os.path.join(clone2, "notes/n.md")).read() == "n-night\n")
    clone3 = _merge_repos({"notes/n.md": "n-main\n", "prd/generated/grid.md": "g-main\n"},
                          {"notes/n.md": "n-night\n", "prd/generated/grid.md": "g-night\n"})
    rep = os.path.join(tempfile.mkdtemp(), "report.json")
    with open(rep, "w") as fh:
        json.dump({"date": "2026-10-28", "part": "part-1-projects", "counts": {}, "failures": []}, fh)
    r = run_cli(clone3, os.path.join(HERE, "merge_main.py"), "--book", "prd", "--branch", "main", "--report", rep)
    fails = json.load(open(rep))["failures"]
    check(f"planted: the CLI adds a failure that names the conflicting file ({fails})",
          r.returncode == 1 and len(fails) == 1 and fails[0]["step"] == "N7" and "notes/n.md" in fails[0]["what"])
    check("planted: that failure makes the PR a draft", load("pr_body").body(json.load(open(rep)))[2] is True)
    clone4 = _merge_repos({"prd/part-1/b.md": "b\n"}, {"prd/part-1/a.md": "a-night\n"})
    calls.clear()
    got4 = mm.merge(clone4, "prd", "main", build=fake_build)
    check(f"a clean merge rebuilds the book and commits what changed ({got4})",
          got4["merged"] and calls == ["prd"] and open(os.path.join(clone4, "prd/00-contents.md")).read() == "rebuilt\n"
          and subprocess.run(["git", "status", "--porcelain"], cwd=clone4, capture_output=True, text=True).stdout == "")


def test_after_merge():
    pb = load("pr_body")
    rep = {"date": "2026-10-28", "feature": "feat.projects", "counts": {}}
    _t, body, draft = pb.body(rep, ["node tools/sync.mjs --push", "make deploy"])
    check("the PR lists the after-merge commands", "**After merge, run**" in body
          and "- `node tools/sync.mjs --push`" in body and "- `make deploy`" in body)
    check("after-merge commands do not make a draft", draft is False)
    check("no after-merge commands, no section", "After merge, run" not in pb.body(rep)[1])
    td = tempfile.mkdtemp(prefix="nightly-after-")
    with open(os.path.join(td, "product-book.json"), "w") as fh:
        json.dump({"nightly": {"after_merge": ["echo hello-from-root > made.txt", "exit 3"]}}, fh)
    before = os.environ["PRODUCT_BOOK_SETTINGS"]
    os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(td, "product-book.json")
    try:
        check("planted: the settings key nightly.after_merge is read", pb.after_merge_commands() == ["echo hello-from-root > made.txt", "exit 3"])
        r = run_cli(tempfile.gettempdir(), os.path.join(HERE, "after_merge.py"))
        check("planted: each command runs from the repo root", os.path.exists(os.path.join(td, "made.txt")))
        check("planted: a non-zero exit is a failure line and exit 1",
              r.returncode == 1 and "failure: after merge, `exit 3` exited 3" in r.stdout and "1 failed" in r.stdout)
        r7 = run_cli(td, os.path.join(HERE, "pr_body.py"), "--report", _write_report(td, rep))
        check("the pr_body CLI reads the commands from settings", "- `exit 3`" in r7.stdout)
    finally:
        os.environ["PRODUCT_BOOK_SETTINGS"] = before
    r0 = run_cli(tempfile.gettempdir(), os.path.join(HERE, "after_merge.py"))
    check("no after-merge commands: says so, exit 0", r0.returncode == 0 and "not set" in r0.stdout)
    settings_text = open(os.path.join(PLUGIN, "SETTINGS.md")).read()
    check("SETTINGS.md has nightly.after_merge and nightly.do_not_edit",
          "`nightly.after_merge`" in settings_text and "`nightly.do_not_edit`" in settings_text)
    text = open(os.path.join(SKILL, "SKILL.md")).read()
    check("SKILL.md runs after_merge.py first in the morning and merge_main.py in N7",
          "after_merge.py" in text and "merge_main.py" in text and "Stage 0" in text)


FAKE_CLI = """
import fs from 'node:fs';
const args = process.argv.slice(2).filter((a) => a !== '--json');
fs.appendFileSync('calls.txt', args.join(' ') + '\\n');
const say = (code) => { console.log(JSON.stringify({error: {code, message: code + ' message'}})); process.exit(2); };
const answer = fs.existsSync('answer.txt') ? fs.readFileSync('answer.txt', 'utf8').trim() : '';
if (answer) say(answer);
if (args[1] === 'open') {
  const refused = fs.existsSync('open-answer.txt') ? fs.readFileSync('open-answer.txt', 'utf8').trim() : '';
  if (refused) say(refused);
  fs.writeFileSync('opened', 'yes');
} else if (!fs.existsSync('opened')) say('NOT_STARTED');
console.log('{}');
"""


def _app_with_solution(sync='{"tenant": "t.example.com", "solutionId": "e_1"}', answer=None, open_answer=None,
                       commands=("test -f backend/opened", "echo no-sign-in > plain.txt")):
    """The sample app: a backend folder whose records name a solution, and a stand-in for the CLI."""
    td = tempfile.mkdtemp(prefix="nightly-solution-")
    backend = os.path.join(td, "backend")
    os.makedirs(os.path.join(backend, ".nebula"))
    if sync is not None:
        with open(os.path.join(backend, ".nebula", "sync.json"), "w") as fh:
            fh.write(sync)
    for name, text in (("answer.txt", answer), ("open-answer.txt", open_answer)):
        if text:
            with open(os.path.join(backend, name), "w") as fh:
                fh.write(text)
    cli = os.path.join(td, "cli")
    os.makedirs(cli)
    with open(os.path.join(cli, "nebula.mjs"), "w") as fh:
        fh.write(FAKE_CLI)
    with open(os.path.join(td, "product-book.json"), "w") as fh:
        json.dump({"folders": {"backend": "backend"}, "nightly": {"after_merge": list(commands)}}, fh)
    return td, cli


def _after_merge(td, cli=None):
    env = dict(os.environ, PRODUCT_BOOK_SETTINGS=os.path.join(td, "product-book.json"), HOME=td)
    env.pop("NEBULA_SCRIPTS", None)
    if cli:
        env["NEBULA_SCRIPTS"] = cli
    return run_script([sys.executable, os.path.join(HERE, "after_merge.py")], cwd=td, env=env,
                          capture_output=True, text=True)


def test_skill_text_uses_the_one_lookup():
    """#270: dev-loop's SKILL.md told the agent to run node "$NEBULA_SCRIPTS/nebula.mjs" itself. With the
    variable unset that is node "/nebula.mjs", and it fails, though every script finds the newest install."""
    texts = {p: open(p).read() for p in glob.glob(os.path.join(SKILLS, "*", "SKILL.md"))}
    own = [os.path.relpath(p, PLUGIN) for p, t in texts.items() if "$NEBULA_SCRIPTS/" in t]
    check(f"planted #270: no SKILL.md builds the CLI path from $NEBULA_SCRIPTS by hand ({own})", own == [])
    check("dev-loop's SKILL.md opens the solution with the plugin's nebula_cli.py",
          "<plugin>/scripts/nebula_cli.py" in texts[os.path.join(SKILLS, "dev-loop", "SKILL.md")])
    script = os.path.join(PLUGIN, "scripts", "nebula_cli.py")
    td, cli = _app_with_solution()
    version = os.path.join(td, ".unifyapps-solutions", "plugin", "1.4.0", "scripts")
    os.makedirs(os.path.dirname(version))
    shutil.copytree(cli, version)
    env = dict(os.environ, PRODUCT_BOOK_SETTINGS=os.path.join(td, "product-book.json"), HOME=td)
    env.pop("NEBULA_SCRIPTS", None)
    r = run_script([sys.executable, script], cwd=td, env=env, capture_output=True, text=True)
    check(f"planted #270: with NEBULA_SCRIPTS unset, nebula_cli.py finds the newest install and opens the solution ({r.stdout.strip()[-80:]})",
          r.returncode == 0 and r.stdout.strip().endswith("ready") and "solution open --tenant t.example.com --id e_1" in _calls(td))
    td, _cli = _app_with_solution()
    env = dict(env, PRODUCT_BOOK_SETTINGS=os.path.join(td, "product-book.json"), HOME=td)
    r = run_script([sys.executable, script], cwd=td, env=env, capture_output=True, text=True)
    check(f"no install: nebula_cli.py names the one step and exits 1 ({r.stdout.strip()})",
          r.returncode == 1 and r.stdout.startswith("not ready: run /ua:setup in backend") and "Traceback" not in r.stderr)


def _calls(td):
    path = os.path.join(td, "backend", "calls.txt")
    return open(path).read().splitlines() if os.path.exists(path) else []


def test_after_merge_opens_the_solution():
    td, cli = _app_with_solution()
    r = _after_merge(td, cli)
    check("planted fresh-worktree-no-solution: the records' solution is opened and the command passes",
          r.returncode == 0 and "0 failed" in r.stdout)
    check("the open uses the tenant and id the records name, in the backend folder",
          "solution open --tenant t.example.com --id e_1" in _calls(td))
    check("planted open-starts-a-sync: the output warns not to commit the changed files",
          "Do not commit them" in r.stdout and "backend/" in r.stdout)
    r2 = _after_merge(td, cli)
    check("an open solution is not opened twice", r2.returncode == 0
          and sum(c.startswith("solution open") for c in _calls(td)) == 1)


def test_after_merge_names_the_step():
    for name, kw, step in (
            ("privacy check ran out", {"answer": "PRIVACY_CHECK_REQUIRED"}, "/ua:privacy-check"),
            ("plugin too old", {"answer": "UPDATE_REQUIRED"}, "/ua:update"),
            ("sign-in ran out on open", {"open_answer": "AUTH_EXPIRED"}, "/ua:setup"),
            ("no sign-in on open", {"open_answer": "NOT_STARTED"}, "/ua:setup in backend"),
            ("records name no solution", {"sync": "{}"}, "/ua:setup in backend"),
            ("no records file", {"sync": None}, "/ua:setup in backend")):
        td, cli = _app_with_solution(**kw)
        r = _after_merge(td, cli)
        lines = [l for l in r.stdout.splitlines() if l.startswith("failure:")]
        check(f"planted {name}: the failure line names {step}, not only the exit code",
              r.returncode == 1 and len(lines) == 1 and "test -f backend/opened" in lines[0] and step in lines[0])
        check(f"{name}: a command that needs no sign-in still runs", os.path.exists(os.path.join(td, "plain.txt")))
    td, _cli = _app_with_solution()
    r = _after_merge(td)
    check("planted no CLI installed: the failure line names the setup step",
          r.returncode == 1 and "/ua:setup in backend" in r.stdout and "failure:" in r.stdout)


def test_after_merge_no_records_no_check():
    td = tempfile.mkdtemp(prefix="nightly-plain-")
    os.makedirs(os.path.join(td, "backend"))
    with open(os.path.join(td, "product-book.json"), "w") as fh:
        json.dump({"folders": {"backend": "backend"}, "nightly": {"after_merge": ["exit 3"]}}, fh)
    r = _after_merge(td)
    check("an app with no solution records gets no check and no setup step",
          r.returncode == 1 and "/ua:" not in r.stdout and "exit 3` exited 3" in r.stdout)


def _write_report(folder, rep):
    path = os.path.join(folder, "report.json")
    with open(path, "w") as fh:
        json.dump(rep, fh)
    return path


def test_pr_body_says_found():
    """Planted: the app's "found or missed" PR check must pass on every nightly PR body.
    Calls improve-loop's own pr_answer.read_answer, so its rule is not copied here."""
    spec = importlib.util.spec_from_file_location("pr_answer", os.path.join(SKILLS, "improve-loop", "scripts", "pr_answer.py"))
    pa = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pa)
    pb = load("pr_body")
    reports = [
        {"date": "2026-10-28", "feature": "feat.projects", "counts": {"gap_rows": 2}},
        {"date": "2026-11-01", "feature": "feat.people", "counts": {}},
        {"date": "2026-10-28", "feature": "feat.tasks", "counts": {"notes_kept": 1},
         "failures": [{"step": "N7", "what": "main was not merged: notes/n.md"}],
         "kept": [{"step": "N5.2", "file": "OLD.md", "why": "pointed at from files the night may not edit", "cited_by": ["backend/x.json"]}],
         "not_written": [{"id": "n1", "why": "refused: missing source"}]},
        {},
    ]
    for rep in reports:
        _t, body, _d = pb.body(rep, ["make sync"])
        got = pa.read_answer(body)
        check(f"planted: pr_answer reads the nightly body as found ({rep.get('feature')}: {got['answer']})", got["answer"] == "found")
        check("the found line is the last line", body.splitlines()[-1].startswith("**Found or missed:** found."))


def test_pr_body_every_count():
    """#291: the PR body printed only the counts it named, so book errors, code-quality findings,
    notes moved and skills-todo rows were added to it by hand, every night."""
    pb = load("pr_body")
    rep = {"date": "2026-11-03", "feature": "feat.tasks", "counts": {
        "book_errors": 3, "code_quality": 2, "notes_moved": 1, "skills_todo_added": 4, "today_rows_read": 30,
        "today_rows_total": 120, "a_count_added_later": 7}, "leaked": [
        {"row": "t9", "ticket": "TB-9", "leak": 'cleanup step 1 did not run to the end: timeout; saved: {"tid": "T7"}'}]}
    _t, body, draft = pb.body(rep)
    check("planted: every count in report.json is in the body by its own name, a new one too",
          all(f"`{k}` {v}" in body for k, v in rep["counts"].items()))
    check("planted #292: a record left on the test tenant is listed with its saved ids, and is no draft",
          "**Left on the test tenant** (1)" in body and '"tid": "T7"' in body and draft is False)
    repo = git_repo({"prd-work/notes/skills-todo.md": "## From line runs\n\n| id | slice | skill |\n|---|---|---|\n| t.1 | gaps | a |\n"})
    g = lambda *a: subprocess.run(["git", *a], cwd=repo, capture_output=True, text=True, check=True)
    g("update-ref", "refs/remotes/origin/main", "HEAD")
    with open(os.path.join(repo, "prd-work/notes/skills-todo.md"), "a") as fh:
        fh.write("| t.2 | gaps | lead-loop |\n| t.3 | gaps | lead-loop |\n")
    g("-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qam", "N6 rows")
    rep_path = os.path.join(repo, "prd-work", "nightly", "2026-11-03", "report.json")
    os.makedirs(os.path.dirname(rep_path))
    with open(rep_path, "w") as fh:
        json.dump({"date": "2026-11-03", "feature": "feat.tasks", "counts": {}}, fh)
    with open(os.path.join(os.path.dirname(rep_path), "review.md"), "w") as fh:
        fh.write("today rows sampled: 30 of 120\n")
    out = run_cli(repo, os.path.join(HERE, "pr_body.py"), "--report", rep_path).stdout
    check(f"planted: the CLI counts the skills-todo rows the night added, from git, and the rows N3 read",
          "`skills_todo_added` 2" in out and "`today_rows_read` 30" in out and "`today_rows_total` 120" in out)
    notes = git_repo({"OLD_PLAN.md": "plan", "notes/README.md": "| `OLD_PLAN.md` | a plan |\n"})
    moved_rep = _write_report(notes, {"date": "2026-11-03", "feature": "feat.tasks", "counts": {}})
    run_cli(notes, os.path.join(HERE, "root_notes.py"), "move", "OLD_PLAN.md", "--to", "notes", "--report", moved_rep)
    check("planted: a moved root note is counted in counts.notes_moved", json.load(open(moved_rep))["counts"].get("notes_moved") == 1)


def test_pr_body_rows():
    """Planted: the night's row counts show in the PR, and a failed row does not make it a draft."""
    pb = load("pr_body")
    rep = {"date": "2026-11-03", "feature": "feat.tasks", "counts": {"rows_pass": 3, "rows_fail": 1,
                                                                     "rows_not_run": 2, "rows_waiting": 4}}
    title, text, draft = pb.body(rep)
    check("pr_body: the rows line names pass, fail, not run and waiting",
          "**3** pass · **1** fail · **2** not run · **4** waiting" in text and "proof-runs/2026-11-03.md" in text)
    check("pr_body: a failed row is not a failed step", not draft)


if __name__ == "__main__":
    for name, fn in sorted(globals().items()):
        if name.startswith("test_") and callable(fn):
            fn()
    sys.exit(1 if FAILS else 0)
