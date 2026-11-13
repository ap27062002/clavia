#!/usr/bin/env python3
"""Tests check.py on a small fixture.

    python3 scripts/test_check.py

1. The clean fixture (fixtures/slice.project-archive-reminders) must pass every blocking check, with --final.
2. Each planted fault is put into a fresh copy of the fixture. check.py must fail on the check named for it.
Exit code 1 when any test fails.
"""
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.realpath(__file__))
# the tests use their own Taskboard settings, never a real product-book.json
os.environ["PRODUCT_BOOK_SETTINGS"] = os.path.join(HERE, "fixtures", "product-book.json")
sys.path.insert(0, HERE)
import check  # noqa: E402

FIX = os.path.join(HERE, "fixtures")
SLICE = "slice.project-archive-reminders"
DIALOG = f"{SLICE}/decisions/dec.2026-10-18.archive-dialog-count.md"
RACE = f"{SLICE}/decisions/dec.2026-10-18.archive-send-race.md"
QUESTIONS = f"{SLICE}/questions.md"


def edit(root, rel, old, new):
    p = os.path.join(root, rel)
    with open(p) as fh:
        t = fh.read()
    if old not in t:
        raise AssertionError(f"plant failed: '{old[:60]}' not in {rel}")
    with open(p, "w") as fh:
        fh.write(t.replace(old, new, 1))


def remove(root, rel, *_):
    os.remove(os.path.join(root, rel))


def one_way_as_decision(root, *_):
    """An agent writes the one-way question as its own decision page."""
    t = open(os.path.join(root, DIALOG)).read()
    t = t.replace("archive-dialog-count", "reminder-after-archive")
    t = t.replace("answers: [q.project-archive-dialog]", "answers: [q.task-reminder-after-archive]")
    t = t.replace("cases: [project.archive.t.confirm]", "cases: [project.archive~task.s.reminder-due]")
    t = t.replace("door: two-way", "door: one-way")
    t = t.replace("- people part way: no, reminders are cancelled exactly as the rule says today",
                  "- people part way: yes, people with a reminder due get it after all")
    with open(os.path.join(root, f"{SLICE}/decisions/dec.2026-10-18.reminder-after-archive.md"), "w") as fh:
        fh.write(t)


def stored_field(root, line):
    """The dialog pick also changes a stored field, with the given permanence line."""
    edit(root, DIALOG, "changes: [project.archive.t.confirm]", "changes: [project.archive.t.confirm, project.f.status]")
    edit(root, DIALOG, "- permissions: no, the same people may archive", f"- permissions: no, the same people may archive\n{line}")


def rename(root, old, new):
    os.rename(os.path.join(root, old), os.path.join(root, new))


def no_questions(root, tail):
    """questions.md with front matter only, plus tail. The one-way question and its rows go too."""
    with open(os.path.join(root, QUESTIONS), "w") as fh:
        fh.write(f"---\nslice: {SLICE}\nkind: questions\nmade_by: make-decisions\ndate: 2026-10-18\n---\n\n"
                 f"# Questions for the person: {SLICE}\n\n{tail}")
    p = os.path.join(root, f"{SLICE}/cases.md")
    t = open(p).read()
    t = re.sub(r"^\| project\.archive~task\.s\.reminder-due .*\n", "", t, flags=re.M)
    t = re.sub(r"```question\nid: q\.task-reminder-after-archive[\s\S]*?```\n", "", t)
    with open(p, "w") as fh:
        fh.write(t)


def undo_then_write_back(root, old_answer="unknown", old_what="the old text"):
    """Undo the write-back (or leave an old answer and an old chosen text), then write it back again."""
    edit(root, f"{SLICE}/cases.md", "| no | keep | the dialog", f"| no | {old_answer} | the dialog")
    edit(root, f"{SLICE}/cases.md", "status: answered\nanswer: say the number", "status: open\nanswer: say the number")
    edit(root, f"{SLICE}/chg.md", "| decided: dec.2026-10-18.archive-dialog-count: say the number of reminders it cancels |",
         f"| {old_what} |")
    import common
    s = os.path.join(root, SLICE)
    decs = common.read_decisions(os.path.join(s, "decisions"), SLICE)
    defs = common.parse(os.path.join(root, "book"))["defs"]
    common.write_answers(s, decs, defs)
    once = open(os.path.join(s, "chg.md")).read() + open(os.path.join(s, "cases.md")).read()
    if common.write_answers(s, decs, defs):
        raise AssertionError("a second write-back changed something")
    if open(os.path.join(s, "chg.md")).read() + open(os.path.join(s, "cases.md")).read() != once:
        raise AssertionError("a second write-back changed the files")


REVIEW = f"{SLICE}/decisions-review.md"
OPEN_ROW = ("\n## Open findings\n| finding | what | why left open |\n|---|---|---|\n"
            "| rv1.01 | step 10 first had no Given line | {why} |\n")


def last_round(root, open_status="open", keep_round_1=True):
    """decisions-review.md becomes round 2 (the last), round 1 kept as decisions-review-round-1.md,
    and finding rv1.01 is blocking with the status given."""
    if keep_round_1:
        shutil.copy(os.path.join(root, REVIEW), os.path.join(root, SLICE, "decisions-review-round-1.md"))
    edit(root, REVIEW, "round: 1", "round: 2")
    edit(root, REVIEW, "| yes | fixed |", f"| yes | {open_status} |")


def handed_by_hand(root, rnd, why):
    """Finding rv1.01 is open and written under Open findings by hand, in round rnd."""
    if rnd == 2:
        last_round(root)
    else:
        edit(root, REVIEW, "| yes | fixed |", "| yes | open |")
    with open(os.path.join(root, REVIEW), "a") as fh:
        fh.write(OPEN_ROW.format(why=why))


def handed_by_script(root, *_):
    """After round 2, open_finding.py hands rv1.01 to the person. It refuses in round 1. Twice changes nothing."""
    script = os.path.join(HERE, "open_finding.py")
    s = os.path.join(root, SLICE)
    edit(root, REVIEW, "| yes | fixed |", "| yes | open |")
    cmd = [sys.executable, script, s, "--finding", "rv1.01", "--why", "the person must pick; 2 rounds used"]
    if subprocess.run(cmd, capture_output=True).returncode == 0:
        raise AssertionError("open_finding.py handed a finding to the person in round 1")
    edit(root, REVIEW, "| yes | open |", "| yes | fixed |")
    last_round(root)
    for _ in range(2):
        r = subprocess.run(cmd, capture_output=True, text=True)
        if r.returncode:
            raise AssertionError(f"open_finding.py failed: {r.stderr}")
    t = open(os.path.join(root, REVIEW)).read()
    if t.count("| rv1.01 |") != 2 or t.count("## Open findings") != 1:
        raise AssertionError("open_finding.py did not write one row, once")
    res = check.run(s, os.path.join(root, "book"), os.path.join(s, "decisions"), final=True)
    r8 = [items for cid, _, _, items in res if cid == "R8"][0]
    if not r8 or not r8[0].startswith("rv1.01"):
        raise AssertionError(f"R8 does not list the finding handed to the person: {r8}")


NEW_RULE = ("**When** a project is archived, **the system shall** cancel the reminder of every task in it that still "
            "waits for one, and the reminder job shall read the archive state just before each send, so no reminder "
            "email goes out after the archive.")
OLD_RULE = ("**When** a project is archived, **the system shall** cancel the reminder of every task in it that still "
            "waits for one, so no reminder email goes out.")
RULE_BLOCK = "\n### part-1-work/project/archive.md, 2. Rules\n\n#### project.archive.r.stop-reminders · Archiving cancels waiting reminders\n" + NEW_RULE + "\n"


def write_rules_twice(root, undo):
    """Undo the section-3 rule text (old sentence, or no block at all), let name_decisions.py write it,
    then run it again: the second run must change nothing."""
    chg = os.path.join(root, SLICE, "chg.md")
    if undo == "old sentence":
        edit(root, f"{SLICE}/chg.md", NEW_RULE, OLD_RULE)
    else:
        edit(root, f"{SLICE}/chg.md", RULE_BLOCK, "")
    import common
    s = os.path.join(root, SLICE)
    book = os.path.join(root, "book")
    defs = common.parse(book)["defs"]
    decs = common.read_decisions(os.path.join(s, "decisions"), SLICE)
    first = common.write_rule_texts(s, decs, book, defs)
    if not first:
        raise AssertionError("name_decisions wrote no rule text")
    once = open(chg).read()
    if NEW_RULE not in once:
        raise AssertionError("the new rule sentence is not in chg.md section 3")
    again = common.write_rule_texts(s, decs, book, defs)
    if again or open(chg).read() != once:
        raise AssertionError(f"second run changed chg.md: {again}")


def add_release_question(root, *_):
    with open(os.path.join(root, QUESTIONS), "a") as fh:
        fh.write("\n## q.task-move-old-rows\n\n```question\nid: q.task-move-old-rows\nasked_by: release-to-test\n"
                 "ask: Move 12 old rows?\noptions: [move; leave]\nstatus: open\n```\n")


# (name, check id that must fire, action, args)
def answered_but_unknown(root, *_):
    """The person answered the one-way question, but its row still says unknown (write-prd K50)."""
    edit(root, f"{SLICE}/cases.md", "| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | clear | clear |",
         "| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | clear | unknown |")
    edit(root, QUESTIONS, "status: open\nanswer: none", "status: answered\nanswer: cancel waiting reminders")


STEP7 = "Nothing stored changes. We can change the words back at any time. Two-way door."


def privacy_call(root, *_):
    """The reason makes a privacy call; the privacy door test does not name it."""
    edit(root, DIALOG, "- law or privacy: no, the dialog shows a count, no personal data",
         "- law or privacy: no, the dialog shows a count")
    edit(root, DIALOG, "the user cannot undo\n", "the user cannot undo; the sender name is not personal\n")


def send_named(root, *_):
    """The text names a send; the sends door test names the same words and says why nothing new goes out."""
    edit(root, DIALOG, STEP7, "Archive calls the project webhook, as it does today. Two-way door.")
    edit(root, DIALOG, "- sends to real people: no, the same reminders go and stop as today",
         "- sends to real people: no, the same reminders go and stop as today; archive calls the project webhook "
         "today too, and this choice changes only the dialog words")


def k03_on_decision(root, *_):
    """A decision page in the book names an id the book does not have (write-prd K03 found it only later)."""
    os.makedirs(os.path.join(root, "book", "decisions"), exist_ok=True)
    text = open(os.path.join(root, DIALOG)).read().replace(
        "reason: the reference product shows the number", "reason: project.archive.r.made-up-rule says so; the reference product shows the number")
    open(os.path.join(root, "book", "decisions", "dec.2026-10-18.archive-dialog-count.md"), "w").write(text)


def older_decision(root, *_):
    """A decision made before D21 existed: no skill_version stamp and no rule_text (LINE.md lesson 8)."""
    edit(root, RACE, "skill_version: git:0000000 files:00000000\n", "")
    edit(root, RACE, "rule_text:\n- project.archive.r.stop-reminders: ", "rule_note:\n- project.archive.r.stop-reminders: ")


PERSON_PAGE = """---
id: dec.2026-10-12.archive-keeps-reminders-cancelled
kind: decision
title: Archive cancels the reminders of open tasks
status: agreed
---

# Archive cancels the reminders of open tasks

## 1. Question
When a project is archived, should the reminders of its open tasks still go out?

## 2. Choice

```decision
id: dec.2026-10-12.archive-keeps-reminders-cancelled
question: When a project is archived, should the reminders of its open tasks still go out?
options: [cancel waiting reminders; still send waiting reminders]
chosen: cancel waiting reminders
reason: pm:answers.md "cancel them, nobody wants mail about an archived project"
door: one-way
decided_by: {who}
date: 2026-10-12
answers: [q.task-reminder-after-archive]
changes: [project.archive.r.stop-reminders]
may_change_if: people ask for mail about archived projects
```

## 3. Why
The product owner answered it in the PM answers.
"""


PM_ROW = ("| q.task-reminder-after-archive | product owner | 2026-10-12 | "
          "cancel them, nobody wants mail about an archived project |")


def no_question_left(root):
    """questions.md no longer asks the one-way question. Then name_decisions.py writes the decisions back."""
    with open(os.path.join(root, QUESTIONS), "w") as fh:
        fh.write(f"---\nslice: {SLICE}\nkind: questions\nmade_by: make-decisions\ndate: 2026-10-18\n---\n\n"
                 f"# Questions for the person: {SLICE}\n\nNone: no one-way doors\n")
    s = os.path.join(root, SLICE)
    r = subprocess.run([sys.executable, os.path.join(HERE, "name_decisions.py"), s, "--book", os.path.join(root, "book"),
                        "--decisions", os.path.join(s, "decisions")], capture_output=True, text=True)
    if r.returncode:
        raise AssertionError(f"name_decisions.py failed: {r.stderr}")
    return s


def person_page_answers(root, who, row=PM_ROW, reused=False):
    """#235: the one-way question was settled in a plain book decision with no slice key, no ten steps and no
    door tests. It quotes the PM's answer row, which save_answer.py wrote from the person's card. The book's
    alias table has the pm folder. With reused=True, list_open.py and name_decisions.py must treat it as the
    outcome."""
    with open(os.path.join(root, SLICE, "decisions", "dec.2026-10-12.archive-keeps-reminders-cancelled.md"), "w") as fh:
        fh.write(PERSON_PAGE.format(who=who))
    edit(root, "book/README.md", "| mk | ../reference |", "| mk | ../reference |\n| pm | ../pm |")
    os.makedirs(os.path.join(root, "pm"))
    with open(os.path.join(root, "pm", "answers.md"), "w") as fh:
        fh.write(f"# Answers from the product team\n\n| question | who | date | answer |\n|---|---|---|---|\n{row}\n")
    s = no_question_left(root)
    if reused:
        r = subprocess.run([sys.executable, os.path.join(HERE, "list_open.py"), s, "--book", os.path.join(root, "book"),
                            "--reference", os.path.join(root, "reference"), "--decisions", os.path.join(s, "decisions")],
                           capture_output=True, text=True)
        if "already answered by dec.2026-10-12.archive-keeps-reminders-cancelled" not in r.stdout:
            raise AssertionError(f"list_open.py does not say the person's book decision answers it: {r.stdout}{r.stderr}")
        cases = open(os.path.join(s, "cases.md")).read()
        chg = open(os.path.join(s, "chg.md")).read()
        line = re.search(r"^decisions: .*$", chg, re.M).group(0)
        if "Decided: dec.2026-10-12.archive-keeps-reminders-cancelled" not in cases or \
                "dec.2026-10-12.archive-keeps-reminders-cancelled" not in line:
            raise AssertionError("name_decisions.py did not write the person's book decision back into cases.md and chg.md")


def agent_page_as_person(root, *_):
    """#235, the review of PR 256: the agent writes the one-way question as its own page this run, then drops the
    slice key and writes a person's name in decided_by. No PM answer row backs it, so it is the slice's page."""
    one_way_as_decision(root)
    edit(root, f"{SLICE}/decisions/dec.2026-10-18.reminder-after-archive.md", "slice: slice.project-archive-reminders\n", "")
    edit(root, f"{SLICE}/decisions/dec.2026-10-18.reminder-after-archive.md",
         "decided_by: make-decisions agent", "decided_by: product owner")
    no_question_left(root)


def default_writes_data(root, *_):
    """#245: a one-way question's default is the option that writes a new stored list. The maker also wrote
    today_option for it, so a check that compares two fields the maker wrote finds nothing."""
    edit(root, QUESTIONS, "options: [cancel waiting reminders; still send waiting reminders]",
         "options: [cancel waiting reminders; still send waiting reminders; record the cancelled reminders on the task]")
    edit(root, QUESTIONS, "default_if_no_answer: wait",
         "default_if_no_answer: record the cancelled reminders on the task\n"
         "today_option: record the cancelled reminders on the task")


def person_keeps_open(root, asked_by="asked_by: person: product owner, 2026-10-18\n"):
    """#215: a person keeps a two-way question open for the PM. It is written as a one-way question that the
    person asked to decide: all 7 door tests say no, and asked_by names the person."""
    edit(root, QUESTIONS, "- people part way: yes, people with a reminder due would get a different result than the book says today",
         "- people part way: no, a reminder due goes or stops as the book says")
    edit(root, QUESTIONS, "- sends to real people: yes, the other option sends emails that today never go",
         "- sends to real people: no, the same emails go")
    edit(root, QUESTIONS, "door: one-way\n", "door: one-way\n" + asked_by)


FAULTS = [
    # #215: only a person's ask makes a one-way question whose 7 door tests all say no
    ("a one-way question whose door tests all say no, and no person asked to decide it", "D7", person_keeps_open, ("",)),
    ("the same, asked by an agent, not a person", "D7", person_keeps_open, ("asked_by: agent\n",)),
    # #245: a one-way door waits for the person and nothing runs on its default, so its default is wait
    ("a one-way question's default writes a new stored list, and today_option names it too", "D27",
     default_writes_data, ()),
    ("a one-way question's default is the option that keeps today, not wait", "D27", edit,
     (QUESTIONS, "default_if_no_answer: wait", "default_if_no_answer: cancel waiting reminders")),
    # #235: a page with no slice key is a person's book decision only when the person's PM answer row backs it
    ("the agent's own one-way page, with no slice key and a person's name in decided_by", "D8",
     agent_page_as_person, ()),
    ("a plain book page by the agent quotes the PM row of its question", "D8", person_page_answers,
     ("make-decisions agent",)),
    ("a person's plain book page quotes a PM row that answers another question", "D8", person_page_answers,
     ("product owner", PM_ROW.replace("q.task-reminder-after-archive", "q.project-archive-dialog"))),
    ("a person's plain book page whose quote is not in the PM row", "D8", person_page_answers,
     ("product owner", PM_ROW.replace("nobody wants mail", "people may want mail"))),
    ("open question with no outcome", "D2", remove, (RACE,)),
    ("reference quote that the doc does not say", "D6", edit,
     (DIALOG, '"The archive dialog lists how many reminders will be cancelled."',
      '"The archive dialog never mentions reminders."')),
    ("says the reference is silent, but did not read the page that covers it", "D6", edit,
     (RACE, "- mk:pages/taskboard/archive-a-project.md\n", "")),
    ("one-way door decided by the agent", "D8", one_way_as_decision, ()),
    ("says the reference is silent, but names no search terms", "D22", edit,
     (RACE, "searched: [archive while sending, reminder lock]\n", "")),
    ("a delegated decision names a step that does not exist", "D23", edit,
     (RACE, "decided_by: make-decisions agent", "decided_by: make-decisions agent; step: gut feeling")),
    ("a step pm answer with no pm: quote of the PM's answer", "D23", edit,
     (RACE, "decided_by: make-decisions agent", "decided_by: make-decisions agent; step: pm answer")),
    ("a row stays unknown after its question was answered", "D24", answered_but_unknown, ()),
    ("an open one-way question marks no recommended option", "D11", edit,
     (QUESTIONS, "recommended: cancel waiting reminders\n", "")),
    ("a door test says yes, but the door is two-way", "D7", edit,
     (DIALOG, "- sends to real people: no, the same reminders go and stop as today",
      "- sends to real people: yes, a new email tells the assignee")),
    # #901: a new stored field was chosen under the light gate; nobody asked if its type is for good
    ("a two-way pick changes a stored field and never answers permanence", "D7", edit,
     (DIALOG, "changes: [project.archive.t.confirm]", "changes: [project.archive.t.confirm, project.f.status]")),
    ("a two-way pick changes a stored field that is permanent", "D7", stored_field, ("- permanent: yes, its type is for good",)),
    ("a 'permanent: no' that cites no platform facts", "D7", stored_field, ("- permanent: no, we can change it later",)),
    ("a step is missing", "D5", edit, (RACE, "### 10. Proof that it works", "### Proof that it works")),
    ("recommended option is not one of the options", "D9", edit,
     (QUESTIONS, "recommended: cancel waiting reminders", "recommended: ask each assignee")),
    ("picks against the reference with no reason", "D10", edit,
     (DIALOG, "chosen: say the number of reminders it cancels", "chosen: keep the dialog as it is")),
    ("step 4 cites nothing", "D13", edit,
     (DIALOG, "project.archive.r.stop-reminders cancels the reminders. The dialog text row project.archive.t.confirm says match: no.",
      "The code cancels the reminders and the dialog is silent.")),
    ("a row S2 marked one-way is decided by the agent", "D8", edit,
     (f"{SLICE}/cases.md", "| q.project-archive-dialog | two-way |", "| q.project-archive-dialog | one-way |")),
    ("a decision with an empty answers list", "D4", edit,
     (DIALOG, "answers: [q.project-archive-dialog]", "answers: []")),
    ("a decision with no slice key", "D4", edit,
     (RACE, "slice: slice.project-archive-reminders\nquestion:", "question:")),
    ("a decision that does not say who decided it", "D4", edit,
     (DIALOG, "decided_by: make-decisions agent\n", "")),
    ("chg.md does not name a decision", "D17", edit,
     (f"{SLICE}/chg.md", "dec.2026-10-18.archive-dialog-count, ", "")),
    ("questions.md names another slice", "D18", edit,
     (QUESTIONS, "slice: slice.project-archive-reminders\nkind: questions", "slice: slice.other\nkind: questions")),
    ("a blocking review finding is still open", "D16", edit,
     (f"{SLICE}/decisions-review.md", "| yes | fixed |", "| yes | open |")),
    # e2e.4: the reviewer wrote review.md, the name review-pack (S10) owns
    ("the decision reviewer wrote review.md, not decisions-review.md", "D16", rename,
     (f"{SLICE}/decisions-review.md", f"{SLICE}/review.md")),
    # e2e.5: questions.md is always written
    ("no questions.md at all", "D19", remove, (QUESTIONS,)),
    ("questions.md with no question and no None line", "D19", no_questions, ("",)),
    # e2e.24: decisions are written back into cases.md and chg.md
    ("a decided row still says unknown", "D20", edit,
     (f"{SLICE}/cases.md", "| no | keep | the dialog", "| no | unknown | the dialog")),
    ("a decided question in cases.md still says open", "D20", edit,
     (f"{SLICE}/cases.md", "status: answered\nanswer: say the number", "status: open\nanswer: say the number")),
    # e2e2 S3: an answered row kept its old answer; a chg.md what cell kept an old chosen text
    ("a decided row has an answer other than the decision's row_answer", "D20", edit,
     (f"{SLICE}/cases.md", "| no | keep | the dialog", "| no | clear | the dialog")),
    ("a chg.md row names the decision with an old chosen text", "D20", edit,
     (f"{SLICE}/chg.md", "decided: dec.2026-10-18.archive-dialog-count: say the number of reminders it cancels",
      "decided: dec.2026-10-18.archive-dialog-count: keep the dialog as it is")),
    # e2e2 S3: after the last round an open finding goes to the person; D16 used to block for ever
    ("after the last round, an open blocking finding is not handed to the person", "D16", last_round, ()),
    ("a finding handed to the person before the last round", "D16", handed_by_hand,
     (1, "the person must pick")),
    ("a finding handed to the person with no why", "D16", handed_by_hand, (2, " ")),
    ("round 2, but round 1 was written over, not kept", "D16", last_round, ("fixed", False)),
    ("a chg.md row the decision changes does not name it", "D20", edit,
     (f"{SLICE}/chg.md", "| decided: dec.2026-10-18.archive-dialog-count: say the number of reminders it cancels |",
      "| the old text |")),
    # e2e.24 leftover: the full rule text in chg.md section 3 is written from the decision's rule_text
    ("a rule in chg.md section 3 still has its old sentence", "D21", edit,
     (f"{SLICE}/chg.md", NEW_RULE, OLD_RULE)),
    ("a rule the decision changes has no block in chg.md section 3", "D21", edit,
     (f"{SLICE}/chg.md", RULE_BLOCK, "")),
    ("a decision changes a rule but gives no rule_text", "D21", edit,
     (RACE, "rule_text:\n- project.archive.r.stop-reminders: ", "rule_note:\n- project.archive.r.stop-reminders: ")),
    ("a decision page names an id the book does not have (K03, run in make-decisions now)", "D25", k03_on_decision, ()),
    # e2e2.36: four doors judged too lightly; door words in the choice's own text make it one-way
    ("a two-way decision whose data move rewrites 371 stored report picks", "D8", edit,
     (DIALOG, STEP7, "A data move rewrites the 371 saved report picks. Two-way door.")),
    ("a two-way decision that rules sender data is not personal (a privacy call)", "D8", privacy_call, ()),
    ("a two-way decision that changes who may archive (a permission change)", "D8", edit,
     (DIALOG, STEP7, "Only people with the archive role may now archive. Two-way door.")),
    ("a two-way decision that loses the reminder history", "D8", edit,
     (DIALOG, STEP7, "Archive erases the reminder history of the project. Two-way door.")),
    # e2e2.28: a send that leaves the app cannot be taken back, so the agent may not decide it alone
    ("a two-way decision that makes the stream send the email again to people part way through", "D8", edit,
     (DIALOG, STEP7, "Unarchive puts people back in the stream, so it sends the email again. Two-way door.")),
    ("a two-way decision whose test run emails the real leads on the list", "D8", edit,
     (DIALOG, STEP7, "The proof runs the reminder flow and emails the leads on the list. Two-way door.")),
    ("a two-way decision that writes the archive to Salesforce", "D8", edit,
     (DIALOG, STEP7, "Archive writes the new status to Salesforce for each member. Two-way door.")),
    # e2e2.34: a pick that changes nothing the line will build (the second run picked bulk delete with changes: [])
    ("a decision's pick lands nowhere: changes names no id", "D26", edit,
     (DIALOG, "changes: [project.archive.t.confirm]", "changes: []")),
    # e2e2.34: the reviewer answers the door tests blind, on blind_doors.py's copy
    ("the reviewer's blind door tests leave out a two-way decision", "D16", edit,
     (REVIEW, "| dec.2026-10-18.archive-send-race | no | no, the job", "| dec.2026-10-18.other | no | no, the job")),
    ("a blind door test says yes, the maker said no, and there is no wrong-door finding", "D16", edit,
     (REVIEW, "| no, it stops only sends the book says must not go |", "| yes, a race can still send one more email |")),
    ("a two-way decision that calls the outside webhook on archive", "D8", edit,
     (DIALOG, STEP7, "Archive calls the project webhook once per reminder. Two-way door.")),
    # a new limit stops people doing what they could do before: a person decides it, never the agent alone
    ("a two-way decision that caps a project at 50 tasks", "D8", edit,
     (DIALOG, STEP7, "A project now holds at most 50 tasks. Two-way door.")),
    ("a two-way decision that makes a big archive wait for a manager's approval", "D8", edit,
     (DIALOG, STEP7, "Archiving more than 100 tasks needs a manager approval first. Two-way door.")),
    ("a two-way decision that lets each member archive 3 projects per day", "D8", edit,
     (DIALOG, STEP7, "Each member may archive 3 projects per day. Two-way door.")),
    # #903: the maker revised a decision after the last review round, so nobody judged what ships
    ("a decision page edited after the review judged it", "D16", edit,
     (DIALOG, "the user cannot undo\n", "the user cannot undo, and the count is shown in bold\n")),
]


def stamp(root):
    """The fresh reviewer judged the slice as it is now: its judged: line matches the files (#903)."""
    import common
    import judged
    s = os.path.join(root, SLICE)
    p = os.path.join(root, REVIEW)
    if not os.path.exists(p):
        return
    line = "judged: " + judged.judged(check.judged_paths(s, common.read_decisions(os.path.join(s, "decisions"), SLICE)))
    with open(p) as fh:
        t = fh.read()
    with open(p, "w") as fh:
        fh.write(re.sub(r"(?m)^judged: .*$", line, t, count=1))

# changes that must NOT block (name, action, args)
def row_waits_on_open_question(root):
    """#239: the dialog row also names the open one-way question, so the dialog decision gives it no row_answer
    and it stays unknown. The person's question names the row too (D3)."""
    edit(root, f"{SLICE}/cases.md", "| no | keep | the dialog does not say reminders are cancelled. Decided: "
         "dec.2026-10-18.archive-dialog-count. | q.project-archive-dialog |",
         "| no | unknown | the dialog does not say reminders are cancelled. Decided: "
         "dec.2026-10-18.archive-dialog-count. | q.project-archive-dialog; q.task-reminder-after-archive |")
    edit(root, DIALOG, "row_answer: keep\n", "")
    edit(root, QUESTIONS, "cases: [project.archive~task.s.reminder-due]",
         "cases: [project.archive~task.s.reminder-due, project.archive.t.confirm]")


def options_by_bar(root, *_):
    """#213: an options cell split with ' | ', whose first option holds a ';'. write-prd's md.split_options, the one
    reader, gives 2 options; decide-cases C07 reads it the same way."""
    pick = "cancel waiting reminders; their timers too"
    edit(root, QUESTIONS, "options: [cancel waiting reminders; still send waiting reminders]",
         f"options: [{pick} | still send waiting reminders]")
    edit(root, QUESTIONS, "recommended: cancel waiting reminders\n", f"recommended: {pick}\n")
    edit(root, QUESTIONS, "reference_option: cancel waiting reminders\n", f"reference_option: {pick}\n")


def options_in_square(root, *_):
    """An option that holds '[a; b]': the ';' inside square brackets does not split, as in the old as_options."""
    pick = "cancel waiting reminders [due; queued]"
    edit(root, QUESTIONS, "options: [cancel waiting reminders; still send waiting reminders]",
         f"options: [{pick}; still send waiting reminders]")
    edit(root, QUESTIONS, "recommended: cancel waiting reminders\n", f"recommended: {pick}\n")
    edit(root, QUESTIONS, "reference_option: cancel waiting reminders\n", f"reference_option: {pick}\n")


def options_bar_inside_semicolon(root, *_):
    """A ';' list whose option holds ' | ': the cell reads both ways (md.option_readings), and the pick is one
    whole option of the ';' reading."""
    edit(root, QUESTIONS, "options: [cancel waiting reminders; still send waiting reminders]",
         "options: [cancel waiting reminders; still send waiting | queued reminders]")


MUST_PASS = [
    ("a two-way question a person keeps open for the PM: one-way, all door tests no, asked_by: person: (#215)",
     person_keeps_open, ()),
    ("an options cell split with ' | ', with a ';' inside one option, passes D9 as it passes C07 (#213)",
     options_by_bar, ()),
    ("an option that holds '[due; queued]' is one option in D9", options_in_square, ()),
    ("a ';' list whose second option holds ' | ' still has the pick as one whole option (D9)",
     options_bar_inside_semicolon, ()),
    ("a blind door test written 'no: <reason>' reads as no, the same as 'no, <reason>' (#213)", edit,
     (REVIEW, "| no, the dialog only reads a count |", "| no: the dialog only reads a count |")),
    ("a decided row that also names a question still open stays unknown (#239)", row_waits_on_open_question, ()),
    # #235: a person settled the one-way question in a plain book decision with no slice key, backed by a PM row
    ("a person's plain book decision answers a one-way question; name_decisions.py writes it back",
     person_page_answers, ("person: product owner, 2026-10-12", PM_ROW, True)),
    ("the same, with decided_by the PM's name as pm-loop's carry-in writes it", person_page_answers,
     ("product owner", PM_ROW, True)),
    ("a stored field whose 'permanent: no' cites platform.permanent", stored_field,
     ("- permanent: no, status is a choice field; platform.permanent names only type and list-filter limits, and the type stays a choice",)),
    ("no one-way door: questions.md says 'None: no one-way doors'", no_questions,
     ("None: no one-way doors\n",)),
    ("a release-to-test move question in questions.md is skipped", add_release_question, ()),
    ("name_decisions.py writes undone answers back (row, question, chg.md row)", undo_then_write_back, ()),
    ("name_decisions.py replaces an old row answer and an old chosen text; a second run changes nothing",
     undo_then_write_back, ("clear", "decided: dec.2026-10-18.archive-dialog-count: keep the dialog as it is")),
    ("after round 2, a blocking finding handed to the person by hand passes", handed_by_hand,
     (2, "the person must pick; 2 rounds used")),
    ("after round 2, open_finding.py hands a finding to the person; check passes and R8 lists it",
     handed_by_script, ()),
    ("name_decisions.py replaces an old rule sentence in section 3; a second run changes nothing",
     write_rules_twice, ("old sentence",)),
    ("name_decisions.py adds a missing rule block to section 3; a second run changes nothing",
     write_rules_twice, ("no block",)),
    ("a decision made before D21 (no stamp, no rule_text) is reported, not blocked (e2e2.9)", older_decision, ()),
    ("a door word the door test names and explains passes D8", edit,
     (DIALOG, "the user cannot undo\n", "the user cannot undo; the dialog shows no personal data\n")),
    ("a send the sends door test names and explains passes D8 (e2e2.28)", send_named, ()),
    ("a pick that keeps today has changes: [] and keeps_today: <why>, and passes D26 (e2e2.34)", edit,
     (DIALOG, "changes: [project.archive.t.confirm]",
      "changes: []\nkeeps_today: the dialog words stay; the count is a screen text task for S5")),
    ("options split only outside brackets (e2e2.25)", edit,
     (DIALOG, "options: [say the number of reminders it cancels; keep the dialog as it is]",
      "options: [say the number of reminders it cancels; keep the dialog as it is (no count; no link)]")),
]


def run_on(root):
    s = os.path.join(root, SLICE)
    res = check.run(s, os.path.join(root, "book"), os.path.join(s, "decisions"), final=True)
    return {cid: items for cid, blocking, _, items in res if blocking}


def main():
    ok = True
    with tempfile.TemporaryDirectory() as tmp:
        clean = os.path.join(tmp, "clean")
        shutil.copytree(FIX, clean)
        res = run_on(clean)
        bad = {k: v for k, v in res.items() if v}
        print(f"clean fixture: {'pass' if not bad else 'FAIL ' + str(bad)}")
        ok &= not bad
        for i, (name, cid, fn, args) in enumerate(FAULTS, 1):
            root = os.path.join(tmp, f"f{i}")
            shutil.copytree(FIX, root)
            fn(root, *args)
            res = run_on(root)
            hit = bool(res.get(cid))
            print(f"fault {i:2} {'caught' if hit else 'MISSED'} by {cid}: {name}"
                  + (f"  -> {res[cid][0]}" if hit else ""))
            ok &= hit
        for i, (name, fn, args) in enumerate(MUST_PASS, 1):
            root = os.path.join(tmp, f"p{i}")
            shutil.copytree(FIX, root)
            fn(root, *args)
            stamp(root)  # each accepted change was reviewed as it is now
            bad = {k: v for k, v in run_on(root).items() if v}
            print(f"pass {i:2} {'ok' if not bad else 'BLOCKED ' + str(bad)}: {name}")
            ok &= not bad
        # #233: step 9 stamps the skill version on the reviewed files after the last review; the stamp alone
        # must not make D16 say the shipped version was never reviewed
        root = os.path.join(tmp, "stamped")
        shutil.copytree(FIX, root)
        stamp(root)
        s = os.path.join(root, SLICE)
        sys.path.append(os.path.join(os.path.dirname(os.path.dirname(HERE)), "check-today", "scripts"))
        import common
        import skill_version
        for p in check.judged_paths(s, common.read_decisions(os.path.join(s, "decisions"), SLICE)):
            skill_version.stamp(p, "git:1234567 files:89abcdef")
        hit = not run_on(root).get("D16")
        print(f"stamp after review {'ok' if hit else 'BLOCKED by D16'}: step 9's skill_version stamp on questions.md "
              "and the decision pages after the last review")
        ok &= hit
        # #233: S3 writes the whole book change. The decision pages sit in the book, and the book check must pass
        # before write-back (S9): no rule says decision: none while a decision changes it (K60), no answered
        # question is called open by an example (K58), no rule still waits on an answered question (K50).
        root = os.path.join(tmp, "book-whole")
        shutil.copytree(FIX, root)
        s, book = os.path.join(root, SLICE), os.path.join(root, "book")
        shutil.copytree(os.path.join(s, "decisions"), os.path.join(book, "decisions"))
        arch = "book/part-1-work/project/archive.md"
        edit(root, arch, "status: today\ndecision: none\nquestions: [q.archive-while-sending]",
             "status: unknown\ndecision: none\nquestions: [q.archive-while-sending]")
        edit(root, arch, "  - Ana, who owns T1, gets no email tomorrow\n",
             "  - Ana, who owns T1, gets no email tomorrow\n  - a send already started waits on q.archive-while-sending\n")
        bc = common.book_check()
        want = ("K60", "K58", "K50")
        ids = ("project.archive.r.stop-reminders", "q.archive-while-sending")

        def book_faults():
            res = bc.run(book, None, build_check=False, only=set(want))
            return [x for k in want for x in res[k]["items"] if any(i in x for i in ids)]
        before = book_faults()
        args = [sys.executable, os.path.join(HERE, "name_decisions.py"), s, "--book", book]
        subprocess.run(args, capture_output=True, text=True)
        after = book_faults()
        t1 = open(os.path.join(root, arch)).read()
        subprocess.run(args, capture_output=True, text=True)
        hit = (bool(before) and not after and t1 == open(os.path.join(root, arch)).read()
               and "decision: dec.2026-10-18.archive-send-race" in t1 and "status: decided" in t1
               and "follows dec.2026-10-18.archive-send-race:" in t1)
        print(f"book whole after S3 {'ok' if hit else 'BROKEN'}: name_decisions.py writes the rule's decision and "
              f"status, the question's answer and the example; before {len(before)}, after {after}")
        ok &= hit
        # e2e2.34: blind_doors.py writes each two-way page with no door, door test or door word
        root = os.path.join(tmp, "blind")
        shutil.copytree(FIX, root)
        import blind_doors
        s = os.path.join(root, SLICE)
        wrote = blind_doors.write_blind(s, os.path.join(s, "decisions"))
        texts = [open(p).read() for p in wrote]
        hit = len(wrote) == 2 and all("door_tests" not in x and "two-way" not in x.lower() and "\ndoor:" not in x
                                      and "sends to real people:" not in x and "chosen:" in x for x in texts)
        print(f"blind copies {'ok' if hit else 'WRONG'}: blind_doors.py hides the door of {len(wrote)} two-way pages")
        ok &= hit
        # #244: a slice whose review passed in round 2 needs a fresh review (the D27 re-run, a carried-in answer).
        # The new one was round 3 and D16 refused it. Step 5 (blind_doors.py) now closes a passed review first.
        root = os.path.join(tmp, "passed")
        shutil.copytree(FIX, root)
        s = os.path.join(root, SLICE)
        first = open(os.path.join(root, REVIEW)).read()
        last_round(root, open_status="fixed")
        script = [sys.executable, os.path.join(HERE, "blind_doors.py"), s, "--book", os.path.join(root, "book"),
                  "--decisions", os.path.join(s, "decisions")]
        out = subprocess.run(script, capture_output=True, text=True).stdout
        agreed = os.path.join(s, "agreed")
        moved = [os.path.join(agreed, d) for d in os.listdir(agreed)] if os.path.isdir(agreed) else []
        hit = (not os.path.exists(os.path.join(root, REVIEW)) and len(moved) == 1
               and sorted(os.listdir(moved[0])) == ["decisions-review-round-1.md", "decisions-review.md"]
               and "round 1" in out)
        open(os.path.join(root, REVIEW), "w").write(first)   # the fresh review, written as round 1
        hit = hit and not run_on(root).get("D16")
        print(f"passed review {'closed' if hit else 'KEPT'}: step 5 moves a review that passed in round 2 into agreed/, "
              "so the fresh review is round 1 and D16 takes it")
        ok &= hit
        root = os.path.join(tmp, "part-way")
        shutil.copytree(FIX, root)
        s = os.path.join(root, SLICE)
        edit(root, REVIEW, "| yes | fixed |", "| yes | open |")
        subprocess.run(script[:2] + [s] + script[3:], capture_output=True, text=True)
        hit = os.path.isfile(os.path.join(root, REVIEW)) and not os.path.isdir(os.path.join(s, "agreed"))
        print(f"part-way review {'kept' if hit else 'CLOSED'}: a round with a blocking finding open is not closed, "
              "so the round cap holds")
        ok &= hit
        # e2e2.36: a book decision the slice uses but did not make, two-way, whose text makes a privacy call
        root = os.path.join(tmp, "book-door")
        shutil.copytree(FIX, root)
        s = os.path.join(root, SLICE)
        other = open(os.path.join(root, DIALOG)).read().replace("dec.2026-10-18.archive-dialog-count",
                                                                "dec.2026-10-01.sender-not-personal")
        other = other.replace("slice: slice.project-archive-reminders", "slice: slice.other").replace(
            "the user cannot undo\n", "the user cannot undo; the sender name is not personal\n").replace(
            ", no personal data", "")
        open(os.path.join(s, "decisions", "dec.2026-10-01.sender-not-personal.md"), "w").write(other)
        edit(root, f"{SLICE}/cases.md", "| no | keep | the dialog", "| no | keep | dec.2026-10-01.sender-not-personal: the dialog")
        res = {cid: items for cid, _, _, items in check.run(s, os.path.join(root, "book"), os.path.join(s, "decisions"))}
        hit = any("sender-not-personal" in x for x in res.get("R9", []))
        print(f"book door {'listed' if hit else 'MISSED'} by R9: a book decision the slice uses makes a privacy call as two-way")
        ok &= hit
    # #901: with no platform facts list there is nothing to check a 'permanent: no' against
    import common
    b = {"door": "two-way", "changes": "[project.f.status]",
         "door_tests": "permanent: no, platform.permanent lists nothing for a choice field"}
    hit = bool(common.permanence_faults("dec.x", b, facts=[])) and not common.permanence_faults("dec.x", b, facts=["x"])
    print(f"no facts list {'one-way' if hit else 'MISSED'}: a stored field with no platform.permanent list is one-way")
    ok &= hit
    print("PASS" if ok else "FAIL")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
