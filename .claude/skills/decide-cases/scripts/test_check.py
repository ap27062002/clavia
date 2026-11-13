"""Test decide-cases' scripts on a tiny fixture.

Run:  python3 test_check.py

1. The good fixture passes check.py.
2. list_rows.py on a copy keeps every answer, and the copy still passes.
3. list_rows.py on a fresh slice lists the 7 required rows of the fixture change, one of each kind.
4. Each planted fault makes its check fail. The test fails if any fault is missed.
"""
import io
import os
import shutil
import sys
import tempfile
from contextlib import redirect_stdout

HERE = os.path.dirname(os.path.realpath(__file__))
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "fixtures", "product-book.json")  # the Taskboard sample
sys.path.insert(0, HERE)
import check  # noqa: E402
import list_rows  # noqa: E402

FX = os.path.join(HERE, "fixtures")
BOOK = os.path.join(FX, "book")
SLICE = "slice.label-untag-all"
FINDINGS = os.path.join(FX, "work", "findings")
ALIAS = [f"docs={os.path.join(FX, 'ref')}"]


def list_rows_read(d):
    from common import read_change
    return read_change(os.path.join(d, "chg.md"))


def run_check(slice_dir):
    return check.run(BOOK, slice_dir, FINDINGS, ALIAS)


def failing(res):
    return {cid for cid, r in res.items() if r["blocking"] and r["items"]}


def copy_slice(tmp, name):
    d = os.path.join(tmp, name, SLICE)
    shutil.copytree(os.path.join(FX, SLICE), d)
    return d


def edit(path, old, new):
    t = open(path).read()
    assert old in t, f"fixture text not found in {path}: {old!r}"
    open(path, "w").write(t.replace(old, new, 1))


KIND_ROW = "| a kind change keeps the label on its tasks | none | two-way |"


def door_row(words):
    """The label.update row changes what the book says; its reason now names a door (the second run's 4 misses)."""
    return lambda d: edit(f"{d}/cases.md", KIND_ROW, f"| a kind change keeps the label on its tasks; {words} | none | two-way |")


# each fault: (name, the check that must fail, a function that plants it in a slice folder)
FAULTS = [
    # e2e2.36 and e2e2.28: door words in a changed row's reason make it one-way
    ("a changed row rewrites stored data (a data move) but is two-way", "C09",
     door_row("a data move rewrites the stored label ids on old tasks")),
    ("a changed row makes a privacy call but is two-way", "C09",
     door_row("the label name is not personal, so history may copy it")),
    ("a changed row changes who may act but is two-way", "C09",
     door_row("only people with write rights on the label may change its kind")),
    ("a changed row loses history but is two-way", "C09",
     door_row("the label's change history is lost")),
    # #279: a word that says something stays as it is ("already", "unchanged", "as today") never makes a door
    # part of a reason silent. Each of these is a real one-way door
    ("a data move rewrites ids already stored, but the row is two-way", "C09",
     door_row("a data move rewrites the label ids already stored on old tasks")),
    ("history is lost while the rest is unchanged, but the row is two-way", "C09",
     door_row("the label's change history is lost, while the rest is unchanged")),
    ("a new write right, next to what any member can do today, but the row is two-way", "C09",
     door_row("only people with write rights on the label may change its kind, as today any member can")),
    ("history already lost after 30 days is now deleted at once, but the row is two-way", "C09",
     door_row("the label's change history is already lost after 30 days, so the new purge deletes it at once")),
    # e2e2.28: sends that leave the app are one-way too
    ("a changed row makes the reminder send the email again to people part way through, but is two-way", "C09",
     door_row("the task reminder sends the email again to people part way through")),
    ("a changed row writes to the CRM but is two-way", "C09",
     door_row("the label sync writes the new kind to the CRM")),
    ("a changed row's test run emails real leads but is two-way", "C09",
     door_row("its proof emails the real leads on the list")),
    ("two rows share a question but not a door", "C09",
     lambda d: edit(f"{d}/cases.md", KIND_ROW, "| a kind change keeps the label on its tasks | q.project-steps-for-started | two-way |")),
    # e2e2.26: a row whose answer changes the book cites its own id; a reason names a made-up id
    ("a changed row's source is 'see' its own id", "C10",
     lambda d: edit(f"{d}/cases.md", "| task.l.project | keep | keep | completing a task does not change its project |",
                    "| task.l.project | keep | clear | completing a task clears its project |")),
    ("a reason names a rule the book does not have", "C10",
     lambda d: edit(f"{d}/cases.md", "| a kind change keeps the label on its tasks |",
                    "| a kind change keeps the label on its tasks, as label.update.r.made-up says |")),
    ("an open one-way question marks no recommended option", "C07",
     lambda d: edit(f"{d}/cases.md", "recommended: keep the old steps for people who started\n", "")),
    ("S2 starts before S1 gave a bug its class", "C13",
     lambda d: edit(f"{d}/bugs.md", "| code | book is right", "| todo | book is right")),
    ("S2 starts on a slice that does not say bug or feature", "C13",
     lambda d: edit(f"{d}/today.md", "slice_kind: bug\n", "")),
    ("a required ripple row is missing", "C03",
     lambda d: edit(f"{d}/cases.md", "| label.delete~task.l.labels | ripple | task.l.labels | clear | clear | every task loses the label, with paging past 500 | none | two-way | app:server.py \"limit=500\" |\n", "")),
    ("an answer is still todo", "C05",
     lambda d: edit(f"{d}/cases.md", "| keep | completing a task", "| todo | completing a task")),
    ("a row has no reason and no question", "C06",
     lambda d: edit(f"{d}/cases.md", "| keep | completing a task does not change its project |", "| keep | todo |")),
    ("an unknown row names no question", "C06",
     lambda d: edit(f"{d}/cases.md", "| unknown | an added email step may email people who already passed its place | q.project-steps-for-started | one-way |",
                    "| unknown | an added email step may email people who already passed its place | none | two-way |")),
    ("'book says' does not match the book", "C08",
     lambda d: edit(f"{d}/cases.md", "| task.l.project | keep | keep |", "| task.l.project | cascade | keep |")),
    ("a change for people part way through is called two-way", "C09",
     lambda d: edit(f"{d}/cases.md", "| q.project-steps-for-started | one-way | see project.edit-steps.r.live |\n\n## 5",
                    "| none | two-way | see project.edit-steps.r.live |\n\n## 5")),
    ("a touched action is missing from the table", "C02",
     lambda d: edit(f"{d}/cases.md", "| label.update | label | update | writes label.f.kind | yes |\n", "")),
    ("a row source is neither a quote nor a known id", "C10",
     lambda d: edit(f"{d}/cases.md", "| two-way | see task.complete~task.l.project |", "| two-way | trust me |")),
    ("a finder row is in no hard part", "H02",
     lambda d: (edit(f"{d}/finders/scale.md", "| scale.2 |",
                     "| scale.3 | the task list reads 1000 rows | a list read in the same file | app:server.py \"limit=500\" |\n| scale.2 |"),
                edit(f"{d}/hard-parts.md", "| finders/scale.md | 2 |", "| finders/scale.md | 3 |"))),
    ("a finder file's row count is wrong", "H01",
     lambda d: edit(f"{d}/hard-parts.md", "| finders/code.md | 1 |", "| finders/code.md | 4 |")),
    ("a findings quote is not in the findings file", "H03",
     lambda d: edit(f"{d}/finders/findings.md", "\"Done history rows copy the assignee email\"", "\"Done rows copy every phone number\"")),
    ("a kept hard part is only a prompt word", "H04",
     lambda d: edit(f"{d}/hard-parts.md", "| hp.kind-change-filters | a label kind change changes what task filters find |",
                    "| hp.kind-change-filters | Links to other things |")),
    ("a kept hard part becomes nothing", "H05",
     lambda d: edit(f"{d}/hard-parts.md", "| label.update~task.l.labels | kept |", "| we will see | kept |")),
    # e2e2.34: a cell may hold more than one target; each one must stand
    ("a kept hard part's second target is not a row, a question or a proof", "H05",
     lambda d: edit(f"{d}/hard-parts.md", "| label.delete~task.l.labels | kept |",
                    "| label.delete~task.l.labels; we will see | kept |")),
    ("a row names two questions and the second is not a question", "C07",
     lambda d: edit(f"{d}/cases.md", "| an added email step may email people who already passed its place | q.project-steps-for-started |",
                    "| an added email step may email people who already passed its place | q.project-steps-for-started; q.made-up |")),
    ("an out-of-slice hard part names no slice id", "H05",
     lambda d: edit(f"{d}/hard-parts.md", "| label.update~task.l.labels | kept |", "| out of slice: a later ticket | kept |")),
    ("a finder file names another slice", "H01",
     lambda d: edit(f"{d}/finders/book.md", "slice: slice.label-untag-all", "slice: slice.other")),
    ("a one-way open point of today.md is not a one-way row", "C12",
     lambda d: edit(f"{d}/today.md", "| o.02 | Should a label delete untag more than 500 tasks? | no |",
                    "| o.02 | Should a label delete untag more than 500 tasks? | yes |")),
    ("a one-way open point is called two-way with no reason", "C12",
     lambda d: (edit(f"{d}/today.md", "| o.02 | Should a label delete untag more than 500 tasks? | no |",
                     "| o.02 | Should a label delete untag more than 500 tasks? | yes |"),
                edit(f"{d}/cases.md", "## 2. Actions", "o.02 is two-way: yes\n\n## 2. Actions"))),
    ("a finder quotes the reference docs with alias ref, not docs", "H03",
     lambda d: edit(f"{d}/finders/reference.md", "docs:delete-a-label.md", "ref:delete-a-label.md")),
    # todo.737261: one finder row in two different faults is still a double count
    ("a finder row is in two kept hard parts", "H02",
     lambda d: edit(f"{d}/hard-parts.md", "| hp.tag-during-untag | a task tagged during the untag pass keeps the dead label "
                    "| read and delete are not held together | code.1 |",
                    "| hp.tag-during-untag | a task tagged during the untag pass keeps the dead label "
                    "| read and delete are not held together | code.1, scale.2 |")),
    # todo.891355: no script read review-cases.md, so the Done rows on the review rested on an agent's word
    ("the fresh case review never ran", "C14", lambda d: os.remove(f"{d}/review-cases.md")),
    ("the case review is still started", "C14",
     lambda d: edit(f"{d}/review-cases.md", "status: done", "status: started")),
    ("the case review skipped a one-way row", "C14",
     lambda d: edit(f"{d}/review-cases.md", "project.edit-steps~kind.reminder-step.email, ", "")),
    ("the case review's every-5th sample is empty", "C14",
     lambda d: edit(f"{d}/review-cases.md", ", task.complete~task.history.events]", "]")),
    ("the case review leaves a blocking finding open", "C14",
     lambda d: edit(f"{d}/review-cases.md", "| unclear | app:server.py \"history.write\" | no | open |",
                    "| wrong-answer | app:server.py \"history.write\" | yes | open |")),
    ("a round 2 case review lost round 1's file", "C14",
     lambda d: edit(f"{d}/review-cases.md", "round: 1", "round: 2")),
    ("a blocking finding is sent to a question before the last round", "C14",
     lambda d: edit(f"{d}/review-cases.md", "| unclear | app:server.py \"history.write\" | no | open |",
                    "| wrong-answer | app:server.py \"history.write\" | yes | question: q.project-steps-for-started |")),
    ("a prompt is left unanswered", "H06",
     lambda d: edit(f"{d}/hard-parts.md", "| Abuse | does not apply: no outside caller can reach label delete in this app |", "| Abuse | todo |")),
]


def main():
    fails = []
    good = run_check(os.path.join(FX, SLICE))
    if failing(good):
        fails.append(f"good fixture fails: {sorted(failing(good))}")
        check.show(good)
    with tempfile.TemporaryDirectory() as tmp:
        # list_rows keeps answers
        d = copy_slice(tmp, "rerun")
        with redirect_stdout(io.StringIO()):
            list_rows.main([BOOK, d])
        if failing(run_check(d)):
            fails.append(f"list_rows lost answers: {sorted(failing(run_check(d)))}")
        # list_rows on a fresh slice lists every required row
        d = os.path.join(tmp, "fresh", SLICE)
        os.makedirs(d)
        shutil.copy(os.path.join(FX, SLICE, "chg.md"), d)
        buf = io.StringIO()
        with redirect_stdout(buf):
            list_rows.main([BOOK, d])
        want = "required rows: 7"
        if want not in buf.getvalue():
            fails.append(f"fresh list_rows: wanted '{want}', got: {buf.getvalue()}")
        res = run_check(d)
        if not {"C05", "H01", "H06"} <= failing(res):
            fails.append(f"a fresh, unfilled slice should fail C05, H01, H06; failed {sorted(failing(res))}")
        # a one-way open point with a written reason passes C12
        d = copy_slice(tmp, "twoway")
        edit(f"{d}/today.md", "| o.02 | Should a label delete untag more than 500 tasks? | no |",
             "| o.02 | Should a label delete untag more than 500 tasks? | yes |")
        edit(f"{d}/cases.md", "## 2. Actions", "o.02 is two-way: the count is a read limit, no data or person changes\n\n## 2. Actions")
        if "C12" in failing(run_check(d)):
            fails.append("C12 fires although cases.md says why o.02 is two-way")
        # e2e2.34: a row may wait on two questions, and a hard part may become a row and a proof
        d = copy_slice(tmp, "two-targets")
        edit(f"{d}/cases.md", "| an added email step may email people who already passed its place | q.project-steps-for-started |",
             "| an added email step may email people who already passed its place | q.project-steps-for-started; q.email-step-for-passed |")
        edit(f"{d}/cases.md", "answer: none\n```", "answer: none\n```\n\n```question\nid: q.email-step-for-passed\n"
             "blocks: [project.edit-steps~kind.reminder-step.email]\nask: Does a person past the new email step get it?\n"
             "options: [skip it for people past its place; send it to everyone]\nrecommended: skip it for people past its place\n"
             "default_if_no_answer: skip it for people past its place\ndoor: one-way\nwho: product owner\nstatus: open\n"
             "answer: none\n```")
        edit(f"{d}/hard-parts.md", "| label.delete~task.l.labels | kept |",
             "| label.delete~task.l.labels; proof: a label on task 501 is gone after the delete | kept |")
        got = failing(run_check(d)) & {"C06", "C07", "C09", "H05"}
        if got:
            fails.append(f"a row with two questions, or a hard part with a row and a proof, fails {sorted(got)}")
        else:
            print("ok      a row may name two questions; a hard part may become a row and a proof")
        # #218: a step kind nobody can be part way through (no run has reached one) is two-way, when cases.md
        # says so in the C12 line shape; without that line the same row must still be one-way
        for name, line, want_fire in (
                ("a step-kind row nobody can be part way through, with its two-way line", True, False),
                ("the same step-kind row with no two-way line", False, True)):
            d = copy_slice(tmp, "nobody-partway-" + str(want_fire))
            edit(f"{d}/cases.md", "| none | unknown | an added email step may email people who already passed its place | "
                 "q.project-steps-for-started | one-way |",
                 "| none | new-for-all | the new email step kind starts only in runs made after the change | none | two-way |")
            edit(f"{d}/cases.md", "blocks: [project.edit-steps~task.s.reminder-due, project.edit-steps~kind.reminder-step.email]",
                 "blocks: [project.edit-steps~task.s.reminder-due]")
            if line:
                edit(f"{d}/cases.md", "## 2. Actions", "project.edit-steps~kind.reminder-step.email is two-way: no one is "
                     "part way through, the email step kind is new and no run holds one yet\n\n## 2. Actions")
            fired = "C09" in failing(run_check(d))
            if fired != want_fire:
                fails.append(f"C09 {'did not fire' if want_fire else 'fires'}: {name}")
            else:
                print(f"ok      C09 {'fires on' if want_fire else 'passes'} {name}")
        # The line must sit in section 1, and its why must not fight the row: a reason that says runs are already
        # waiting at the step means someone is part way through. And the reviewer must read every row it names
        for name, reason, where, check_id in (
                ("the line, but the row's reason says runs already wait at the step",
                 "runs already waiting at this step now skip it and go on", "## 2. Actions", "C09"),
                ("the line, but not in section 1", "the new email step kind starts only in runs made after the change",
                 "## 6. History rows", "C09"),
                ("the line, and the review did not check its row",
                 "the new email step kind starts only in runs made after the change", "## 2. Actions", "C14")):
            d = copy_slice(tmp, "nobody-partway-" + check_id + str(len(where)) + str(len(reason)))
            edit(f"{d}/cases.md", "| none | unknown | an added email step may email people who already passed its place | "
                 "q.project-steps-for-started | one-way |", f"| none | new-for-all | {reason} | none | two-way |")
            edit(f"{d}/cases.md", "blocks: [project.edit-steps~task.s.reminder-due, project.edit-steps~kind.reminder-step.email]",
                 "blocks: [project.edit-steps~task.s.reminder-due]")
            edit(f"{d}/cases.md", where, "project.edit-steps~kind.reminder-step.email is two-way: no one is part way "
                 "through, the email step kind is new and no run holds one yet\n\n" + where)
            if check_id == "C14":
                edit(f"{d}/review-cases.md", "project.edit-steps~kind.reminder-step.email, ", "")
            res = run_check(d)
            hit = [i for i in res[check_id]["items"] if "project.edit-steps~kind.reminder-step.email" in i]
            if not hit:
                fails.append(f"{check_id} did not fire: {name}: {res[check_id]['items']}")
            else:
                print(f"ok      {check_id} fires on {name}")
        # #213: the options cell has one reader, write-prd's md.split_options. A list split with ' | ', whose
        # recommended option holds a ';', has 2 options and a recommended one in C07, as it has in make-decisions D9
        d = copy_slice(tmp, "options-bar")
        edit(f"{d}/cases.md", "options: [keep the old steps for people who started; give everyone the new steps]\n"
             "recommended: keep the old steps for people who started\n",
             "options: [keep the old steps for people who started; no new email (recommended) | give everyone the new "
             "steps]\n")
        if "C07" in failing(run_check(d)):
            fails.append("C07 must read an options cell split with ' | ' the way md.split_options does")
        else:
            print("ok      C07 reads an options cell split with ' | ', with a ';' inside one option")
        # A ';' list whose second option holds ' | ': the recommended mark on the first option still counts (C07)
        d = copy_slice(tmp, "options-bar-inside")
        edit(f"{d}/cases.md", "options: [keep the old steps for people who started; give everyone the new steps]\n"
             "recommended: keep the old steps for people who started\n",
             "options: [keep the old steps for people who started (recommended); give everyone the a | b steps]\n")
        if "C07" in failing(run_check(d)):
            fails.append(f"C07 must find the recommended option of a ';' list whose option holds ' | ': "
                         f"{run_check(d)['C07']['items']}")
        else:
            print("ok      C07 finds the recommended option of a ';' list whose option holds ' | '")
        # #279: with no --findings, the alias findings is the findings folder, the way the finder card quotes it
        root = os.path.join(tmp, "no-findings-flag")
        shutil.copytree(FX, root)
        shutil.copytree(FINDINGS, os.path.join(root, "book-work", "findings"))
        d = os.path.join(root, SLICE)
        if "H03" in failing(check.run(os.path.join(root, "book"), d, None, [f"docs={os.path.join(root, 'ref')}"])):
            fails.append("with no --findings, 'findings:for-the-owner.md' must be found in <work>/findings (H03)")
        else:
            print("ok      with no --findings, a findings quote is read from <work>/findings")
        # #279: a slice with fewer required rows than sources starts one finder, which writes all five files
        from common import finder_agents
        if [finder_agents(n) for n in (1, 4, 5, 7)] != [1, 1, 5, 5] or "finder agents to start: 5" not in buf.getvalue():
            fails.append(f"finder agents for 1, 4, 5, 7 rows: {[finder_agents(n) for n in (1, 4, 5, 7)]}, want "
                         f"[1, 1, 5, 5]; list_rows printed: {buf.getvalue()}")
        else:
            print("ok      a slice with fewer than 5 required rows starts 1 finder; 7 rows start 5")
        # a changed link row touches only the actions of the columns that change
        B = check.parse(BOOK)
        from common import touched_from_change
        row = "| task.l.project | project | `project_id` | one | foreign key | id only | {} | n/a: no archive | n/a: no merge | n/a: no copy | app:server.py \"project.steps = steps\" |"
        head = "| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |\n|---|---|---|---|---|---|---|---|---|---|---|\n"
        for name, cells, want in (("end-of-life column", ("block project.delete.r.x", "one"), False),
                                  ("how many column", ("n/a: projects are never deleted", "many"), True)):
            d = os.path.join(tmp, "link-" + name.replace(" ", "-"), SLICE)
            os.makedirs(d)
            text = open(os.path.join(FX, SLICE, "chg.md")).read()
            text = text.replace("changed: [label.delete.r.untag, task.complete.r.notify, project.edit-steps.r.live, label.f.kind]",
                                "changed: [task.l.project]")
            text += "\n" + head + row.format(cells[0]).replace("| one |", f"| {cells[1]} |") + "\n"
            open(os.path.join(d, "chg.md"), "w").write(text)
            got = "task.complete" in touched_from_change(B, list_rows_read(d))
            if got != want:
                fails.append(f"changed link row, {name}: task.complete (it saves the link) touched={got}, want {want}")
        # find_limits reads the files of today.md section 3 too
        import find_limits
        d = copy_slice(tmp, "limits")
        with redirect_stdout(io.StringIO()):
            find_limits.main([BOOK, d])
        if "app:server.py" not in open(os.path.join(d, "limits.md")).read() or \
                not find_limits.today_files(d, dict(check.parse(BOOK)["aliases"])):
            fails.append("find_limits.py did not read the files in today.md section 3")
        # e2e2.34: each limit row says which touched action runs it (label.delete's page cites server.py:3)
        lim = open(os.path.join(d, "limits.md")).read()
        if "| touched action runs it |" not in lim or "| yes: label.delete" not in lim:
            fails.append("find_limits.py did not say that label.delete runs the limit at server.py:3")
        elif find_limits.runs_for("x.py", 3, {}) != "not shown" or \
                find_limits.runs_for("/a.py", 300, {"/a.py": {"a.b": [3]}}) != "same file: a.b":
            fails.append("find_limits.runs_for: a far or uncited line must not say yes")
        else:
            print("ok      limits.md says which touched action runs each limit")
        # e2e2.27: an id kept inside JSON (a saved view's filter) points at the touched thing: a row is required
        import json
        inv = os.path.join(tmp, "inventory.json")
        json.dump({"json_id_paths": [{"holder": "saved-view", "field": "filter", "path": "filter.label_ids[]",
                                      "points_to": "label"}]}, open(inv, "w"))
        d = copy_slice(tmp, "json")
        res = check.run(BOOK, d, FINDINGS, ALIAS, inv)
        if not any("json-saved-view-filter" in x for x in res["C03"]["items"]):
            fails.append(f"C03 missed the JSON id row: {res['C03']['items'][:3]}")
        else:
            print("caught  C03  an id kept inside JSON has no row (the grid missed filters' rule trees)")
        with redirect_stdout(io.StringIO()):
            list_rows.main([BOOK, d, "--inventory", inv])
        if "| label.delete.k.json-saved-view-filter | json-id |" not in open(os.path.join(d, "cases.md")).read():
            fails.append("list_rows.py did not list the JSON id row")
        # e2e2.30: the judge's new rows may wait in --judge, and block without it
        d = copy_slice(tmp, "judge")
        edit(f"{d}/cases.md", "| label.delete.k.same-time | other | label.delete | none | block | a task tagged during",
             "| label.delete.k.same-time | other | label.delete | none | todo | a task tagged during")
        if "C05" in failing(check.run(BOOK, d, FINDINGS, ALIAS, None, True)):
            fails.append("--judge: a judge-added row with todo still blocks C05")
        elif "C05" not in failing(run_check(d)):
            fails.append("without --judge, a todo row must block C05")
        else:
            print("ok      --judge lets the judge's new rows wait; without it they block")
        # todo.204509: the judge's new row may leave its door todo too; the decider's second pass sets it
        d = copy_slice(tmp, "judge-door")
        edit(f"{d}/cases.md", "| label.delete.k.same-time | other | label.delete | none | block | a task tagged during "
             "the untag pass must not keep a dead label | none | two-way |",
             "| label.delete.k.same-time | other | label.delete | none | todo | a task tagged during "
             "the untag pass must not keep a dead label | none | todo |")
        got = failing(check.run(BOOK, d, FINDINGS, ALIAS, None, True)) & {"C05", "C06", "C09"}
        if got:
            fails.append(f"--judge: a judge-added row with answer and door todo blocks {sorted(got)}")
        elif not {"C05", "C09"} <= failing(run_check(d)):
            fails.append("without --judge, a row with door todo must block C09")
        else:
            print("ok      --judge lets the judge's new row leave its door todo; without it C09 blocks")
        # todo.737261: an older file wrote the merge both ways (kept found by lists scale.2, and a merged row
        # names it too); that is one fault, so H02 must not count it twice
        d = copy_slice(tmp, "merged-both-ways")
        edit(f"{d}/hard-parts.md", "| hp.tag-during-untag |",
             "| hp.untag-reads-500 | label delete reads only 500 tasks | same bug seen twice | scale.2 | "
             "app:server.py \"limit=500\" | same as hp.untag-past-500 | merged |\n| hp.tag-during-untag |")
        if "H02" in failing(run_check(d)):
            fails.append("H02 counts a finder row twice when its merged row names the same kept part")
        else:
            print("ok      a merge written in the kept row and in a merged row is one hard part (H02)")
        # todo.891355: after the last round, an open finding goes to make-decisions as a question
        d = copy_slice(tmp, "review-round-3")
        edit(f"{d}/review-cases.md", "round: 1", "round: 3")
        edit(f"{d}/review-cases.md", "| unclear | app:server.py \"history.write\" | no | open |",
             "| wrong-answer | app:server.py \"history.write\" | yes | question: q.project-steps-for-started |")
        for n in (1, 2):
            shutil.copy(f"{d}/review-cases.md", f"{d}/review-cases-round-{n}.md")
        if "C14" in failing(run_check(d)):
            fails.append(f"C14: a round 3 finding sent to a question still blocks: {run_check(d)['C14']['items']}")
        elif os.remove(f"{d}/review-cases.md") or "C14" in failing(check.run(BOOK, d, FINDINGS, ALIAS, None, True)):
            fails.append("--judge: a missing review-cases.md must wait, the review runs after the judge")
        elif check.review_sample({f"r{i}": {"door": "two-way"} for i in range(3)})[1] != ["r0"]:
            fails.append("with fewer than 5 other rows, the sample must still hold one row")
        else:
            print("ok      C14: a round 3 finding may go to a question; --judge waits; a short sample keeps one row")
        # The case-reviewer card: round 2 checks round 1's rows again, plus every row the decider changed. When the
        # decider makes a row one-way, a sample worked out from today's cases.md moves, so round 2 could never pass.
        d = copy_slice(tmp, "review-round-2-door-changed")
        edit(f"{d}/cases.md", "| every task loses the label, with paging past 500 | none | two-way |",
             "| every task loses the label, with paging past 500 | q.project-steps-for-started | one-way |")
        shutil.copy(f"{d}/review-cases.md", f"{d}/review-cases-round-1.md")
        edit(f"{d}/review-cases.md", "round: 1", "round: 2")
        edit(f"{d}/review-cases.md", "task.complete~task.history.events]",
             "task.complete~task.history.events, label.delete~task.l.labels]")
        if "C14" in failing(run_check(d)):
            fails.append(f"C14: round 2 written as the card says still blocks: {run_check(d)['C14']['items']}")
        else:
            edit(f"{d}/review-cases.md", "task.complete~task.history.events, ", "")
            items = run_check(d)["C14"]["items"]
            if not any(i.startswith("task.complete~task.history.events: in the sample round 1 fixed") for i in items):
                fails.append(f"C14: round 2 dropped a row round 1 sampled, and C14 did not name it: {items}")
            else:
                print("ok      C14: round 2 checks round 1's sample, so a door the decider changes never moves it")
        # planted faults
        for i, (name, cid, plant) in enumerate(FAULTS):
            d = copy_slice(tmp, f"fault{i}")
            plant(d)
            got = failing(run_check(d))
            mark = "caught" if cid in got else "MISSED"
            print(f"{mark:7} {cid}  {name}")
            if cid not in got:
                fails.append(f"missed: {name} ({cid}); failing: {sorted(got)}")
    if fails:
        print("\nFAIL")
        for f in fails:
            print(" -", f)
        sys.exit(1)
    print(f"\nok: good fixture passes, list_rows keeps answers, {len(FAULTS)} of {len(FAULTS)} planted faults caught")


if __name__ == "__main__":
    main()
