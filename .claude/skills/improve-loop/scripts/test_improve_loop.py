#!/usr/bin/env python3
"""Fixture tests for improve-loop, with the four planted faults the brief named:

1. two lines that share one cause fold into ONE issue (one group, both evidence ids kept).
2. an existing issue already carrying the cause's fingerprint makes dedupe say "comment",
   never "create" (so a second run never files a duplicate).
3. a line with no evidence (empty "what"/"where") is refused -- never turned into a cause.
4. a cause written in app-specific words (our product name, a ticket id) is flagged, never
   let through to become an issue body.

And for merged PRs (collect.py --prs, pr_answer.py, dedupe.py --ids): a missed PR becomes one
row, a found PR does not, a PR with no answer is reported and never guessed, a missed PR with
no system fix is reported, a bot's PR and a skills-copy PR are skipped, and a second run of
the same night adds no comment.

    python3 test_improve_loop.py

Exit 0 only when every real behaviour holds AND every planted fault is caught.
"""
import importlib.util
import json
import os
import sys
import tempfile
import shutil

HERE = os.path.dirname(os.path.realpath(__file__))
FIXTURES = os.path.join(os.path.dirname(HERE), "fixtures")


os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(FIXTURES, "taskboard.product-book.json")


def _load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    sys.modules[name] = mod
    spec.loader.exec_module(mod)
    return mod


common = _load("improve_loop_common", os.path.join(HERE, "common.py"))
collect = _load("improve_loop_collect", os.path.join(HERE, "collect.py"))
triage = _load("improve_loop_triage", os.path.join(HERE, "triage.py"))
dedupe = _load("improve_loop_dedupe", os.path.join(HERE, "dedupe.py"))
body = _load("improve_loop_body", os.path.join(HERE, "body.py"))
write_back = _load("improve_loop_write_back", os.path.join(HERE, "write_back.py"))
pr_answer = _load("improve_loop_pr_answer", os.path.join(HERE, "pr_answer.py"))

FAILS = []


def check(name, cond):
    if cond:
        print(f"ok   {name}")
    else:
        print(f"FAIL {name}")
        FAILS.append(name)


def fresh_work():
    td = tempfile.mkdtemp(prefix="improve-loop-test-")
    os.makedirs(os.path.join(td, "work", "notes"))
    shutil.copy(os.path.join(FIXTURES, "skills-todo.md"), os.path.join(td, "work", "notes", "skills-todo.md"))
    return os.path.join(td, "work")


def main():
    work = fresh_work()
    pilots_dir = os.path.join(FIXTURES, "pilots")

    # ---- collect.py ------------------------------------------------------------------
    result = collect.collect(work, pilots_dir)
    rows = result["rows"]
    by_id = {r["id"]: r for r in rows}

    check("todo.1 and todo.2 are both collected, each with real evidence",
          "todo.1" in by_id and "todo.2" in by_id)
    check("PLANTED FAULT 3 caught: todo.3 has no evidence (empty what/where) and is skipped, "
          "never collected as a row",
          "todo.3" not in by_id)
    check("the fixed row todo.4 is never collected (only 'open' rows feed the loop)",
          "todo.4" not in by_id)
    pilot_rows = [r for r in rows if r["source"] == "widget-loop.md"]
    check("the pilot's 'What went wrong' table row is collected",
          any("deleted target" in r["what"] for r in pilot_rows))
    check("the pilot's 'Problems found' numbered bold item is collected",
          any("normal-severity gap" in r["what"] for r in pilot_rows))
    check("PLANTED FAULT (#800) caught: two rows sharing a hand-numbered id (merged from two "
          "branches) are reported as a duplicate, not silently shadowed",
          result["duplicate_ids"] == ["todo.5"])
    check("PLANTED FAULT (#800) caught: a row pasted under the wrong heading, with no "
          "header/divider above it, is reported as an orphan row rather than silently invisible",
          any("todo.9" in o for o in result["orphan_rows"]))
    check("PLANTED FAULT (#835) caught: a table under a second, differently-worded heading, "
          "with the same column shape, is still collected -- the reader matches by header "
          "shape, not by heading text",
          "todo.10" in by_id)
    check("PLANTED FAULT (#835) caught: a prose bullet marked open, never a table row at all, "
          "is reported in unstructured_open_lines rather than silently never read again",
          any("a bullet line written in good faith" in o for o in result["unstructured_open_lines"]))
    check("a prose bullet that marks itself DONE is left out of unstructured_open_lines, same "
          "as a closed table row",
          not any("already resolved by hand" in o for o in result["unstructured_open_lines"]))

    test_one_row_shape()

    # ---- triage.py: two lines, one cause -> one group ---------------------------------
    evidence = {"rows": rows, "skipped": result["skipped"]}
    good_cause = {
        "slug": "no-frontend-render-pass",
        "cause": "a gap-finding step never checks what a screen shows for a deleted link or "
                 "a refusal reason it builds itself, so a screen can show a blank, a raw id, "
                 "or stale wording with nothing catching it before a person does",
        "fix_lives_in": "the gap-finding step's own frontend pass",
        "area": "scan-gaps",
        "evidence_ids": ["todo.1", "todo.2"],
    }
    pilot_row_id = next(r["id"] for r in pilot_rows if "deleted target" in r["what"])
    good_cause_with_pilot = {**good_cause, "evidence_ids": ["todo.1", "todo.2", pilot_row_id]}
    ok, problems = triage.check_causes([good_cause_with_pilot], by_id)
    check("PLANTED FAULT 1 resolved: 2 (now 3) evidence rows sharing one cause fold into "
          "exactly ONE group, not two or three issues",
          len(ok) == 1 and set(ok[0]["evidence_ids"]) == {"todo.1", "todo.2", pilot_row_id})
    check("a clean cause has no problems reported",
          problems == [])

    # ---- triage.py: PLANTED FAULT (#844), the remainder this run did not cover -------
    rem = triage.remainder(evidence, ok)
    rem_ids = [r["id"] for r in rem]
    check("PLANTED FAULT (#844) caught: a row no cause this run filed, with no issue link "
          "written back yet, shows up in the remainder instead of silently piling up unseen",
          "todo.5" in rem_ids)
    check("a row this run's own cause covers is never also counted in the remainder",
          "todo.1" not in rem_ids and "todo.2" not in rem_ids and pilot_row_id not in rem_ids)
    linked_row = dict(by_id["todo.1"], fix_hint="do the thing -> #55")
    evidence_with_link = {"rows": [linked_row if r["id"] == "todo.1" else r for r in rows],
                           "skipped": result["skipped"]}
    ok_none, _ = triage.check_causes([], by_id)
    rem2 = triage.remainder(evidence_with_link, ok_none)
    check("a row already carrying an issue link (write_back.py ran for it) is never counted "
          "in the remainder, even when no cause this run covers it",
          "todo.1" not in [r["id"] for r in rem2])

    # ---- triage.py: PLANTED FAULT 3, a cause naming a row with no evidence -----------
    bad_evidence_cause = {**good_cause, "slug": "bad-evidence", "evidence_ids": ["todo.1", "todo.99-missing"]}
    ok2, problems2 = triage.check_causes([bad_evidence_cause], by_id)
    check("PLANTED FAULT 3 caught: a cause naming a non-existent/no-evidence row is refused, "
          "not silently dropped to just the good row",
          ok2 == [] and any(p["slug"] == "bad-evidence" for p in problems2))

    # ---- triage.py: PLANTED FAULT 4, app-specific words in the cause text -------------
    app_specific_cause = {
        "slug": "taskboard-words",
        "cause": "Taskboard's label screen for ticket TB-292 shows the wrong text",
        "fix_lives_in": "scan-gaps",
        "area": "scan-gaps",
        "evidence_ids": ["todo.1"],
    }
    ok3, problems3 = triage.check_causes([app_specific_cause], by_id)
    check("PLANTED FAULT 4 caught: a cause written with the app's own name and a ticket id "
          "is flagged and refused, never let through as 'general words'",
          ok3 == [] and any(p["slug"] == "taskboard-words" and p["problem"].startswith("app-specific")
                             for p in problems3))
    check("the flagged words name is useful (the product name and the ticket id, not just 'bad')",
          "taskboard" in problems3[0]["detail"] and "TB-292" in problems3[0]["detail"])

    # ---- triage.py: a tool's own fault goes to that tool's repo ---------------------
    tool_cause = {"slug": "draft-run-hides-output", "repo": "acme/nebula-plugin",
                  "cause": "a nebula draft test run does not return what the automation answered",
                  "fix_lives_in": "the plugin's trigger tool", "area": "tooling", "evidence_ids": ["todo.1"]}
    ok4, problems4 = triage.check_causes([tool_cause], by_id)
    check("a cause filed in a tool's own repo may name that tool, and keeps its repo",
          len(ok4) == 1 and ok4[0]["repo"] == "acme/nebula-plugin" and problems4 == [])
    wrong_repo = dict(tool_cause, slug="wrong-repo", repo="acme/nebula-plugin",
                      cause="the taskboard draft run hides output")
    ok5, problems5 = triage.check_causes([wrong_repo], by_id)
    check("PLANTED FAULT 5 caught: a tool-repo cause still may not name our app",
          ok5 == [] and problems5 and "taskboard" in problems5[0]["detail"])
    ok6, problems6 = triage.check_causes([dict(tool_cause, slug="nowhere", repo="someone/else")], by_id)
    check("PLANTED FAULT 6 caught: a repo not on the list is refused",
          ok6 == [] and problems6 and problems6[0]["problem"] == "unknown repo")
    ok7, _ = triage.check_causes([dict(tool_cause, slug="own", repo="", cause="a draft run hides its output")], by_id)
    check("no repo means our own repo", len(ok7) == 1 and ok7[0]["repo"] == "acme/taskboard")
    skill_cause = dict(tool_cause, slug="skill-fix", repo="", area="scan-gaps",
                       cause="a gap-finding step never reads a screen's error text")
    ok8, _ = triage.check_causes([skill_cause], by_id)
    check("a cause whose area is a skill goes to the plugin's own repo",
          common.SKILLS_REPO and len(ok8) == 1 and ok8[0]["repo"] == common.SKILLS_REPO)
    ok9, _ = triage.check_causes([dict(skill_cause, slug="skill-fix-here", repo="acme/taskboard")], by_id)
    check("a cause that names its repo keeps it, even with a skill area",
          len(ok9) == 1 and ok9[0]["repo"] == "acme/taskboard")

    # ---- triage.py: a tool's fault goes to that tool's tracker, or is reported unroutable (#9) ----
    export_fault = {"slug": "export-says-synced", "tool": "export-tool",
                    "cause": "the export-tool sync says it worked with zero changes and leaves the export old",
                    "fix_lives_in": "the export-tool sync step", "area": "tooling", "evidence_ids": ["todo.1"]}
    ok10, problems10 = triage.check_causes([export_fault], by_id)
    check("a cause that names its tool goes to the tracker improve.tool_repos lists for that tool",
          len(ok10) == 1 and ok10[0]["repo"] == "acme/export-tool" and problems10 == [])
    no_tracker = dict(export_fault, slug="encoder-drops-frames", tool="video-encoder",
                      cause="the video-encoder reports success for a file it did not write")
    ok11, problems11 = triage.check_causes([no_tracker], by_id)
    check("PLANTED FAULT (#9) caught: a tool cause with no tracker is unroutable, never filed in our repo",
          ok11 == [] and problems11 and problems11[0]["problem"] == "unroutable"
          and "video-encoder" in " ".join(problems11[0]["detail"]))
    ok12, problems12 = triage.check_causes([dict(export_fault, slug="tool-in-ours", repo="acme/taskboard")], by_id)
    check("PLANTED FAULT (#9) caught: a tool cause pointed at our own repo is refused",
          ok12 == [] and problems12 and problems12[0]["problem"] == "unroutable")

    # ---- dedupe.py: PLANTED FAULT 2, existing fingerprint -> comment, not create -----
    existing = [
        {"number": 42, "title": "some other issue", "body": "no fingerprint here", "state": "OPEN"},
        {"number": 7, "title": "old cause", "body": common.fingerprint("no-frontend-render-pass") + "\nbody text",
         "state": "CLOSED"},
    ]
    action, number, _ = dedupe.decide(existing, "no-frontend-render-pass")
    check("PLANTED FAULT 2 caught: an existing (even closed) issue with this cause's "
          "fingerprint makes dedupe say 'comment' on #7, never 'create' a duplicate",
          action == "comment" and number == 7)
    action2, number2, _ = dedupe.decide(existing, "a-brand-new-cause")
    check("a cause with no matching fingerprint anywhere says 'create'",
          action2 == "create" and number2 is None)

    # ---- body.py: the fixed shape, with the fingerprint embedded ----------------------
    cause_for_body = {
        **ok[0],
        "title": "Add a frontend render pass to gap finding",
        "occurrences": [{"date": "2026-10-19", "ticket_or_slice": "todo.1", "file_line": "find.py",
                          "symptom": "a deleted link's name renders blank", "cost": "1 missed ticket wave"}],
        "fix_steps": ["Add a check that compares a screen's rendered text to the book's row"],
        "planted_test": "a fixture screen that shows a raw id for a deleted link must fail the check",
        "done_when": ["the planted test fails on old code and passes after the fix"],
        "out_of_scope": ["backend-only gaps with no screen"],
        "links": ["prd-work/pilots/widget-loop.md"],
    }
    title, rendered = body.render(cause_for_body)
    check("the issue body carries the exact fingerprint line dedupe.py looks for",
          common.fingerprint("no-frontend-render-pass") in rendered)
    check("the issue body ends with the required Claude Code attribution line",
          rendered.strip().endswith(common.GENERATED_LINE))
    for heading in ("## Summary", "## What happened", "## Root cause", "## Where the fix lives",
                     "## The fix", "## Planted test to add", "## Done when", "## Out of scope", "## Links"):
        check(f"the issue body has the required section {heading}", heading in rendered)

    # ---- body.py: PLANTED FAULT (#843), the renderer takes triage.py's own wrapper ---
    wrapped_one = {"causes": [cause_for_body], "problems": []}
    title_w, rendered_w = body.render(body.select_cause(wrapped_one))
    check("PLANTED FAULT (#843) caught: handing the renderer triage.py's own output file "
          "(the {causes: [...]} wrapper, not a bare cause) renders the same body as the bare "
          "cause, with no reshaping in between",
          rendered_w == rendered and title_w == title)
    second_cause = {**cause_for_body, "slug": "second-cause"}
    wrapped_two = {"causes": [cause_for_body, second_cause], "problems": []}
    try:
        body.select_cause(wrapped_two)
        picked_without_slug_raised = False
    except body.RenderError:
        picked_without_slug_raised = True
    check("a wrapper carrying several causes refuses to guess which one to render",
          picked_without_slug_raised)
    picked = body.select_cause(wrapped_two, slug="second-cause")
    check("--slug picks the named cause out of a multi-cause wrapper",
          picked["slug"] == "second-cause")

    # ---- body.py: PLANTED FAULT (#843), a bad occurrence must fail, never render a
    # placeholder into the evidence section --------------------------------------------
    cause_bad_occurrence = {
        **cause_for_body,
        "occurrences": [{"date": "2026-10-19", "ticket_or_slice": "todo.1"}],  # no symptom, no file_line
    }
    try:
        body.render(cause_bad_occurrence)
        bad_occurrence_raised = False
    except body.RenderError as e:
        bad_occurrence_raised = True
        bad_occurrence_message = str(e)
    check("PLANTED FAULT (#843) caught: an occurrence with no symptom and no file reference "
          "fails the render instead of printing 'unknown date (n/a) n/a --' with an empty "
          "symptom",
          bad_occurrence_raised)
    check("the refusal names what is actually missing",
          "symptom" in bad_occurrence_message and "file_line" in bad_occurrence_message)
    title_ok, rendered_ok = body.render(cause_for_body)
    check("a complete cause (occurrences with symptom and file_line filled in) still renders "
          "exactly as before",
          rendered_ok == rendered)

    # ---- write_back.py: marks the line, never deletes it ------------------------------
    write_back.mark(work, "todo.1", 123)
    with open(os.path.join(work, "notes", "skills-todo.md"), encoding="utf-8") as fh:
        after = fh.read()
    check("write_back marks todo.1 with the issue link",
          "-> #123" in after and "todo.1" in after)
    check("write_back never deletes the row -- todo.2's own line is untouched",
          "a different field, and it drifted" in after)
    write_back.mark(work, "todo.1", 123)  # idempotent: running it twice must not double the link
    with open(os.path.join(work, "notes", "skills-todo.md"), encoding="utf-8") as fh:
        twice = fh.read()
    check("write_back run twice on the same todo does not duplicate the link",
          twice.count("-> #123") == 1)
    # planted fault: a cell holding an escaped \| must keep it escaped, or the row grows a cell
    with open(os.path.join(work, "notes", "skills-todo.md"), "a", encoding="utf-8") as fh:
        fh.write("\n## From line runs, escaped\n\n| id | slice | skill | step | what | smallest fix | status |\n"
                 "|---|---|---|---|---|---|---|\n"
                 "| todo.20 | gaps | scan-gaps | find step | the `a \\| b` quote lost one side | read both sides | open |\n")
    write_back.mark(work, "todo.20", 124)
    with open(os.path.join(work, "notes", "skills-todo.md"), encoding="utf-8") as fh:
        row20 = next(ln for ln in fh if ln.startswith("| todo.20 |"))
    check("write_back keeps a \\| inside a cell escaped, so the row still has 7 cells",
          len(collect.md.split_row(row20)) == 7 and "-> #124" in row20)
    # a saved prompt named as the source (skills_todo.py add --skill prompt:<name>) is gathered like any row
    with open(os.path.join(work, "notes", "skills-todo.md"), "a", encoding="utf-8") as fh:
        fh.write("| todo.21 | gaps | prompt:nightly-review | step 2 | the prompt never says which feature it "
                 "reviewed | name the feature in the prompt's first line | open |\n")
    gathered = {r["id"]: r for r in collect.from_skills_todo(work)[0]}
    check("collect reads a row whose source is a saved prompt (prompt:<name>)",
          "todo.21" in gathered and "prompt:nightly-review" in gathered["todo.21"]["where"])

    test_merged_prs(work)

    print()
    if FAILS:
        print(f"{len(FAILS)} FAILED: {FAILS}")
        sys.exit(1)
    print("all improve-loop tests passed")


FOUR_COLUMNS = """
## From line runs

| skill | step | what | smallest fix |
|---|---|---|---|
| write-proofs | Step 2 | a Taskboard task create was checked only on the new task's page | read the project list again after leaving |
"""


def run_collect(work, *extra):
    import subprocess
    p = subprocess.run([sys.executable, os.path.join(HERE, "collect.py"), "--work", work,
                        "--pilots", os.path.join(work, "no-pilots"), *extra], capture_output=True, text=True)
    return p.returncode, p.stdout + p.stderr


def test_one_row_shape():
    # PLANTED FAULT (#19): a run writes its lines in a 4-column table. They must be refused, not dropped.
    work = fresh_work()
    with open(os.path.join(work, "notes", "skills-todo.md"), "a", encoding="utf-8") as fh:
        fh.write(FOUR_COLUMNS)
    result = collect.collect(work, os.path.join(FIXTURES, "pilots"))
    check("PLANTED FAULT (#19) caught: a table whose header is not the one row shape is in refused_tables",
          any("skill | step | what | smallest fix" in t for t in result.get("refused_tables", [])))
    code, out = run_collect(work)
    check("PLANTED FAULT (#19) caught: collect.py exits 1 when it refuses a table", code == 1)

    # PLANTED FAULT (#19): went-wrong.md says this run wrote todo.12, but the gather cannot find it
    slice_dir = os.path.join(work, "slices", "slice.task-create")
    os.makedirs(slice_dir)
    with open(os.path.join(slice_dir, "went-wrong.md"), "w", encoding="utf-8") as fh:
        fh.write("| skill | step | todo |\n|---|---|---|\n| write-proofs | Step 2 | todo.12 |\n")
    result = collect.collect(work, os.path.join(FIXTURES, "pilots"), slice_dir=slice_dir)
    check("PLANTED FAULT (#19) caught: a run whose own line the gather cannot find is in missing_own_lines",
          result.get("missing_own_lines") == ["todo.12"])

    # the run's own lines are in the one shape: nothing missing, nothing refused
    work = fresh_work()
    slice_dir = os.path.join(work, "slices", "slice.widget-rename")
    os.makedirs(slice_dir)
    with open(os.path.join(slice_dir, "went-wrong.md"), "w", encoding="utf-8") as fh:
        fh.write("| skill | step | todo |\n|---|---|---|\n| scan-gaps | find step | todo.2 |\n"
                 "| write-proofs | Step 4 | none |\n")
    code, out = run_collect(work, "--slice", slice_dir)
    got = json.loads(out) if code == 0 else {}
    check("a run whose own lines are all in the one shape passes, with nothing refused",
          code == 0 and got.get("missing_own_lines") == [] and got.get("refused_tables") == [])


def test_merged_prs(work):
    out = collect.collect(work, os.path.join(FIXTURES, "pilots"), os.path.join(FIXTURES, "merged-prs.json"))
    prs = out["prs"]
    ids = {r["id"] for r in out["rows"] if r["source"] == "merged-pr"}
    check("a PR that says missed becomes one row, keeping its system fix",
          "pr.101" in ids and any(r["id"] == "pr.101" and "product-book#9" in r["fix_hint"]
                                  for r in out["rows"]))
    check("a PR that says found makes no row", "pr.102" not in ids and prs["found"] == [102])
    check("PLANTED FAULT caught: a PR with no answer is reported, never guessed into a row",
          "pr.103" not in ids and prs["no_answer"] == [103])
    check("PLANTED FAULT caught: a missed PR that names no system fix is reported",
          prs["missed_no_fix"] == [104] and "pr.104" in ids)
    check("a skills-copy PR and a bot's PR are skipped, with the reason",
          sorted(x["number"] for x in prs["skipped"]) == [105, 106] and not ids & {"pr.105", "pr.106"})
    check("every PR is counted once", prs["read"] == 7)
    check("a skills-todo link counts as a system fix", "pr.107" in ids and 107 not in prs["missed_no_fix"])

    # The answer's many shapes, all read the same way.
    shapes = {
        "## Found or missed?\n\n**Missed.** x": "missed",
        "**Found or missed:** missed. The client found it.": "missed",
        "**Found or missed?** The book missed it.": "missed",
        "**Found or missed by the book?** Found. The gap rows are x": "found",
        "Missed by the book (layout), found by QA.": "missed",
        "## Found by the book, or missed?\nMostly missed.": "missed",
        "QA found one more filter.": "none",
        "**Found or missed:** not sure yet": "unclear",
        "Adds the \"found or missed\" job.\n\n**Found or missed:** missed. x": "missed",
        "Adds the found or missed job, and Found by the book: gap row x": "found",
        "It says if the book found or missed the work. It also fails a missed PR.": "unclear",
    }
    for text, want in shapes.items():
        check(f"the answer in {text[:40]!r} reads as {want}", pr_answer.read_answer(text)["answer"] == want)

    copy_files = [".claude/skills/x/SKILL.md", "prd/part-1-billing/invoice/00-about.md"]
    check("the skills copy's PR is skipped even though it upgrades the book and a person's token opened it",
          pr_answer.skip_reason("a-person", copy_files, "product-book/update-skills") != "")
    check("the same files on any other branch still need an answer",
          pr_answer.skip_reason("a-person", copy_files, "feat/invoice-void") == "")

    t, b = body.render({"slug": "no-deleted-link-check", "cause": "c", "fix_lives_in": "f",
                        "evidence_ids": ["pr.101", "todo.1"]})
    check("the issue body lists its evidence ids, so dedupe --ids can find them later",
          "Evidence ids: pr.101, todo.1" in b
          and dedupe.decide([{"number": 1, "body": b}], "no-deleted-link-check", ["pr.101"])[0] == "nothing")

    # dedupe --ids: a second run of the same night adds nothing.
    issue = [{"number": 9, "body": common.fingerprint("no-deleted-link-check") + "\nfrom pr.101",
              "comments": [{"body": "New evidence: pr.104"}]}]
    check("an id already in the issue body or a comment is not added again",
          dedupe.decide(issue, "no-deleted-link-check", ["pr.101", "pr.104"]) == ("nothing", 9, []))
    check("a new id is still added as a comment",
          dedupe.decide(issue, "no-deleted-link-check", ["pr.101", "pr.107"]) == ("comment", 9, ["pr.107"]))
    check("pr.10 is not read as listed when only pr.101 is there",
          dedupe.decide(issue, "no-deleted-link-check", ["pr.10"]) == ("comment", 9, ["pr.10"]))


if __name__ == "__main__":
    main()
