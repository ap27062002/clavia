"""Proves every blocking check fires.

1. Runs the self tests of ids.py and prose.py.
2. Checks that each template in book/templates has the headings and table headers check.py wants.
3. Builds a temp copy of fixtures/sample-book and checks it is clean (every blocking count 0).
4. For each blocking check, plants one fault in a fresh temp copy (book or inventory) and fails
   unless that check's count goes above 0. EXTRA_FAULTS plant more faults for checks with more than one way to fail.
   A fault list that holds NO_INVENTORY runs the checks with no inventory.
   REPORT_FAULTS plant a case a report line must list (the clean book lists none).
5. PASSES makes changes the checks must accept: after the change and a rebuild, every blocking count is 0.
   The clean sample book itself holds one accepted case: a history row that copies a personal field,
   named by a conflict row with an open question. F2 must pass it and R14 must list it.
6. A row that names a rule no page defines: build.py reports it and carries on; K03 counts it.

Run: python3 test_checks.py      Exit code 1 when anything is wrong.
"""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "..", "scripts"))
from run_script import run_script  # noqa: E402  a script run in a fork: same result, no slow start
sys.path.insert(0, HERE)
import md  # noqa: E402
import build  # noqa: E402
import check  # noqa: E402
import parse as parse_py  # noqa: E402
from parse import parse, shape_of_page, ids_in  # noqa: E402

FIX = os.path.join(HERE, "fixtures")
BOOK = os.path.join(FIX, "sample-book")
INV = os.path.join(FIX, "inventory.json")
TEMPLATES = os.path.join(os.path.dirname(HERE), "templates")

P = "part-1-work/project/"
T = "part-1-work/task/"
L = "part-2-labels/label/"
KINDS = "part-1-work/kinds-task-events.md"
REMINDED = "| Reminder sent | built | n/a: a history row calls nothing | n/a: it names its task only | no | n/a: a history row is not a trigger |"
DEC_PATH = "decisions/dec.2026-01-15.reminder-once.md"
DEC_TO_ASSIGNEE = "decisions/dec.2026-01-15.reminder-to-assignee.md"
ARCHIVE_TOUCHES = "touches: [task.l.project, label.l.scope-project]"
J = "journeys.md"
NO_JOURNEYS = ("DELETE:" + J, None, None)        # remove journeys.md: an old book with no journeys page


# K69: a lock rule on Mark done, with its example in state {s}. The state table says Mark done
# enters Done from Open ({how}). A lock example that refuses Mark done in Open is two answers for one move.
def lock_on_complete(s, case="locked", how="task.complete, from open"):
    rule = ("#### task.complete.r.done-locked · A task in this state is not marked done\n"
            "**While** a task is in this state, **the system shall** refuse Mark done and change nothing.\n\n"
            "```rule\nid: task.complete.r.done-locked\nears: state\nuses: [task.f.done]\ncases: [" + case + "]\n"
            "states: [" + s + "]\nstatus: today\ndecision: none\nquestions: []\nexamples: [task.complete.x.done-locked, task.complete.x.reminder-cancelled]\n"
            "proofs: []\nsources:\n  - app:server/tasks.py \"True\"\n```\n\n## 3. Examples\n")
    example = ("## 3. Examples\n\n```example\nid: task.complete.x.done-locked\nrules: [task.complete.r.done-locked]\n"
               "case: " + case + "\nstates: [" + s + "]\ngiven:\n  - task T1 is in this state\nwhen: Ana marks T1 done\n"
               "then:\n  - the call is refused as locked\n  - T1 does not change\nproof: none\n```\n")
    # the open task Mark done finishes is the example just across the line, where the call goes ahead (K101)
    return [(T + "complete.md", "## 3. Examples\n", rule.replace("## 3. Examples\n", "") + example),
            (T + "00-about.md", "| `done = true` | task.complete |", "| `done = true` | " + how + " |"),
            (T + "complete.md", "rules: [task.complete.r.cancel-reminder]",
             "rules: [task.complete.r.cancel-reminder, task.complete.r.done-locked]")]

# #54: a read action. Taskboard lists the projects of the caller's workspace. {scope} is its scope row.
LIST_ROW = "| project.list.k.scope | scope | project.list.r.own-workspace |\n"
LIST_PAGE_TEXT = """---
id: project.list
kind: action
thing: project
verb: read
title: List projects
feature: feat.tasks.scope.projects
who_may: [actor.member]
started_from: [screen.project-list.open]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# List projects

## 1. What it does
A member opens the project list. It shows the projects of the member's workspace.

## 2. Rules

#### project.list.r.own-workspace · The list shows one workspace
**When** a member opens the project list, **the system shall** list only the projects of the workspace the member is signed in to.

```rule
id: project.list.r.own-workspace
ears: event
uses: [project.f.name]
cases: [scope]
states: []
status: today
decision: none
questions: []
examples: [project.list.x.own-workspace]
proofs: []
sources:
  - app:server/projects.py "Projects: create and archive."
```

## 3. Examples

```example
id: project.list.x.own-workspace
rules: [project.list.r.own-workspace]
case: scope
states: []
given:
  - project P1 is in workspace W1 and project P2 is in workspace W2
when: Ana, signed in to W1, opens the project list
then:
  - the list shows P1 and not P2
proof: none
```

## 4. Ripple
None: a read changes no link.

## 5. People part way through
None: a read moves nobody.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| project.list.k.same-time | same-time | n/a: a read writes nothing |
| project.list.k.copy | copy | n/a: a read copies nothing |
| project.list.k.outside | outside | n/a: nothing leaves the app |
| project.list.k.who-may | who-may | project.r.who-may |
| project.list.k.time | time | n/a: nothing waits for a clock |
| project.list.k.empty-input | empty-input | n/a: the list takes no input |
| project.list.k.deleted-link | deleted-link | n/a: a deleted project is not in the list |
| project.list.k.read-cap | read-cap | n/a: a workspace holds at most 200 projects, and the list reads them all in one read |
| project.list.k.server-check | server-check | project.r.who-may |
{scope}
## 7. Screen text that must match
None: the list promises nothing.

## 8. Open questions
None: nothing is open.
"""


def list_page(scope_row=LIST_ROW):
    return [("NEW:" + P + "list.md", LIST_PAGE_TEXT.replace("{scope}\n", scope_row), None),
            (P + "00-about.md", "| create | project.create |",
             "| read | project.list | app:web/ProjectList.tsx \"export function ProjectList\" |\n| create | project.create |"),
            ("screens/index.md", "| screen.project-list.new-project | New project | top of the list |",
             "| screen.project-list.open | Projects | the main menu | project.list | actor.member | app:web/ProjectList.tsx \"export function ProjectList\" |\n"
             "| screen.project-list.new-project | New project | top of the list |"),
            ("INVENTORY", "screen_controls", {"id": "screen.project-list.open", "label": "Projects", "calls": "listProjects",
                                              "source": "web/ProjectList.tsx:2 \"export function ProjectList\""}),
            ("INVENTORY", "actions", {"id": "project.list", "thing": "project", "verb": "read",
                                      "started_from": [{"kind": "screen", "ref": "screen.project-list.open",
                                                        "source": "web/ProjectList.tsx:2 \"listProjects\""}]}),
            NO_JOURNEYS]


# #99: the project list loads 50 at a time and has a filter, so a read started from it must say
# which filters it follows, or how much it reads. Its scope rule names only the workspace.
PROJECT_PAGES_Q = ("screens/index.md", "## Screen cases\n", """```question
id: q.project-list-pages
blocks: [screen.project-list.k.loads-in-pieces]
ask: The project list loads 50 projects at a time, and has a status filter. In what order do the pages come?
options: [newest first (recommended); by name]
default_if_no_answer: newest first
door: two-way
level: edge
who: product owner
status: open
answer: none
```

## Screen cases
""")
PROJECT_PAGES = [PROJECT_PAGES_Q,
                 ("screens/index.md", "| screen.project-list.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every project |",
                  "| screen.project-list.k.loads-in-pieces | loads-in-pieces | q.project-list-pages |\n"
                  "| screen.project-list.k.direct-link | direct-link | q.project-list-pages |\n"
                  "| screen.project-list.k.filter-cleared | filter-cleared | q.project-list-pages |\n"
                  "| screen.project-list.k.partly-loaded | partly-loaded | q.project-list-pages |\n"
                  "| screen.project-list.k.piece-fails | piece-fails | q.project-list-pages |")]
LIST_NARROWING = (P + "list.md", "list only the projects of the workspace the member is signed in to.",
                  "list only the projects of the workspace the member is signed in to. It follows the screen's "
                  "search and filters, and reads the whole result, up to 500 rows.")


PART_DONE_TASK = "| task.create.k.part-done | part-done | n/a: the project write and the task write run in one store call |\n"
CALL_FAILS_TASK = "| task.create.k.call-fails | call-fails | n/a: the one store call writes both or neither |\n"
# #78: Mark done stops a reminder email (its outside case is answered), so two calls at once may
# send or stop it: same-time may not be n/a
SAME_TIME_NA = "| task.complete.k.same-time | same-time | n/a: the reminder job reads the done flag just before it sends |"

# #55: what a screen works out for itself. The task board loads in pages here, so it must also
# say what a direct link opens and what clearing a filter brings back.
SC = "screens/index.md"
PIECES = ("| screen.task-board.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every task of the project |",
          "| screen.task-board.k.loads-in-pieces | loads-in-pieces | q.board-pages |")
BOARD_PAGES_Q = (SC, "## Screen cases\n", """```question
id: q.board-pages
blocks: [screen.task-board.k.loads-in-pieces]
ask: The board loads 50 cards at a time. In what order do the pages come, and what does a column count show before the last page?
options: [newest first, and the count waits for the last page (recommended); newest first, and the count shows the cards loaded so far]
default_if_no_answer: newest first, and the count waits for the last page
door: two-way
level: edge
who: product owner
status: open
answer: none
```

## Screen cases
""")
DIRECT_LINK = "| screen.task-board.k.direct-link | direct-link | q.board-pages |\n"
FILTER_CLEARED = "| screen.task-board.k.filter-cleared | filter-cleared | n/a: the board has no filter |\n"
# #98: a screen that loads in pieces must also say what its loading sign does once some cards are
# drawn, and what each page shows when its read fails or is refused
PARTLY_LOADED = "| screen.task-board.k.partly-loaded | partly-loaded | q.board-pages |\n"
PIECE_FAILS = "| screen.task-board.k.piece-fails | piece-fails | q.board-pages |\n"

# #61: the reminder state picks which field a reminder needs. Two of its three values say a shape;
# the third says nothing, so a value left out and a value with no field look the same.
def mode_values(values="none, due, sent"):
    return [(T + "00-about.md", "| `reminder_state` | choice | yes |", "| `reminder_state` | choice: " + values + " | yes |"),
            (T + "00-about.md", "| `due_at` | date | no |", "| `due_at` | date | when task.f.reminder-state = due |"),
            (T + "00-about.md", "| `assignee_email` | text | yes |", "| `assignee_email` | text | when task.f.reminder-state = sent |")]

# check id -> list of (file in the book, or "INVENTORY", old text, new text)
# #211: a rule kept for its history. Its sentence has no EARS word, it has no example, and its quote names code
# that is gone. K21, K22 and K24 must let it be; K42 must not call a live sentence a copy of it.
OLD_UNDO = ("Mark done once had an undo button beside each card, and the code took it out when the board "
            "moved to the new task list.")
REMOVED_RULE = (T + "complete.md", "## 3. Examples\n\n",
                "#### task.complete.r.old-undo · Undo, kept for its history\n" + OLD_UNDO + "\n\n"
                "```rule\nid: task.complete.r.old-undo\nears: state\nuses: [task.f.done]\ncases: []\nstates: []\n"
                "status: removed\ndecision: none\nquestions: []\nexamples: []\nproofs: []\nsources:\n"
                "  - app:server/tasks.py \"def undo_done(task):\"\n```\n\n## 3. Examples\n\n")
COPIES_REMOVED = ("part-0-front/overview.md", "## The main flow", OLD_UNDO + "\n\n## The main flow")


# #290: a too-big action split in two. The old page stays, marked removed, for its history. It keeps its old
# start (the control the new action now has), its writes and its history row, and has no case or part-way rows.
REMOVED_FINISH = """---
id: task.finish
kind: action
thing: task
verb: domain
title: Finish a task (split into Mark done)
feature: feat.tasks.scope.tasks
who_may: [actor.member]
started_from: [screen.task-board.mark-done]
touches: []
writes_fields: [task.f.done, task.f.reminder-state]
writes_history: [kind.task-event.done]
edits_kinds: []
reads: []
status: removed
old_ids: []
---

# Finish a task (split into Mark done)

## 1. What it does
Kept for its history. Mark done (task.complete) does this work now.

## 2. Rules
None: the rules moved to task.complete.

## 3. Examples
None: the examples moved to task.complete.

## 4. Ripple
None: it changed no link.

## 5. People part way through
None: the rows moved to task.complete.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.finish.k.copy | copy | n/a: tasks are never copied |

## 7. Screen text that must match
None: the screen text moved to task.complete.

## 8. Open questions
None: the questions moved to task.complete.
"""


FAULTS = {
    "K01": [(T + "00-about.md", "| task.f.done | done |", "| task.f.Done | done |")],
    "K02": [(L + "00-about.md", "| label.f.color | color |", "| label.f.name | color |")],
    "K03": [(P + "create.md", "| project.create.k.who-may | who-may | project.r.who-may |",
             "| project.create.k.who-may | who-may | project.r.no-such-rule |")],
    "K05": [(T + "complete.md", "## 3. Examples", "## 3. Samples")],
    "K06": [(L + "00-about.md", "| label.f.name | name |", "| label.f.name | |")],
    "K07": [(T + "00-about.md", "| `due_at` | date |", "| `due_at` | string |")],
    "K08": [(T + "create.md", "status: today\ndecision: none\nquestions: []\nexamples: [task.create.x.archived-project, task.create.x.with-due-date]",
             "status: maybe\ndecision: none\nquestions: []\nexamples: [task.create.x.archived-project, task.create.x.with-due-date]")],
    "K08b": [(T + "00-about.md", "| one | foreign key |", "| one | magic |")],
    "K09": [(L + "00-about.md", "| label.history.log | label.delete | one log row | label.f.name | yes: the row keeps the name it copied | no limit | app:server/labels.py \"deleted\" |\n", "")],
    "K12": [(P + "00-about.md", "| merge | n/a: projects are never merged |", "| combine | n/a: projects are never merged |")],
    "K13": [("part-0-front/actors.md", "| send a second reminder for one task | task.remind |",
             "| send a second reminder for one task | n/a: forgot |")],
    "K14": [("screens/index.md", "| Mark done | each task card | task.complete |",
             "| Mark done | each task card | task.complete when the card is open |")],
    "K15": [(P + "archive.md", ARCHIVE_TOUCHES, "touches: [task.l.project, label.l.scope-project, task.l.labels]")],
    "K15b": [(T + "00-about.md", "| clear label.delete.r.untag |", "| n/a: forgot |")],
    "K17": [(T + "create.md", "| task.l.project | block |", "| task.l.project | maybe |")],
    "K18": [(P + "create.md", "| project.create~task.s.reminder-due | task.s.reminder-due |",
             "| project.create~task.s.ghost | task.s.ghost |")],
    "K19": [(T + "complete.md", "| task.s.reminder-due | clear |", "| task.s.reminder-due | perhaps |")],
    "K20": [(T + "complete.md", "case: in-progress\nstates: [task.s.reminder-due]\ngiven:", "case: in-progress\nstates: []\ngiven:")],
    "K21": [(L + "delete.md", "**When** a label is deleted, **the system shall** remove",
             "A deleted label means **the system shall** remove")],
    "K22": [(L + "delete.md", "rules: [label.delete.r.untag]", "rules: []")],
    "K23": [(P + "00-about.md", "blocks: [project.s.archived]", "blocks: [project.s.ghost]")],
    "K24": [(T + "create.md", '"project is archived"', '"a sentence that is not there"')],
    "K26": [(L + "delete.md", "| label.delete.k.time | time |", "| label.delete.k.later | time |")],
    # #94: an action page with no row for empty input or for a linked item that is gone
    "K77": [(L + "delete.md", "| label.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the label it sits on |\n", ""),
            (L + "delete.md", "| label.delete.k.deleted-link | deleted-link | n/a: a task deleted before the label has no tag left to remove |\n", "")],
    # every live action names its one home feature: a scope row marked in, on a live feature page
    "K78": [(L + "delete.md", "feature: feat.labels.scope.delete\n", "")],
    # every question names its level, main or edge (levels.py)
    "K79": [(T + "remind.md", "door: two-way\nlevel: edge\n", "door: two-way\nlevel: edgee\n")],
    "K27": [(P + "00-about.md", "case: who-may\nstates: []\ngiven:\n  - Sam's", "case: link\nstates: []\ngiven:\n  - Sam's")],
    "K28": [(T + "remind.md", "options: [try again at the next run, a few times; give up and mark the reminder failed; keep it due forever (today, by accident)]",
             "options: [try again]")],
    "K29": [(KINDS, "| Done | built | n/a: a history row calls nothing |", "| Done | built | task.ghost |")],
    "F1": [(KINDS, REMINDED, REMINDED.replace("| no | n/a: a history row is not a trigger |", "| no | kind.task-event.done |"))],
    "F2": [(T + "00-about.md", "| task.f.title | yes: the row keeps", "| task.f.title, task.f.assignee-email | yes: the row keeps")],
    "F3": [(P + "archive.md", ARCHIVE_TOUCHES, "touches: [label.l.scope-project]")],
    "F4": [(T + "complete.md", "edits_kinds: []", "edits_kinds: [kind.task-event]"),
           (KINDS, REMINDED, REMINDED.replace("| no | n/a: a history row is not a trigger |", "| yes | n/a: a history row is not a trigger |"))],
    "K32": [("part-2-labels/feature-labels.md", "depth: small", "depth: huge")],
    "K42": [("part-0-front/overview.md", "## The main flow",
             "When a project is archived, the system shall cancel the reminder of every task in it that still waits for one, so no reminder email goes out.\n\n## The main flow")],
    "K43": [("part-0-front/overview.md", "## What it is not", "It has three features (tasks, labels).\n\n## What it is not")],
    "K36": [("answers/project-archive.md", "**keep**", "**block**")],
    "K44": [(T + "remind.md", "started_from: [send-reminders]", "started_from: [send-reminders, timer.ghost-run]")],
    "K45": [(T + "remind.md", "old_ids: []", "old_ids: [task.complete]")],
    "J1": [(J, "| 4 | label.delete |", "| 4 | label.archive |")],
    "J2": [(J, "| lead-in; build for task.remind | P1 shows on the project list as active |",
            "| lead-in; build for task.remind | - |")],
    "J3": [(J, "| 7 | task.remind |", "| 7 | task.complete |")],
    "J4": [(T + "remind.md", "started_from: [send-reminders]\n", "started_from: [send-reminders]\nstarted_by: [project.create]\n")],
    "J5": [(L + "delete.md", "reads: [task]\n", "reads: [task]\nundoes: label.restore\n")],
    "J6": [(T + "remind.md", "reads: [project]", "reads: [project, folder]")],
    "J7": [(J, "| 4 | label.delete |", "| 4 | task.complete |")],
    "J8": [(T + "complete.md", "verb: domain", "verb: read"), (J, "| 3 | task.complete |", "| 3 | task.create |")],
    "J9": [(J, "| 3 | task.complete |", "| 3 | task.create |")],
    "INV1": [(T + "remind.md", "started_from: [send-reminders]", "started_from: [ghost-job]")],
    "INV2": [("INVENTORY", "actions", {"id": "label.rename", "thing": "label", "verb": "update",
                                       "started_from": [{"kind": "screen", "ref": "screen.label-admin.rename", "source": "x:1 \"y\""}]})],
    "INV3": [("INVENTORY", "json_id_paths", {"holder": "task", "path": "blocked_by[].task_id", "points_to": "task", "source": "x:1 \"y\""})],
    "INV4": [("INVENTORY", "things", {"id": "attachment", "table": "attachments", "source": "x:1 \"y\""})],
}

LABEL = "part-2-labels/label/00-about.md"
SOURCE_ROW = "| unknown q.label-source | unknown q.label-source | unknown q.label-source |"
NO_REMIND_START = ("part-0-front/actors.md", "| send a second reminder for one task | task.remind |",
                   "| send a second reminder for one task | n/a: the job only finds due tasks |")
TASK_VERBS = [(T + "00-about.md", "| update | n/a: editing a task is not written yet; see the Not written list on the features page | app:server/tasks.py \"Tasks live in one project.\" |\n",
               "| update | task.complete | app:web/TaskBoard.tsx \"Mark done\" |\n"
               "| update | task.remind | app:server/reminders.py \"Sends one reminder email per due task.\" |\n"),
              (T + "00-about.md", "| complete | task.complete | app:web/TaskBoard.tsx \"Mark done\" |\n", ""),
              (T + "00-about.md", "| remind | task.remind | app:server/reminders.py \"Sends one reminder email per due task.\" |\n", ""),
              (T + "complete.md", "verb: domain", "verb: update"),
              (T + "remind.md", "verb: domain", "verb: update")]

OWNER_CONFLICT = ("| project.conflict.log-copies-owner | the owner name is marked personal | the create log row "
                  "(project.history.log) copies the owner name | q.project-history-personal | "
                  "app:server/projects.py \"owner_name\" · app:server/projects.py \"the log keeps the owner name too\" |\n")

DEC = DEC_PATH
DEC_SLICE_IDS = (DEC, "answers: []\n", "answers: []\nslice: slice.task-remind-ghost\n"
                 "cases: [task.remind.k.ghost-case, hp.ghost-part, task.remind~task.history.ghost]\n"
                 "asked: [q.ghost-only-in-cases]\n")
DEC_TWO = ("NEW:decisions/dec.2026-01-16.reminder-twice.md",
           "---\nid: dec.2026-01-16.reminder-twice\nkind: decision\ntitle: A second look at reminders\nstatus: agreed\n---\n\n"
           "# A second look at reminders\n\n## 1. Question\nShould a task get a second reminder?\n\n## 2. Choice\n\n"
           "```decision\nid: dec.2026-01-16.reminder-twice\nquestion: Should a task get a second reminder?\n"
           "options: [no; yes]\nchosen: no\nreason: one is enough\ndoor: two-way\ndecided_by: product owner\n"
           "date: 2026-01-16\nanswers: []\nchanges: [task.remind.r.send-once]\nmay_change_if: people often miss due dates\n```\n\n"
           "## 3. Why\nIn the first trial, most people turned daily emails off within a week.\n", None)

# a newer decision replaces the first one, and the rule it changes now names the newer one
DEC_REPLACES = ("NEW:decisions/dec.2026-01-25.reminder-once-again.md",
                "---\nid: dec.2026-01-25.reminder-once-again\nkind: decision\ntitle: Still one reminder per task\n"
                "status: agreed\n---\n\n# Still one reminder per task\n\n## 1. Question\nShould the reminder rule change?\n\n"
                "## 2. Choice\n\n```decision\nid: dec.2026-01-25.reminder-once-again\nquestion: Should the reminder rule change?\n"
                "options: [no; yes]\nchosen: no\nreason: the second trial saw the same\ndoor: two-way\n"
                "decided_by: product owner\ndate: 2026-01-25\nanswers: []\nchanges: [task.remind.r.send-once]\n"
                "replaces: [dec.2026-01-15.reminder-once]\nmay_change_if: people often miss due dates\n```\n\n"
                "## 3. Why\nThe second trial showed the first choice still holds.\n", None)
RULE_TO_NEW = (T + "remind.md", "decision: dec.2026-01-15.reminder-once\n", "decision: dec.2026-01-25.reminder-once-again\n")

FALSE_START = ("INVENTORY-SET", "actions", ("task.complete", "started_from",
                                            [{"kind": "screen", "ref": "screen.project-list.archive", "source": "x:1 \"y\""}]))
DROP_FALSE_START = (T + "complete.md", "started_from: [screen.task-board.mark-done]\n",
                    "started_from: [screen.task-board.mark-done]\nnot_started_from:\n"
                    "  - screen.project-list.archive: the Archive button calls only project.archive\n")

NO_INVENTORY = ("NO-INVENTORY", None, None)      # run the checks with no --inventory
CHANGE_NOTE = "changes/open/chg.2026-01-20.task-edit.md"
REMIND_NO_CODE =(T + "remind.md", "status: draft\nold_ids", "status: draft\nours: no-code-yet\nold_ids")
# #112: a rule that acts only when something changes, and never says what remembers the old value or for how long
NOTE_ONCE = (T + "complete.md", "so its person gets no email about finished work.",
             "so its person gets no email about finished work, and shall show the 'reminder cancelled' note only "
             "when the task changes.")
CANCEL_BLOCK = "examples: [task.complete.x.reminder-cancelled]\nproofs: []\n"
def note_remembers(text):
    return (T + "complete.md", CANCEL_BLOCK, CANCEL_BLOCK + "remembers: " + text + "\n")
GOALS = "part-0-front/goals-duties-cost.md"
BOARD_TARGET = ("| target.board-one-read | The task board reads its cards in one call | at most 1 call per load | count the "
                "calls the board makes when it opens | n/a: no proof yet | n/a: no code yet |\n")
FEATURE_TASKS = "part-1-work/feature-tasks.md"
TASKS_LOAD = "load: n/a: one project's team is small, and the board reads one project at a time\n"
AT_ONCE_TARGET = ("| target.tasks-at-once | One board stays usable while its whole team works in it | 20 people at once, "
                  "500 task writes a day | 20 test members write 500 tasks in a day; each write reads back | n/a: no proof yet | "
                  "n/a: no code yet |\n")
DONE = ("DONE", None, None)                     # run the checks with --done; the count must rise above the clean book's

# who confirms a fact: the PM answer file and the request file sit outside the book, in fixtures/sample-src/pm
ANSWERS_FILE = "../sample-src/pm/answers.md"
REQUEST_FILE = "../sample-src/pm/request-2026-01-10.md"
PM_SOURCES = ('  - pm:request-2026-01-10.md "Archiving a project must stop its reminders."\n'
              '  - pm:answers.md "yes, one email may still go"\n')
ARCHIVE_Q = "door: two-way\nlevel: edge\nwho: product owner\nstatus: answered"
UNTAG_SOURCES = '  - app:server/labels.py "tags.label_id"\n  - app:server/labels.py "db.delete("'
ARCHIVE_RIPPLE = "| keep | each task keeps its project; the board shows the project as archived | project.archive.r.tasks-stay | today |"
FAULTS.update({
    "K46": [(P + "archive.md", PM_SOURCES, "")],
    "K47": [(ANSWERS_FILE, "| 2026-01-20 |", "| 20 Jan 2026 |")],
    "K48": [(L + "delete.md", UNTAG_SOURCES, '  - pm:request-2026-01-10.md "Archiving a project"')],
    "K49": [(P + "00-about.md", "keep only the owner's id (recommended)]", "keep only the owner's id]")],
    "K50": [(T + "remind.md", "status: open\nanswer: none", "status: answered\nanswer: give up and mark the reminder failed")],
    "K51": [(P + "archive.md", ARCHIVE_Q, "door: one-way\nlevel: edge\nwho: product owner\nstatus: open")],
    "K52": [(DEC_PATH, "reason: daily emails were seen as noise in the first trial", "reason: the reference is silent on reminders")],
    "K67": [(P + "archive.md", '  - app:server/projects.py "cancelled"\n' + PM_SOURCES,
             '  - proto:src/projects.js "Archive project"\n')],
    "K53": [(P + "archive.md", "| task.l.project | keep |", "| task.l.project | block |")],
    # #156: an agent told to decide for a person took the recommended option on a one-way door
    "K84": [(DEC_PATH, "door: two-way\ndecided_by: product owner\n",
             "door: one-way\ndecided_by: product owner (delegated in chat 2026-01-15); step: recommended\n")],
    "D1": [DONE, (P + "archive.md", ARCHIVE_Q, "door: one-way\nlevel: edge\nwho: product owner\nstatus: answered"),
           (P + "archive.md", 'answer: yes, one email may still go (pm:answers.md "yes, one email may still go")',
            "answer: yes, one email may still go")],
    "D4": [DONE, ("EMPTY-BOOK", None, None)],
    # #211: the archive page is removed, so its rules are only history; the PM's answer to q.archive-while-sending
    # now reaches no live text
    "D5": [DONE, (P + "archive.md", "status: draft\nold_ids: []", "status: removed\nold_ids: []")],
    # #215: a decision with no rows blocks D2, unless a newer decision replaces it (test_replaced_decision_needs_no_rows)
    "D2": [DONE, (DEC_PATH, "changes: [task.remind.r.send-once]", "changes: []")],
    "D3": [DONE, (ANSWERS_FILE, "it is rare and harmless |", "it is rare and harmless |\n"
                  "| q.remind-retry | Priya (product manager) | 2026-01-21 | give up and mark the reminder failed |")],
})
TASK_HISTORY = "| one task history row, of a type from kind.task-event |"
CANCEL_RULE = "status: today\ndecision: none\nquestions: []\nexamples: [task.complete.x.reminder-cancelled]"
# a rule renamed on its page; the link row on the task page still names the old id
RENAME = [(L + "delete.md", "label.delete.r.untag", "label.delete.r.remove-tag")] * 4 + \
         [(L + "delete.md", "old_ids: []", "old_ids: [label.delete.r.untag]")]
# #68: the rename names its live id, and a gap row in the work folder still cites the old one
RENAME_TO = RENAME[:4] + [(L + "delete.md", "old_ids: []", "old_ids: [label.delete.r.untag -> label.delete.r.remove-tag]")]
GAP_ROW = {"id": "gap.label-untag", "status": "confirmed", "book_id": "label.delete.r.untag"}
GAPS_OLD = ("GAPS:gaps.json", json.dumps({"book": "", "rows": [GAP_ROW]}), None)
GAPS_LIVE = ("GAPS:done/part-2-labels.json", json.dumps([dict(GAP_ROW, book_id="label.delete.r.remove-tag")]), None)
GAPS_OLD_DONE = ("GAPS:done/part-2-labels.json", json.dumps([GAP_ROW]), None)

# the 4 kinds of miss from review round 3; fault names are plain text,
# so a skill-todo line can say "fixed: <fault name>"
UNTAG_RIPPLE = "| label.delete~task.l.labels | task.l.labels | clear | every task that held the label loses it | label.delete.r.untag | today | see label.delete.r.untag |\n"
STOP_CODE = '  - app:server/projects.py "cancelled"\n'
TASK_KEEP = "Tasks are kept as long as their project, which is never deleted. History rows go after a year."
OWNER_LINK = ("| task.l.owner | person | `owner_id` | one | nothing | id only | cascade person.delete.r.gone | "
              "n/a: people have no archive | n/a: people are never merged | n/a: tasks are never copied | "
              "app:server/tasks.py \"title\" |\n")
PERSON_PAGE = ("NEW:part-1-work/person/00-about.md",
               "---\nid: person\nkind: thing\ntitle: Person\nstatus: draft\n---\n\n# Person\n", None)
PERSON_DELETE = ("NEW:part-1-work/person/delete.md",
                 "---\nid: person.delete\nkind: action\nthing: person\nverb: delete\ntitle: Delete a person\n"
                 "status: draft\ntouches: [task.l.owner]\n---\n\n# Delete a person\n\n## 4. Ripple\n"
                 "| id | link | answer | what happens to the linked thing | rule | status | source |\n"
                 "|---|---|---|---|---|---|---|\n"
                 "| person.delete~task.l.owner | task.l.owner | cascade | the person's tasks go | person.delete.r.gone | "
                 "today | n/a: planted |\n", None)
FILTER_FIELD = "| {t}.f.filter | filter | `filter_tree` | json | no | {p} | n/a: keys are kind, value | the saved filter | app:server/tasks.py \"title\" |\n"
FAULTS.update({
    "K54": [(L + "delete.md", "touches: [task.l.labels]", "touches: []"), (L + "delete.md", UNTAG_RIPPLE, "")],
    "K55": [(T + "00-about.md", "| n/a: projects are never deleted | keep project.archive.r.tasks-stay |",
             "| n/a: projects are never deleted | n/a: projects have no archive |")],
    "K56": [(P + "archive.md", STOP_CODE, "")],
    "K57": [(DEC_PATH, "answers: []", "answers: [q.label-scope-archived]")],
    "K58": [("part-0-front/overview.md", "## The main flow",
             "Whether one email may still go is open (q.archive-while-sending is open).\n\n## The main flow")],
    "K59": [(P + "00-about.md", "one log row per change;", "one audit row per change;")],
    # #220: a feature step still pairs Mark done with an action that control does not start
    "K95": [("part-1-work/feature-tasks.md", "| screen.task-board.mark-done | task.complete |",
             "| screen.task-board.mark-done | task.create |")],
    "K60": [(T + "remind.md", "decision: dec.2026-01-15.reminder-once", "decision: none")],
    # K66: a specification asks for something the scope list records as out, on a row
    # that names no decision. The sample book's overview excludes "chat or comments".
    "K66": [("SPEC:request-2026-03-01.md",
             "# Request: time tracking on tasks\n\nMembers want to log hours against a task, so "
             "a lead can see where the week went. Time tracking rolls up to the project.\n",
             "")],
    "K61": [(T + "00-about.md", TASK_HISTORY,
             "| one task history row, of a type from kind.task-event, with the email address of the task's person |")],
    "K62": [(T + "00-about.md", "| task.f.reminder-state |", FILTER_FIELD.format(t="task", p="yes") + "| task.f.reminder-state |"),
            (L + "00-about.md", "| label.f.color | color |", FILTER_FIELD.format(t="label", p="no") + "| label.f.color | color |")],
    "K63": [(P + "00-about.md", "Projects and their log rows are kept with no time limit.",
             "Projects and their log rows are kept with no time limit. Nothing erases them.")],
    "K64": [PERSON_PAGE, PERSON_DELETE, (T + "00-about.md", "| task.l.labels | label |", OWNER_LINK + "| task.l.labels | label |"),
            (T + "00-about.md", TASK_KEEP, "Tasks are kept forever.")],
    "K65": [(CHANGE_NOTE, "added: [task.edit, task.edit.r.due-moves-reminder]",
             "added: [task.f.title, task.edit, task.edit.r.due-moves-reminder]")],
    # #919: the decision changes task.remind.r.send-once; a keep row restates that rule and is not in changes
    "K68": [(T + "00-about.md", TASK_KEEP, TASK_KEEP + " A task gets one reminder; see task.remind.r.send-once.")],
    # a lock example refuses Mark done on an open task, and the state table says Mark done enters Done from Open
    "K69": lock_on_complete("task.s.open"),
    # #60 follow-up: a lock example with no state K69 can read, so K69 cannot compare it
    "K71": lock_on_complete("")[:1],
    "K73": mode_values(),
    "K74": RENAME_TO + [GAPS_OLD],
    # #16: a page marked not built has a rule that says the code does it today
    "K75": [REMIND_NO_CODE, (T + "remind.md", "status: decided\n", "status: today\n")],
    # #53: a create's example ends where the write happened, and never reads it back
    "K76": [(T + "create.md", "  - read back: the task board, opened again, lists T1 with its due date\n", "")],
    "K72": [(SC, "| screen.task-board.k.figures | figures | n/a: the board shows cards only, no count |\n", "")],
    # #112: 'show the note only when the task changes', and nothing names what remembers the old task
    "K80": [NOTE_ONCE],
    # a screen with no speed row: nothing in the book says what one load may cost
    "K83": [("screens/index.md", "| screen.task-board.k.speed | speed | n/a: one read returns every task of one project |\n", "")],
    # who-may is answered, and nothing says the server checks it: a hidden button is the only guard
    "K82": [(T + "create.md", "| task.create.k.server-check | server-check | project.r.who-may |\n", "")],
    # #178: an action sends a value out, and nothing says where that value comes from
    "K91": [(T + "remind.md", "| task.remind.k.outside-value | outside-value | n/a: the reminder sends only the task's own title and due date |\n", "")],
    # #248: an action sends a value out, and nothing says what that output must never hold
    "K105": [(T + "remind.md", "| task.remind.k.outside-must-not-hold | outside-must-not-hold | n/a: the email holds only the task's title and due date, both typed by a member, and no link or host |\n", "")],
    # #234: a screen that never says where each kind of item sits
    "K104": [("screens/index.md", "| screen.task-board.k.where-items-show | where-items-show | n/a: the board shows one kind of item, task cards, one column per state |\n", "")],
    # #177: a screen that never says the keyboard way to use its menus and lists
    "K92": [("screens/index.md", "| screen.task-board.k.keyboard | keyboard | n/a: the board has buttons only, no menu, popover, grid or list to move through |\n", "")],
    # a feature that never says how many people use it at once: the design is picked before anyone asks
    "K86": [(FEATURE_TASKS, TASKS_LOAD, "")],
    # a target with no number: no proof row can fail it
    "K81": [(GOALS, "| within 5 minutes |", "| soon after it is due |")],
    # one label, two states
    "K70": [(T + "00-about.md", "| task.s.done | Done |", "| task.s.done | Open |")],
})
LABEL_NAME = "| label.f.name | name | `name` | text |"
# #924: a rule that holds on every screen has a home of its own, a conventions page
CONV_PAGE = ("NEW:conventions/screens.md",
             "---\nid: conv.screens\nkind: conventions\ntitle: How every screen shows a task\nstatus: draft\nold_ids: []\n---\n\n"
             "# How every screen shows a task\n\n## 1. What it covers\nEvery screen that lists tasks.\n\n## 2. Rules\n\n"
             "#### conv.screens.r.card-title · A task card shows the task title\n"
             "**While** a screen lists tasks, **the system shall** show each task's title on its card.\n\n"
             "```rule\nid: conv.screens.r.card-title\nears: state\nuses: [task.f.title]\ncases: []\nstates: []\n"
             "status: today\ndecision: none\nquestions: []\nexamples: [conv.screens.x.card-title]\nproofs: []\nsources:\n"
             "  - app:web/TaskBoard.tsx \"title={t.title}\"\n```\n\n## 3. Examples\n\n"
             "```example\nid: conv.screens.x.card-title\nrules: [conv.screens.r.card-title]\ncase: link\nstates: []\n"
             "given:\n  - task T1 is called Write the report\nwhen: Ana opens the board\nthen:\n  - T1's card reads Write the report\n"
             "proof: none\n```\n\n## 4. Open questions\nNone: nothing is open.\n", None)

# more ways a check must fail: (check id, what is planted, faults)
# F2's third road: a history row may copy a personal field when a PERSON decided it must, instead
# of a conflict row with an open question. Both halves have to hold -- the decision lists the row
# in `changes:` and the row names the decision back -- and R31 then lists it, so a decided
# exception stays visible. The sample book's own case (project.history.log copies the owner name)
# is switched from conflict-kept to decision-kept here.
DEC_ALLOWS_PERSONAL = [
    # the history row names the decision back, in its own cell
    (P + "00-about.md",
     "one log row per change; the create row also keeps the owner name |",
     "one log row per change; the create row also keeps the owner name, which dec.2026-01-15.reminder-once says it must |"),
    # and the conflict row and its open question go, since the door is no longer open
    (P + "00-about.md",
     "| project.conflict.log-copies-owner | the owner name is marked personal | the create log row (project.history.log) copies the owner name | q.project-history-personal |",
     "| project.conflict.log-copies-owner | the owner name is marked personal | the create log row keeps it, as dec.2026-01-15.reminder-once decided | n/a: decided, not open |"),
    ("decisions/dec.2026-01-15.reminder-once.md",
     "changes: [task.remind.r.send-once]",
     "changes: [task.remind.r.send-once, project.history.log]"),
]
# the same, but the decision was an agent's own choice: F2 must still fire (a one-way door about
# someone's data is never an agent's to open).
DEC_BY_AGENT = DEC_ALLOWS_PERSONAL + [
    ("decisions/dec.2026-01-15.reminder-once.md", "decided_by: product owner", "decided_by: agent"),
]

CW_TASK = "| task.complete.k.changed-while-open | changed-while-open | n/a: the card shows only the done flag, and the board reloads every card after any write |\n"
IB_TASK = "| task.complete.k.input-while-busy | input-while-busy | n/a: Mark done turns off until the call ends |\n"
IB_ARCHIVE = "| project.archive.k.input-while-busy | input-while-busy | n/a: Archive turns off until the call ends |\n"

FAULTS.update({
    # the rule names the newer decision, and the page's front matter still cites the replaced one
    "K85": [DEC_REPLACES, RULE_TO_NEW,
            (T + "remind.md", "title: Send a task reminder\n", "title: Send a task reminder (dec.2026-01-15.reminder-once)\n")],
})

EXTRA_FAULTS = [
    ("K06", "a ripple row says unknown and names no question, on an action page, not in the proof store",
     [(L + "delete.md", "| clear | every task that held the label loses it | label.delete.r.untag | today |",
       "| unknown | every task that held the label loses it | label.delete.r.untag | unknown |")]),
    ("K65", "a done change note whose later rows never moved (#215)",
     [(CHANGE_NOTE, "added: [task.edit, task.edit.r.due-moves-reminder]",
       "added: [task.f.title, task.edit, task.edit.r.due-moves-reminder]\nlater: [task.edit, task.edit.r.due-moves-reminder]"),
      ("MOVE:" + CHANGE_NOTE, "changes/done/chg.2026-01-20.task-edit.md", None)]),
    ("K86", "a feature's load names an edge question, so a feature at depth small never asks it",
     [(FEATURE_TASKS, TASKS_LOAD, "load: [q.remind-retry]\n")]),
    ("K86", "a feature's load names a target its own '5. Targets' does not list, so no proof row is asked",
     [(GOALS, "| target.remind-on-time |", BOARD_TARGET + "| target.remind-on-time |"),
      (FEATURE_TASKS, TASKS_LOAD, "load: [target.board-one-read]\n")]),
    ("K86", "a feature's cost names something that is not a target, a Cost row, a question or n/a: reason",
     [(FEATURE_TASKS, "cost: [cost.email]", "cost: cheap")]),
    ("K85", "the thing's about page overview still cites the replaced decision",
     [DEC_REPLACES, RULE_TO_NEW,
      (T + "00-about.md", "gets one reminder email when that date comes.",
       "gets one reminder email when that date comes (see dec.2026-01-15.reminder-once).")]),
    ("K83", "a speed row names something that is not a target",
     [("screens/index.md", "| speed | n/a: one read returns every task of one project |", "| speed | fast enough |")]),
    ("K83", "a speed row names a target no feature page names, so the proofs step never asks it a row",
     [(GOALS, "| target.remind-on-time |", BOARD_TARGET + "| target.remind-on-time |"),
      ("screens/index.md", "| speed | n/a: one read returns every task of one project |", "| speed | target.board-one-read |")]),
    ("K82", "a write whose 'reads' names a thing never says where its read stops (read-cap)",
     [(T + "remind.md", "| task.remind.k.read-cap | read-cap | n/a: the job reads the one project of each due task by its id |\n", "")]),
    ("K82", "a read action never says where its read stops (read-cap)",
     [(L + "delete.md", "verb: delete", "verb: read"),
      (L + "delete.md", "| label.delete.k.read-cap | read-cap | n/a: the delete clears the tag with one update by label id; no read returns rows |\n", "")]),
    ("K26", "a read-cap row names something that is not a rule, example, question or n/a: reason",
     [(T + "create.md", "| read-cap | n/a: the label picker reads the labels of one project, and a project holds at most 50 labels |",
       "| read-cap | 50 labels |")]),
    ("K79", "a rule names a level that is not main or edge",
     [(P + "archive.md", "states: [task.s.reminder-due]\nlevel: edge\n", "states: [task.s.reminder-due]\nlevel: later\n")]),
    ("K78", "an action names a scope row no feature page has",
     [(L + "delete.md", "feature: feat.labels.scope.delete", "feature: feat.labels.scope.gone")]),
    ("K78", "an action names a scope row marked out",
     [(L + "delete.md", "feature: feat.labels.scope.delete", "feature: feat.labels.scope.create")]),
    ("K78", "an action names two home features",
     [(L + "delete.md", "feature: feat.labels.scope.delete", "feature: [feat.labels.scope.delete, feat.tasks.scope.tasks]")]),
    ("K78", "an action names a row of a removed feature page",
     [("part-2-labels/feature-labels.md", "depth: small\nstatus: draft", "depth: small\nstatus: removed")]),
    ("J1", "a journey step names an action page that is removed",
     [(T + "complete.md", "status: draft\nold_ids", "status: removed\nold_ids")]),
    ("J2", "a journey step has no wait cell",
     [(J, "| Ana has one reminder email for T1 | up to 5 minutes after Friday 09:00; look again every minute |",
       "| Ana has one reminder email for T1 | |")]),
    ("F2", "a history row copies a personal field and the decision allowing it was an agent's own choice",
     DEC_BY_AGENT),

    ("K03", "a right name written plain that the book never writes as code is still read as an id",
     [(DEC, "reason: daily emails were seen as noise in the first trial",
       "reason: daily emails were seen as noise in the first trial; only people with projct.write get them")]),
    ("K69", "the state table names the from-state by its label after 'on' ('on an open task')",
     lock_on_complete("task.s.open", how="task.complete, on an open task")),
    ("K55", "an archive cell says n/a while an archived state is entered by an action that is not a delete",
     [(T + "00-about.md", "| task.s.done | Done |",
       "| task.s.archived | Archived | hidden from the board | `archived = true` | task.complete | n/a: final | yes | "
       "app:server/tasks.py \"True\" |\n| task.s.done | Done |")]),
    ("K03", "a link says to unknown and names no question",
     [(LABEL, SOURCE_ROW, "| n/a: not known | n/a: not known | n/a: not known |")]),
    ("K03", "an action page names a hard part id (hp.) that only a decision page may name",
     [(P + "archive.md", ARCHIVE_TOUCHES, "touches: [task.l.project, label.l.scope-project, hp.ghost-part]")]),
    ("K42", "a live page copies a sentence of a live rule, while a removed rule sits on the same page (#211)",
     [REMOVED_RULE, ("part-0-front/overview.md", "## The main flow",
                     "When a project is archived, the system shall cancel the reminder of every task in it that still "
                     "waits for one, so no reminder email goes out.\n\n## The main flow")]),
    ("K42", "a decision page copies a sentence from an action page (only decision to decision is allowed)",
     [(DEC, "## 3. Why\n", "## 3. Why\nWhen a project is archived, the system shall cancel the reminder of every task in it that still waits for one, so no reminder email goes out.\n")]),
    ("K05", "a thing's fields table has a column in place of 'personal'; the check reports the header and never crashes",
     [("part-2-labels/label/00-about.md", "| id | name | stored as | type | required | personal | holds ids of |",
       "| id | name | stored as | type | required | unique | holds ids of |")]),
    ("K05", "the proofs page says 'proves (row ids)'; the column is 'proves' everywhere",
     [("proofs.md", "| id | proves | setup |", "| id | proves (row ids) | setup |")]),
    ("K03", "a proof on the proofs page proves a rule no page defines",
     [("proofs.md", "| proof.remind-once | task.remind.r.send-once |", "| proof.remind-once | task.remind.r.no-such-rule |")]),
    ("INV1", "the inventory gives only a false start, and the page keeps its own start without dropping the false one",
     [FALSE_START]),
    ("INV1", "not_started_from gives no reason",
     [FALSE_START, (T + "complete.md", "started_from: [screen.task-board.mark-done]\n",
                    "started_from: [screen.task-board.mark-done]\nnot_started_from:\n  - screen.project-list.archive\n")]),
    ("INV1", "not_started_from names a ref the inventory row does not have",
     [(T + "complete.md", "started_from: [screen.task-board.mark-done]\n",
       "started_from: [screen.task-board.mark-done]\nnot_started_from:\n  - screen.ghost.button: never here\n")]),
    ("K12", "two actions with one verb share a started_from",
     TASK_VERBS + [(T + "remind.md", "started_from: [send-reminders]", "started_from: [send-reminders, screen.task-board.mark-done]")]),
    ("K13", "started_by names something that is not an action",
     [NO_REMIND_START, (T + "remind.md", "started_from: [send-reminders]\n", "started_from: [send-reminders]\nstarted_by: [task.f.done]\n")]),
    ("K14", "a control names one action twice",
     [("screens/index.md", "| Mark done | each task card | task.complete |", "| Mark done | each task card | task.complete or task.complete |")]),
    ("F2", "a history row copies a personal field; its conflict row names it, but the question is not open",
     [(P + "00-about.md", "who: privacy owner\nstatus: open", "who: privacy owner\nstatus: answered")]),
    ("F2", "a question blocks the history row, but no conflict row on the page names the question",
     [(P + "00-about.md", OWNER_CONFLICT, "")]),
    ("INV3", "one target of a multi-target path has no link row",
     [("INVENTORY", "json_id_paths", {"holder": "label", "path": "scope.owner_id", "points_to": "project|task|label", "source": "x:1 \"y\""})]),
    ("INV3", "an unknown target with no link row that stores the key",
     [("INVENTORY", "json_id_paths", {"holder": "label", "path": "scope.lost_id", "points_to": "unknown", "source": "x:1 \"y\""})]),
    ("INV3", "a path that is not marked own_handle is not skipped",
     [("INVENTORY", "json_id_paths", {"holder": "label", "path": "scope.key", "points_to": "label", "source": "x:1 \"y\""})]),
    ("K44", "with no inventory, a started_from that looks like a book id is defined nowhere",
     [NO_INVENTORY, (T + "remind.md", "started_from: [send-reminders]", "started_from: [timer.ghost-run]")]),
    ("K08", "a live part-way row names a removed rule",
     [(T + "complete.md", CANCEL_RULE, CANCEL_RULE.replace("status: today", "status: removed"))]),
    ("K24", "a source cites a page of the book itself",
     [(T + "create.md", 'app:server/tasks.py "project is archived"', 'app:../sample-book/README.md "This is a made-up sample book"')]),
    ("K24", "a quote in prose, not in a source cell, is not in its file",
     [("part-0-front/overview.md", "## What it is not",
       'The code says so: app:server/labels.py "a sentence that is not there".\n\n## What it is not')]),
    ("K24", "a source still has a line number (the shape before upgrade_book.py)",
     [(T + "create.md", 'app:server/tasks.py "project is archived"', 'app:server/tasks.py:3 "project is archived"')]),
    ("F2", "a history record that is the thing's own row keeps a personal field its writer writes",
     [(T + "00-about.md", TASK_HISTORY, "| the task row itself, with a type from kind.task-event |")]),
    ("F2", "a history row's record text names a personal field",
     [(T + "00-about.md", TASK_HISTORY, "| one task history row, of a type from kind.task-event, with task.f.assignee-email |")]),
    ("F2", "a ripple row writes an audit row that keeps a personal field",
     [(T + "create.md", "| an archived project refuses the new task |",
       "| an archived project refuses the new task; an audit row keeps task.f.assignee-email |")]),
    ("K47", "a PM answer row answers a question the book does not have",
     [(ANSWERS_FILE, "| q.archive-while-sending |", "| q.archive-while-mailing |")]),
    ("K47", "the pm: quote is on the row, but not in its answer cell",
     [(P + "archive.md", 'pm:answers.md "yes, one email may still go"', 'pm:answers.md "Priya (product manager)"')]),
    ("K47", "a request file with no who: in its front matter",
     [(REQUEST_FILE, "who: Priya (product manager)\n", "")]),
    ("K47", "a pm: source, and the README alias table has no pm row",
     [("README.md", "| pm | ../sample-src/pm |\n", "")]),
    ("K48", "a ripple row is today, and its only source is a PM answer",
     [(P + "archive.md", "| today | see project.archive.r.tasks-stay |", '| today | pm:answers.md "yes, one email may still go" |')]),
    ("K51", "a ripple row is decided, and names an open one-way door",
     [(P + "archive.md", ARCHIVE_RIPPLE,
       "| keep | each task keeps its project; see q.project-history-personal | project.archive.r.tasks-stay | decided |")]),
    ("INV1", "a page marked ours: no-code-yet, but the inventory has the action with a start, and the page names another",
     [REMIND_NO_CODE, (T + "remind.md", "started_from: [send-reminders]", "started_from: [ghost-job]")]),
    ("INV1", "no started_from, no actor starts it, and started_by names something that is not an action",
     [NO_REMIND_START, (T + "remind.md", "started_from: [send-reminders]\n", "started_from: []\nstarted_by: [task.f.done]\n")]),
    ("K05", "a change note's bug key is not a bug id",
     [(CHANGE_NOTE, "removed: []\n", "removed: []\nbug: the reminder bug\n")]),
    ("D1", "a one-way door answered by a decision an agent made alone",
     [DONE, (P + "archive.md", ARCHIVE_Q, "door: one-way\nlevel: edge\nwho: product owner\nstatus: answered"),
      (P + "archive.md", 'answer: yes, one email may still go (pm:answers.md "yes, one email may still go")',
       "answer: yes, one email may still go (decided in dec.2026-01-15.reminder-once)"),
      (DEC_PATH, "decided_by: product owner\n", "decided_by: agent (write-prd)\n")]),
    ("D1", "a one-way door answered by an agent's pick for a person (a delegated decision)",
     [DONE, (P + "archive.md", ARCHIVE_Q, "door: one-way\nlevel: edge\nwho: product owner\nstatus: answered"),
      (P + "archive.md", 'answer: yes, one email may still go (pm:answers.md "yes, one email may still go")',
       "answer: yes, one email may still go (decided in dec.2026-01-15.reminder-once)"),
      (DEC_PATH, "decided_by: product owner\n",
       "decided_by: product owner (delegated in chat 2026-01-15); step: recommended\n")]),

    # #864: a change note that has not been started at all (every added row still missing) is
    # not a defect -- CHANGE_NOTE itself is exactly that, in the clean book, and must stay
    # clean (FAULTS["K65"] above plants the half-applied version of it: 'added' falsely claims
    # an already-existing field alongside the two rows that really are still missing). This
    # second fault covers 'changed', which has no such not-started state -- it can only ever
    # name a row that already exists.
    ("K65", "a change note's changed list names a row that does not exist anywhere in the book",
     [(CHANGE_NOTE, "changed: [task.f.due-at]", "changed: [task.f.no-such-field]")]),

    # #924: a conventions page is read like any rule page: a rule with no example fails K22
    ("K22", "a conventions rule has no example",
     [CONV_PAGE, ("conventions/screens.md", "examples: [conv.screens.x.card-title]", "examples: []")]),
    # #902: one stored name (`name`) on 2 things with 2 types, and no conflict row
    ("K62", "a stored name is text on one thing and choice on another",
     [(L + "00-about.md", LABEL_NAME, LABEL_NAME.replace("| text |", "| choice |"))]),
    ("K62", "a stored name is personal on one thing and not on the other",
     [(L + "00-about.md", LABEL_NAME + " yes | no |", LABEL_NAME + " yes | yes |")]),
    # #919: a ripple row names the changed rule and not the decision
    ("K68", "a ripple row cites a rule the decision changes, and is not in its changes",
     [(DEC_PATH, "changes: [task.remind.r.send-once]", "changes: [task.remind.r.send-once, project.archive.r.tasks-stay]"),
      (P + "archive.md", "decision: none\nquestions: []\nexamples: [project.archive.x.tasks-stay]",
       "decision: dec.2026-01-15.reminder-once\nquestions: []\nexamples: [project.archive.x.tasks-stay]")]),

    # #866: task.create already writes several task.f.* fields (one stored thing, task); giving
    # it one more field that belongs to a DIFFERENT thing (project) means a half-finished run of
    # it could leave the task written and the project not, or the reverse -- exactly the case
    # the new part-done kind exists for. No other action in the clean book is touched, so this
    # also proves a single-stored-thing action (every other one) is correctly left alone.
    ("K26", "an action whose writes_fields reach a second stored thing needs the new part-done case too",
     [(T + "create.md",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, task.f.reminder-state]",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, "
       "task.f.reminder-state, project.f.status]")]),
    # #33: task.complete starts from a screen, writes task fields that task.remind and
    # task.create also write (a second writer), and calls outside the app (its outside case
    # names an example). A page like that which answers neither open-screen case is reported.
    ("K26", "a screen action whose record has another writer, and that calls outside, answers "
            "neither changed-while-open nor input-while-busy",
     [(T + "complete.md", CW_TASK, ""), (T + "complete.md", IB_TASK, "")]),
    ("K26", "a screen action that calls outside the app answers changed-while-open but not input-while-busy",
     [(P + "archive.md", IB_ARCHIVE, "")]),
    ("K72", "a screen that loads in pieces says nothing about a direct link or a cleared filter",
     [(SC,) + PIECES, BOARD_PAGES_Q]),
    ("K72", "a screen that loads in pieces names only the order, a direct link and a cleared filter: "
            "nothing on the loading sign once some cards are drawn, or on a page whose read fails",
     [(SC,) + PIECES, BOARD_PAGES_Q, (SC, PIECES[1] + "\n", PIECES[1] + "\n" + DIRECT_LINK + FILTER_CLEARED)]),
    ("K72", "a screen case names something that is not a rule, example, question or n/a: reason",
     [(SC, "| n/a: the board shows cards only, no count |", "| the open count |")]),
    ("K80", "a rule says what remembers the earlier value, and never how long it lasts",
     [NOTE_ONCE, note_remembers("the board panel's last shown task")]),
    ("K73", "a field's required cell names a value its mode field does not list",
     mode_values("none (none), due, sent")[:1] + [(T + "00-about.md", "| `due_at` | date | no |", "| `due_at` | date | when task.f.reminder-state = late |")]),
    ("K73", "a mode field lists no values in its type cell",
     mode_values()[1:]),
    ("K74", "a done/<part>.json gap row cites a retired id", RENAME_TO + [GAPS_OLD_DONE]),
    ("K74", "old_ids names a live id that no page defines",
     RENAME[:4] + [(L + "delete.md", "old_ids: []", "old_ids: [label.delete.r.untag -> label.delete.r.no-such-rule]")]),
    # #54: a read action never says which scope it reads in
    ("K26", "a read action with no scope case", list_page("")),
    # #99: a read from a paged, filtered list names only the caller scope
    ("K26", "a read from a paged, filtered list whose scope rule names only the caller scope",
     list_page() + PROJECT_PAGES),
    # #78: each case asked in one form only
    ("K26", "an action whose outside case is answered says same-time n/a",
     [(T + "complete.md", "| task.complete.k.same-time | same-time | q.done-while-sending |", SAME_TIME_NA)]),
    ("K26", "an action that writes 2 things answers part-done (a step refused) but not call-fails (a step throws)",
     [(T + "create.md",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, task.f.reminder-state]",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, "
       "task.f.reminder-state, project.f.status]"),
      (T + "create.md", "| task.create.k.same-time |", PART_DONE_TASK + "| task.create.k.same-time |")]),
]

def extra_rules(n, level=""):
    """n more rule blocks on task.remind (it holds 2 main rules), put in front of its first rule.
    A level of edge makes them edge rules."""
    out = ""
    for i in range(n):
        rid = f"task.remind.r.extra-{level or 'main'}-{i}"
        out += (f"#### {rid} · Extra rule {i}\n**When** the job runs, **the system shall** do one more thing.\n\n"
                f"```rule\nid: {rid}\nears: event\nuses: [task.f.reminder-state]\ncases: [outside]\n"
                f"states: [task.s.reminder-due]\n" + (f"level: {level}\n" if level else "") +
                "status: decided\ndecision: none\nquestions: []\nexamples: []\nproofs: []\n"
                "sources:\n  - app:server/reminders.py \"sent\"\n```\n\n")
    return [(T + "remind.md", "#### task.remind.r.send-once ·", out + "#### task.remind.r.send-once ·")]


# report checks that must list a planted case: (check id, what is planted, faults). The clean book lists none.
REPORT_FAULTS = [
    ("R48", "the code took out the Export button, and its control row still reads as live (#215)",
     [("INVENTORY-DEL", "screen_controls", "screen.task-board.export")]),
    ("R46", "the inventory has controls on a screen that has no screen row (#224)",
     [("INVENTORY", "screen_controls", {"id": "screen.history-pane.open", "label": "History", "calls": "openHistory",
                                        "source": "app:web/HistoryPane.tsx \"History\""})]),
    ("R45", "an open question holds an answer seen on a ticket, not saved yet (#225)",
     [(T + "remind.md", "options: [try again at the next run, a few times;",
       "seen: ticket TB-12 comment \"give up and mark it failed\"\noptions: [try again at the next run, a few times;")]),
    ("R44", "a keep row of a thing with a personal field names only the delete of the whole record (#217)",
     [PERSON_PAGE, PERSON_DELETE, ("part-1-work/project/00-about.md",
       "| project.keep.forever | Projects and their log rows are kept with no time limit. |",
       "| project.keep.forever | Projects and their log rows are kept until project.delete removes them. |"),
      ("NEW:part-1-work/project/delete.md", "---\nid: project.delete\nkind: action\nthing: project\nverb: delete\n"
       "title: Delete a project\nstatus: draft\nwrites_fields: []\n---\n\n# Delete a project\n", None)]),
    ("R42", "a not-written row names an id the inventory does not have (#220)",
     [("part-0-front/features.md", "| label.create | make labels |", "| label.make | make labels |")]),
    ("R43", "a change note moved to done names no row (#220)",
     [(CHANGE_NOTE, "added: [task.edit, task.edit.r.due-moves-reminder]\nchanged: [task.f.due-at]",
       "added: []\nchanged: []"),
      ("MOVE:" + CHANGE_NOTE, "changes/done/chg.2026-01-20.task-edit.md", None)]),
    ("R41", "a not-written row for code that nothing calls",
     [("part-0-front/features.md", "| comment | comments on tasks | not-written: the table exists in the code but no screen uses it yet |",
       "| comment | comments on tasks | not-written: no caller: the table exists in the code but no screen uses it yet |")]),
    ("R39", "an action with 11 main rules, one more than a ticket may reach", extra_rules(9)),
    ("R35", "an action page with no reads key", [(T + "remind.md", "reads: [project]\n", "")]),
    ("R36", "an important reader whose inputs are all changes",
     [(L + "delete.md", "reads: [task]\n", "reads: []\nstarted_by: [project.archive, task.remind]\n")]),
    ("R37", "a book with no journeys page", [NO_JOURNEYS]),
    ("R15", "a renamed rule: a link row on another page still names its old id", RENAME),
    ("R16", "a decision with an empty changes list", [(DEC, "changes: [task.remind.r.send-once]", "changes: []")]),
    ("R17", "a second decision changes a rule that still names the first decision", [DEC_TWO]),
    ("R18", "chosen is cut short of its option",
     [(DEC, "options: [one reminder; one reminder each day until done]\nchosen: one reminder\n",
       "options: [one reminder, then stop; one reminder each day until done]\nchosen: one reminder\n")]),
    ("R38", "two decisions of one day change the same row",
     [(DEC_TWO[0], DEC_TWO[1].replace("date: 2026-01-16", "date: 2026-01-15"), None)]),
    ("R19", "a delegated decision does not say which step picked the option",
     [(DEC, "decided_by: product owner\n", "decided_by: product owner (delegated in chat 2026-01-15)\n")]),
    ("R19", "a delegated decision names a step that is not on the list",
     [(DEC, "decided_by: product owner\n", "decided_by: product owner (delegated in chat 2026-01-15); step: gut feeling\n")]),
    ("R21", "a refusal rule whose only quote is a button on the screen",
     [(L + "delete.md", "remove it from the tags of every task that has it, then delete the label.",
       "refuse while any task has it."),
      (L + "delete.md", UNTAG_SOURCES, '  - app:web/LabelAdmin.tsx "Button onClick"')]),
    ("R30", "a ripple row that clears stored data is decided and nothing quotes code",
     [(L + "delete.md", "| label.delete.r.untag | today | see label.delete.r.untag |",
       "| label.delete.r.untag | decided | see label.delete.r.untag |"),
      (L + "delete.md", '  - app:server/labels.py "tags.label_id"\n  - app:server/labels.py "db.delete("',
       '  - pm:answers.md "the label leaves every task that had it"')]),
    ("R32", "a source quotes a data file's description field instead of a line that runs",
     [(T + "remind.md", 'app:server/reminders.py "sent"',
       'app:server/reminder_job.json "never a second one"')]),
    ("R34", "a source quotes a definition saved ahead of the deployed one",
     [(T + "remind.md", 'app:server/reminders.py "sent"',
       'app:server/reminder_job.json "store.mark_reminded"')]),
    ("R23", "an ours: no-code-yet page that INV1 skips is listed",
     [REMIND_NO_CODE, ("INVENTORY-DEL", "actions", "task.remind")]),
    ("R24", "a ripple row gives the link row's answer under another rule",
     [(P + "archive.md", "| project.archive.r.tasks-stay | today | see project.archive.r.tasks-stay |",
       "| project.archive.r.stop-reminders | today | see project.archive.r.tasks-stay |")]),
    ("R25", "a sweep action has no ripple row for a link into the thing it deletes",
     [("NEW:" + T + "retention-sweep.md", "---\nid: task.retention-sweep\nkind: action\nthing: task\nverb: domain\n"
       "title: Clean up old tasks\nstatus: draft\ntouches: []\n---\n\n# Clean up old tasks\n", None)]),
    ("R26", "a decided rule's title has a number its sentence does not",
     [(P + "archive.md", "· Archiving cancels waiting reminders", "· Archiving cancels 3 waiting reminders")]),
    ("R27", "the option a decision did not choose is still on a page of the thing it changes",
     [(T + "00-about.md", "gets one reminder email when that date comes.",
       "gets one reminder email when that date comes. It gets one reminder each day until done.")]),
    ("R29", "a screen row says match yes and names a decided rule that quotes no code",
     [(P + "archive.md", STOP_CODE, ""), (P + "archive.md", "| project.archive.r.stop-reminders | no |",
                                           "| project.archive.r.stop-reminders | yes |")]),
    ("R22", "a decided rule says a number that none of its quotes holds",
     [(T + "remind.md", "send one email to its person", "send one email to its person within 5 minutes")]),
]

# changes the checks must accept: (what changes, faults, report checks that must also stay 0)
PASSES = [
    ("#215: an open change note applies its rows in planned parts; the rows of the later part wait (K65)",
     [(CHANGE_NOTE, "added: [task.edit, task.edit.r.due-moves-reminder]",
       "added: [task.f.title, task.edit, task.edit.r.due-moves-reminder]\nlater: [task.edit, task.edit.r.due-moves-reminder]")],
     []),
    ("#212: a link points at a thing the book leaves out on purpose (a not-written row): K03 and INV3 both pass",
     [(T + "00-about.md", "| task.l.labels | label |",
       "| task.l.comments | comment | `comment_ids` | many | nothing | id only | n/a: comments are not written yet | "
       "n/a: comments are not written yet | n/a: comments are not written yet | n/a: comments are not written yet | "
       "app:server/tasks.py \"title\" |\n| task.l.labels | label |")], []),
    ("#212: an action that creates a task is named on its project's update row too (K12)",
     [("part-1-work/project/00-about.md",
       "| update | n/a: a project's name cannot be changed in this app | app:server/projects.py \"Projects: create and archive.\" |",
       "| update | task.create | app:web/TaskBoard.tsx \"Add task\" |")], []),
    ("#212: an action only an actor starts names no started_from; K13 and INV1 both pass",
     [(T + "remind.md", "started_from: [send-reminders]", "started_from: []")], []),
    ("#216: a decision page's table lists the rows it is about by id; it names them, it does not define them again (K02)",
     [(DEC_PATH, "## 3. Why\n", "## 3. Why\n| id | what changes |\n|---|---|\n| task.f.done | read once by the "
                                 "reminder job |\n\n")], []),
    ("#213: a question splits its options with ' | ', the shape a decision's options may take (K28)",
     [(T + "remind.md", "options: [try again at the next run, a few times; give up and mark the reminder failed; "
                        "keep it due forever (today, by accident)]",
       "options: [try again at the next run, a few times | give up and mark the reminder failed | "
       "keep it due forever (today, by accident)]")], []),
    ("#213: a ' | ' inside brackets does not pick the separator; the options still split on ';' (K28)",
     [(T + "remind.md", "keep it due forever (today, by accident)]", "keep it due forever (today | by accident)]")], []),
    ("#339: an option names a PR, 'as built in #12'; ' #' starts no comment in a block, so the list keeps all 3 (K28)",
     [(T + "remind.md", "try again at the next run, a few times;", "try again at the next run, as built in #12;")], []),
    ("#339: a chat app's option names a channel, 'post in #general', and the list keeps all its options (K28)",
     [(T + "remind.md", "give up and mark the reminder failed;", "post in #general and mark the reminder failed;")], []),
    ("#211: a removed rule keeps its old words, no example and a quote of gone code (K21, K22, K24)",
     [REMOVED_RULE], []),
    ("#211: a removed rule under the floor decision quotes no pm: source (K46)",
     [(REMOVED_RULE[0], REMOVED_RULE[1], REMOVED_RULE[2].replace("decision: none", "decision: dec.2026-01-20.pm-is-the-reference"))],
     []),
    ("#211: a live sentence that repeats a removed rule's sentence is not a copy (K42)",
     [REMOVED_RULE, COPIES_REMOVED], []),
    ("#290: a removed action, split into a new one, keeps its old start; it owes no verb row and no case rows, "
     "and its old start is no shared control (K12, K26)",
     [("NEW:" + T + "finish.md", REMOVED_FINISH, None),
      (T + "00-about.md", "| complete | task.complete | app:web/TaskBoard.tsx \"Mark done\" |",
       "| complete | task.complete | app:web/TaskBoard.tsx \"Mark done\" |\n"
       "| complete | task.finish | app:web/TaskBoard.tsx \"Mark done\" |")], []),
    ("#275: a section's table is followed by a table that only explains it (K05)",
     [(T + "00-about.md", "| none, due, sent or cancelled | app:server/tasks.py \"reminder_state\" |\n",
       "| none, due, sent or cancelled | app:server/tasks.py \"reminder_state\" |\n\nHow the reminder state reads on "
       "the board:\n\n| reminder state | the board shows |\n|---|---|\n| due | a bell |\n| sent | a grey bell |\n")], []),
    ("a proof row's test data holds the plain word unknown, a stored value, not an open point (K06)",
     [("proofs.md", "| \"task T1 is due at 09:00 and waits for its reminder\" |",
       "| task T1 is due at 09:00, its device is unknown, and it waits for its reminder |")], []),
    ("#275: a cell holds a word that only starts with 'unknown', like a mark or an id part (K06)",
     [(T + "00-about.md", "| where the reminder goes |",
       "| where the reminder goes; an import with no email writes the mark unknown-sender |")], []),
    ("#275: a thing's actions table goes on in a second table with the same header, under a ### heading (K12)",
     [(T + "00-about.md", "\n| complete | task.complete | app:web/TaskBoard.tsx \"Mark done\" |",
       "\n\n### Domain verbs\n\n| verb | action | source |\n|---|---|---|\n"
       "| complete | task.complete | app:web/TaskBoard.tsx \"Mark done\" |")], []),
    ("#290: the same removed action, with no row in its thing's actions table (K12)",
     [("NEW:" + T + "finish.md", REMOVED_FINISH, None)], []),
    ("#243: two pages share a short status tail after a semicolon (K42)",
     [("part-0-front/overview.md", "## The main flow",
       "Labels show beside each task title on the board; reminder email not built yet, waits on mail provider setup.\n\n## The main flow"),
      ("part-0-front/actors.md", "\n\n| id | name | type |", "\nProjects are listed in the side panel for every team "
       "member; reminder email not built yet, waits on mail provider setup.\n\n| id | name | type |")], []),
    ("K90: a where cell says the place and names the answered question that settled it",
     [(SC, "| Mark done | each task card |", "| Mark done | each task card, as q.archive-while-sending settled |")], []),
    ("K86: a feature's load names a target listed under its own '5. Targets'",
     [(GOALS, "| target.remind-on-time |", AT_ONCE_TARGET + "| target.remind-on-time |"),
      (FEATURE_TASKS, "| target.remind-on-time | reminders", "| target.tasks-at-once | a whole team works on one board |\n| target.remind-on-time | reminders"),
      (FEATURE_TASKS, TASKS_LOAD, "load: [target.tasks-at-once]\n")], []),
    ("K86: a feature's load and cost may each name a main question that asks the number",
     [(FEATURE_TASKS, TASKS_LOAD + "cost: [cost.email]", "load: [q.project-restore]\ncost: [q.project-restore]")], []),
    ("K85: a decision replaces an older one, and every live page cites only the newer one",
     [DEC_REPLACES, RULE_TO_NEW], ["R16", "R17", "R27"]),
    ("a request file quotes the words in a summary table too: the plain line with who: and date: still counts",
     [(REQUEST_FILE, "Archiving a project must stop its reminders.\n",
       "Archiving a project must stop its reminders.\n\n| # | what | said |\n|---|---|---|\n"
       "| 1 | archive | Archiving a project must stop its reminders. |\n")], []),
    ("K83: a screen's speed row names a target that its feature page names",
     [(GOALS, "| target.remind-on-time |", BOARD_TARGET + "| target.remind-on-time |"),
      ("part-1-work/feature-tasks.md", "| target.remind-on-time | reminders", "| target.board-one-read | the board is the page people open most |\n| target.remind-on-time | reminders"),
      ("screens/index.md", "| speed | n/a: one read returns every task of one project |", "| speed | target.board-one-read |")], []),
    ("K81: a target's number may have a decimal point and a unit with no space",
     [(GOALS, "| within 5 minutes |", "| within 4.5min |")], []),
    ("K81: a target whose number is not known yet says unknown and names the question that asks it",
     [(GOALS, "| within 5 minutes |", "| unknown (q.project-restore) |")], []),
    ("K80: an only-on-change rule names what remembers the old value and how long it lasts",
     [NOTE_ONCE, note_remembers("task.f.reminder-state, stored on the task, until the task is deleted")], []),
    ("K69 fixed: the lock example refuses Mark done on a task already done, not on the open task Mark done leaves",
     lock_on_complete("task.s.done"), []),
    ("K69: a refusal that is not a lock rule (case outside) in the from-state is not two answers",
     lock_on_complete("task.s.open", case="outside"), []),
    ("#33: a screen action whose outside case is n/a is not asked input-while-busy",
     [(T + "complete.md", "| task.complete.k.outside | outside | task.complete.x.reminder-cancelled |",
       "| task.complete.k.outside | outside | n/a: nothing leaves the app |"), (T + "complete.md", IB_TASK, "")], []),
    ("a history row copies a personal field because a person decided it must (F2's third road; R31 lists it)",
     DEC_ALLOWS_PERSONAL, []),
    ("the inventory gives an action only a false start; the page drops it with a reason (not_started_from)",
     [FALSE_START, DROP_FALSE_START], []),
    ("a decision page names the slice id, hp., q., case and history ids from the slice work folder", [DEC_SLICE_IDS], []),
    ("2 decision pages share a sentence (each decision stands alone)", [DEC_TWO], []),
    ("a control calls one of 2 actions by state ('a or b')",
     [("screens/index.md", "| Mark done | each task card | task.complete |", "| Mark done | each task card | task.complete or task.remind |")], []),
    ("a control runs 2 actions ('a, b')",
     [("screens/index.md", "| Mark done | each task card | task.complete |", "| Mark done | each task card | task.complete, task.remind |")], []),
    ("2 actions with one standard verb, each started from its own place", TASK_VERBS, []),
    ("an action started by another action (started_by)",
     [NO_REMIND_START, (T + "remind.md", "started_from: [send-reminders]\n", "started_from: [send-reminders]\nstarted_by: [task.complete]\n")], []),
    ("an action whose started_from is the automation of another action (inventory)",
     [NO_REMIND_START, ("INVENTORY-SET", "actions", ("task.complete", "automation", "send-reminders"))], []),
    ("inventory kind values with underscores match dashed kind ids",
     [("INVENTORY", "kinds", {"list": "task_event", "value": "done", "source": "x:1 \"y\""})], ["R11"]),
    # a real book had "(fe:data/landing.ts, "a failure here ...")" in prose: a file and a quote with a
    # comma between them is a note, not a source, so K24 does not open a file named "landing.ts,"
    ("prose that names a file, a comma, then a quote (not a source)",
     [("part-0-front/overview.md", "## What it is not",
       'The code says so (app:server/nothing.py, "words no file holds").\n\n## What it is not')], []),
    # journeys.md goes too: its steps run task.remind, and a step that names a removed page fails J1
    ("a removed action page that nothing starts (K13 skips it)",
     [NO_REMIND_START, (T + "remind.md", "status: draft\nold_ids", "status: removed\nold_ids"), NO_JOURNEYS], []),
    # #42: INV1 skips a removed page as K13 does; its starts are gone from the code, so it names none
    ("a removed action page with no started_from (INV1 skips it, as K13 does)",
     [NO_REMIND_START, (T + "remind.md", "started_from: [send-reminders]", "started_from: []"),
      (T + "remind.md", "status: draft\nold_ids", "status: removed\nold_ids"), NO_JOURNEYS], []),
    ("#54: a read action names the scope it reads in", list_page(), []),
    ("#99: a read from a paged, filtered list names the filters it follows and how much it reads",
     list_page() + PROJECT_PAGES + [LIST_NARROWING], []),
    ("#68: a rename names its live id, and the gap rows cite the live id", RENAME_TO + [GAPS_LIVE], []),
    ("#61: a mode field lists every value, and marks the one that picks no field", mode_values("none (none), due, sent"), []),
    ("#55, #98: a screen that loads in pieces says what a direct link opens, what a cleared filter brings back, "
     "what the loading sign does once some cards are drawn, and what a page shows when its read fails",
     [(SC,) + PIECES, BOARD_PAGES_Q, (SC, PIECES[1] + "\n", PIECES[1] + "\n" + DIRECT_LINK + FILTER_CLEARED
                                       + PARTLY_LOADED + PIECE_FAILS)], []),
    ("#78: an action that writes 2 things answers part-done and call-fails",
     [(T + "create.md",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, task.f.reminder-state]",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, "
       "task.f.reminder-state, project.f.status]"),
      (T + "create.md", "| task.create.k.same-time |", PART_DONE_TASK + CALL_FAILS_TASK + "| task.create.k.same-time |")], []),
    ("a rule with status removed that no live row names",
     [(T + "remind.md", "status: unknown\ndecision: none", "status: removed\ndecision: none")], []),
    ("a renamed rule: a link row on another page still names its old id (R15 lists it)", RENAME, []),
    ("an email address in an example and a .md file name in a decision are not ids",
     [(L + "delete.md", "  - tasks T1 and T2 carry the label Urgent", "  - tasks T1 and T2 carry the label Urgent; ann@acme.com owns T1"),
      (DEC, "reason: daily emails were seen as noise in the first trial",
       "reason: daily emails were seen as noise in the first trial; see understanding-reminders.md")], []),
    ("a history row names a decision beside its copied fields",
     [(T + "00-about.md", "| task.f.title | yes: the row keeps", "| task.f.title (dec.2026-01-15.reminder-once) | yes: the row keeps")], []),
    ("a book with no journeys page: J1 to J4 find nothing, so an old book does not fail (R37 lists it)",
     [NO_JOURNEYS], []),
    ("K84: a person's decision on a one-way door passes",
     [(DEC, "door: two-way\ndecided_by: product owner\n", "door: one-way\ndecided_by: Priya (product manager)\n")], ["K84"]),
    ("K84: an agent's pick for a person on a two-way door passes",
     [(DEC, "decided_by: product owner\n", "decided_by: product owner (delegated in chat 2026-01-15); step: recommended\n")],
     ["K84"]),
    ("R38: two decisions on one row on different days are not listed", [DEC_TWO], ["R38"]),
    ("a delegated decision names the step that picked it",
     [(DEC, "decided_by: product owner\n", "decided_by: product owner (delegated in chat 2026-01-15); step: recommended\n")], ["R19"]),
    ("options split on ' | ' when an option holds ';', and a note in brackets does not split",
     [(DEC, "options: [one reminder; one reminder each day until done]\nchosen: one reminder\n",
       "options: [one reminder; never two | one reminder each day until done (recommended; ours)]\n"
       "chosen: one reminder; never two\n")], ["R18"]),
    # #213: ' | ' and ';' both outside brackets: the cell reads both ways (md.option_readings), and a check asks
    # whether any reading holds. Here it is a ';' list, and the ' | ' sits inside an option
    ("a ';' list whose option holds ' | ': the chosen option is one whole option (R18)",
     [(DEC, "options: [one reminder; one reminder each day until done]\n",
       "options: [one reminder; one reminder each day | each week until done]\n")], ["R18"]),
    ("a ';' list whose option holds ' | ': the recommended option is still marked (K49)",
     [(P + "00-about.md", "options: [keep the name (today); keep only the owner's id (recommended)]",
       "options: [keep only the owner's id (recommended); keep the name | the email (today)]"),
      (P + "00-about.md", "default_if_no_answer: keep the name (today)\n",
       "default_if_no_answer: keep the name | the email (today)\n")], []),
    ("a one-way door names its recommended option with a 'recommended:' key",
     [(P + "00-about.md", "keep only the owner's id (recommended)]\n",
       "keep only the owner's id]\nrecommended: keep only the owner's id\n")], []),
    ("a floor decision with 'reference:' and no changes (its rules carry it)", [], ["R16"]),
    ("INV1 skips an ours: no-code-yet page the inventory does not have (R23 lists it)",
     [REMIND_NO_CODE, ("INVENTORY-DEL", "actions", "task.remind"),
      (T + "remind.md", "started_from: [send-reminders]", "started_from: [a-start-the-code-lacks]")], []),
    ("INV1 skips an ours: no-code-yet page whose inventory row lists no start",
     [REMIND_NO_CODE, ("INVENTORY-SET", "actions", ("task.remind", "started_from", [])),
      (T + "remind.md", "started_from: [send-reminders]", "started_from: [a-start-the-code-lacks]")], []),
    ("a change note that fixes a book bug names it (bug: bug.<slug>)",
     [(CHANGE_NOTE, "removed: []\n", "removed: []\nbug: bug.reminder-sent-twice\n")], []),
    ("a right written as code somewhere (`project.write`) and a .json file name, both written plain in a decision, are not ids",
     [(DEC, "reason: daily emails were seen as noise in the first trial",
       "reason: daily emails were seen as noise in the first trial; only people with project.write get them "
       "(see inventory.json)")], []),
    ("INV1 accepts an action that only another action starts (started_by)",
     [(T + "remind.md", "started_from: [send-reminders]\n", "started_from: []\nstarted_by: [task.complete]\n")], []),
    # #919: a keep row restates a changed rule and names the decision that changed it
    ("a keep row names a rule a decision changes, and names that decision too",
     [(T + "00-about.md", TASK_KEEP,
       TASK_KEEP + " A task gets one reminder; see task.remind.r.send-once (dec.2026-01-15.reminder-once).")], []),
    ("a keep row names a rule a decision changes, and is in that decision's changes",
     [(T + "00-about.md", TASK_KEEP, TASK_KEEP + " A task gets one reminder; see task.remind.r.send-once."),
      (DEC_PATH, "changes: [task.remind.r.send-once]", "changes: [task.remind.r.send-once, task.keep.with-project]")], []),
    # #924: a conventions page with one rule that holds on every screen (K32 lets it hold rules)
    ("a conventions page holds a rule that holds on every screen", [CONV_PAGE], []),
    # #902: one stored name with 2 types, and a conflict row on the page says why
    ("a stored name differs in type on 2 things, and a conflict row names the field",
     [(L + "00-about.md", LABEL_NAME, LABEL_NAME.replace("| text |", "| choice |")),
      (L + "00-about.md", "## 13. Conflicts\nNone: the sources agree.",
       "## 13. Conflicts\n| id | source a says | source b says | question | source |\n|---|---|---|---|---|\n"
       "| label.conflict.name-type | label.f.name is a choice from a fixed list | project.f.name is free text | "
       "q.label-source | app:server/labels.py \"name\" |")], []),
]


# #107: how a record a screen names opens. It has its own row, so a book that never says it is caught; K72 is not
# made stricter (README, "Changing a skill").
OPENS_BOARD = "| screen.task-board.k.how-records-open | how-records-open | n/a: a card shows the task itself, and names no other record |"
FAULTS["K87"] = [(SC, OPENS_BOARD + "\n", "")]
EXTRA_FAULTS.append(("K72", "a how-records-open row names something that is not a rule, example, question or n/a: reason",
                     [(SC, OPENS_BOARD, "| screen.task-board.k.how-records-open | how-records-open | a link |")]))

# #158, #182: a book with a reference product. Each sample rule, screen and control quotes only code, so K89 lists
# them all here. test_reference_book marks them first, then looks at one change at a time. K89 was K88. It took a new
# id when it got stricter, so an app's copy lists it as a warning (README, "Changing a skill").
FLOOR = [("README.md", "| pm | ../sample-src/pm |\n", "| pm | ../sample-src/pm |\n| mk | ../sample-src/pm |\n"),
         ("decisions/dec.2026-01-20.pm-is-the-reference.md", "reference: [pm]", "reference: [pm, mk]")]
FAULTS["K89"] = FLOOR
# A where cell that names an answered question says no place, in any book.
ANSWERED_Q = "q.archive-while-sending"
FAULTS["K90"] = [(SC, "| Mark done | each task card |", f"| Mark done | {ANSWERED_Q} |")]
EXTRA_FAULTS += [
    ("K90", "a screen's where cell names an answered question",
     [(SC, "| Task board | one project's page |", f"| Task board | {ANSWERED_Q} |")]),
    ("K90", "a where cell says ours, and then only an answered question",
     [(SC, "| Mark done | each task card |", f"| Mark done | ours: {ANSWERED_Q} |")]),
    ("K90", "a where cell names 2 answered questions and no place",
     [(SC, "| Mark done | each task card |", f"| Mark done | {ANSWERED_Q}, {ANSWERED_Q} |")]),
]
# #265: three case kinds CASES.md adds, each asked from facts of the page. K96 is a new id, so an app's copy
# lists it as a warning (README, "Changing a skill").
FAULTS["K96"] = [(L + "delete.md", "| label.delete.k.confirm-first | confirm-first | n/a: Delete asks nothing first; "
                                   "it deletes at once (label.delete.t.no-warning) |\n", "")]
EXTRA_FAULTS += [
    ("K96", "an action writes a number field and does not say its lowest and highest values (numeric-range)",
     [(T + "00-about.md", "| task.f.title | title | `title` | text |", "| task.f.title | title | `title` | number |")]),
    ("K96", "a copy action does not say which copied ids point at the original (copied-ids)",
     [(P + "create.md", "verb: create", "verb: copy")]),
]
# #283: no check judges two writers of one field. A rule's `uses` says a field is read, not that the value written
# is checked, so a check could not tell a refusal on "already done" from a check of the value. A create writes
# task.f.done too (the code writes done: False), and can never be "already done": nothing blocks.
PASSES.append(("#283: one writer of a field refuses on the record's state, and another writer has no such rule",
               [(T + "create.md", "writes_fields: [task.f.title,", "writes_fields: [task.f.done, task.f.title,"),
                (T + "complete.md", "## 3. Examples\n",
                 "#### task.complete.r.already-done · A done task is not marked done again\n**If** the task is already "
                 "done, **the system shall** refuse, and the card stays in the done column.\n\n```rule\n"
                 "id: task.complete.r.already-done\nears: unwanted\nuses: [task.f.done]\ncases: [in-progress]\n"
                 "states: []\nstatus: today\ndecision: none\nquestions: []\n"
                 "examples: [task.complete.x.reminder-cancelled, task.complete.x.already-done]\nsources:\n"
                 "  - app:server/tasks.py \"def complete_task\"\n```\n\n## 3. Examples\n\n```example\n"
                 "id: task.complete.x.already-done\nrules: [task.complete.r.already-done]\ncase: in-progress\nstates: []\n"
                 "given:\n  - task T1 is done\nwhen: Ana marks T1 done again\nthen:\n  - the call is refused\n"
                 "  - T1 stays in the done column\nproof: none\n```\n"),
                (T + "complete.md", "rules: [task.complete.r.cancel-reminder]",
                 "rules: [task.complete.r.cancel-reminder, task.complete.r.already-done]")], []))
# #297: a card title written as a bare label: its row only says the title again. K98 is a new id, so an app's
# copy lists it as a warning.
FAULTS["K98"] = [(L + "delete.md", "| Delete | the label also leaves every task, with no warning |",
                  "| Delete | Delete |")]
PASSES.append(("#297: a short screen text row that says what really happens (K98)",
               [(L + "delete.md", "| Delete | the label also leaves every task, with no warning |",
                 "| Delete | deletes immediately |")], []))
# #276: no check guesses from a rule's words that it keeps a value. "Notes the" and "row" sit in rules that keep
# nothing, or keep a value in a screen part, which the writer card names as a right holder.
PASSES += [
    ("#276: a rule that says 'the notes the member wrote' keeps nothing for later",
     [(T + "complete.md", "so its person gets no email about finished work.",
       "so its person gets no email about finished work, and the card still shows the notes the member wrote.")], []),
    ("#276: a rule remembers a value in a screen part, whose words name a row",
     [(T + "complete.md", "ears: event\nuses: [task.f.reminder-state]",
       "ears: event\nremembers: the highlighted row on the board, until the board reloads\nuses: [task.f.reminder-state]")],
     []),
]
# #215: the same gone control, kept the way templates/screens.md says
PASSES.append(("#215: a control the code took out keeps its row and id, marked gone (R48)",
               [("INVENTORY-DEL", "screen_controls", "screen.task-board.export"),
                ("screens/index.md", "| no action: the button is always off |",
                 "| no action: gone: the board no longer draws the Export button |")], ["R48"]))
# #288: a reviewer may find a screen case no kind of CASES.md asks yet; the writer keeps it on the screen (K72)
PASSES.append(("#288: a screen case row holds a kind CASES.md does not list yet (K72)",
               [(SC, OPENS_BOARD + "\n", OPENS_BOARD + "\n| screen.task-board.k.empty-board | empty-board | "
                 "n/a: a project with no task shows the empty column headings only |\n")], []))
# #314, #293: two case kinds CASES.md adds, each asked from facts of the page. K100 is a new id, so an app's copy
# lists it as a warning. A create of a thing that stores no link (project.create) is not asked lands-where: the clean
# book holds it.
FAULTS["K100"] = [(T + "create.md", "| task.create.k.lands-where | lands-where | task.create.r.lands-in-project |\n", "")]
EXTRA_FAULTS += [
    ("K100", "an action that edits a kind list does not say which action reads the settings it saves (read-when-run)",
     [(P + "archive.md", "edits_kinds: []", "edits_kinds: [kind.task-event]")]),
]
READ_WHEN_RUN = [(P + "archive.md", "edits_kinds: []", "edits_kinds: [kind.task-event]")]
PASSES += [
    ("#314: lands-where names an open question (the person may pick the folder, not decided yet)",
     [(T + "create.md", "| task.create.k.lands-where | lands-where | task.create.r.lands-in-project |",
       "| task.create.k.lands-where | lands-where | q.archive-while-sending |")], []),
    # valid shapes from other kinds of app: K100 reads only that the row is there, never its words
    ("#314: a game's new save sits in the one slot the game picks (lands-where n/a)",
     [(T + "create.md", "| task.create.k.lands-where | lands-where | task.create.r.lands-in-project |",
       "| task.create.k.lands-where | lands-where | n/a: a new save has one slot per player, and the game picks it |")], []),
    ("#314: a chatbot's new chat sits at the top, in no folder (lands-where names the rule that says so)",
     [(T + "create.md", "| task.create.k.lands-where | lands-where | task.create.r.lands-in-project |",
       "| task.create.k.lands-where | lands-where | task.create.r.project-active |")], []),
    ("#293: an action that edits a kind list names the rule of the action that runs each step (read-when-run)",
     READ_WHEN_RUN + [(P + "archive.md", "| project.archive.k.outside |",
                       "| project.archive.k.read-when-run | read-when-run | task.remind.r.send-once |\n"
                       "| project.archive.k.outside |")], []),
    ("#293: an enterprise flow's step setting that nothing reads asks a question (read-when-run)",
     READ_WHEN_RUN + [(P + "archive.md", "| project.archive.k.outside |",
                       "| project.archive.k.read-when-run | read-when-run | q.archive-while-sending |\n"
                       "| project.archive.k.outside |")], []),
    ("#293: a video app's playlist edit saves no setting a step reads (read-when-run n/a)",
     READ_WHEN_RUN + [(P + "archive.md", "| project.archive.k.outside |",
                       "| project.archive.k.read-when-run | read-when-run | n/a: the list holds only the order, "
                       "and the player reads the order |\n| project.archive.k.outside |")], []),
]
# #318: a create checked once, at once, after a 504, said nothing was made while the write still ran, and the retry
# made a copy. K106 asks lost-answer of a create started from a screen control. An action that is no create
# (task.complete, task.remind) is not asked: the clean book holds that shape. The sample's two creates name
# project.r.lost-answer-looks-again, which looks again for a set time before the person may try again.
TASK_LOST = "| task.create.k.lost-answer | lost-answer | project.r.lost-answer-looks-again |"
FAULTS["K106"] = [(T + "create.md", TASK_LOST + "\n", "")]
PASSES += [
    # valid shapes from other kinds of app: K106 reads only that the row is there, never its words
    ("#318: a chat app's new message names the rule or question that says how a lost send is checked (lost-answer)",
     [(T + "create.md", TASK_LOST, "| task.create.k.lost-answer | lost-answer | q.archive-while-sending |")], []),
]
# #265: what a dialog shows while its call runs and after it closes was never asked. K107 asks dialogs of every screen.
FAULTS["K107"] = [(SC, "| screen.label-admin.k.dialogs | dialogs | n/a: Delete deletes at once and opens no dialog |\n", "")]
PASSES.append(("#265: a video app's upload dialog names an open question for what it shows while the upload runs",
               [(SC, "| screen.label-admin.k.dialogs | dialogs | n/a: Delete deletes at once and opens no dialog |",
                 "| screen.label-admin.k.dialogs | dialogs | q.archive-while-sending |")], []))
# #154: a stored id that names one of 2 things (a parent that is a folder or the root) had a rule per side and none
# for which side, so each reader decided it its own way. K108 asks for one rule whose uses names every link that
# shares the stored path. The sample's label.l.scope-project and label.l.scope-task share `scope.owner_id`.
OWNER_USES = "uses: [label.l.scope-project, label.l.scope-task]"
FAULTS["K108"] = [(L + "00-about.md", OWNER_USES, "uses: [label.l.scope-project]")]
EXTRA_FAULTS.append(("K108", "the one rule that tells the two owners apart is removed",
                     [(L + "00-about.md", "id: label.r.owner-by-kind\nears: ubiquitous\n" + OWNER_USES + "\ncases: []\n"
                       "states: []\nlevel: edge\nstatus: today",
                       "id: label.r.owner-by-kind\nears: ubiquitous\n" + OWNER_USES + "\ncases: []\n"
                       "states: []\nlevel: edge\nstatus: removed")]))
PASSES.append(("#154: a chat app's message stores its channel and its author at 2 paths, so no rule is asked: only "
               "links that share one path need it (task.l.project and task.l.labels in the clean book); a rule that "
               "also uses the field passes",
               [(L + "00-about.md", OWNER_USES, "uses: [label.f.scope, label.l.scope-project, label.l.scope-task]")], []))
# A chat app's thread key holds 2 ids at once (`project:task`). Both are always there, so no reader tells which, and
# no rule is asked. The two cells name one field but are 2 paths: the words after the field differ.
TASK_LABELS = "| task.l.labels | label | `tags[].label_id` |"
THREAD_ROWS = ("| task.l.thread-project | project | `thread_key`, the part before the `:` | one | nothing | id only | "
               "n/a: projects are never deleted | keep project.archive.r.tasks-stay | n/a: projects are never merged | "
               "n/a: tasks are never copied | app:server/tasks.py \"db.get(\" |\n"
               "| task.l.thread-task | task | `thread_key`, the part after the `:` | one | nothing | id only | "
               "n/a: tasks are never deleted | n/a: tasks have no archive | n/a: tasks are never merged | "
               "n/a: tasks are never copied | app:server/tasks.py \"db.get(\" |\n")
ARCHIVE_RIPPLE = "| project.archive~task.l.project | task.l.project |"
PASSES.append(("#154: a chat app's thread key holds a project id and a task id at once, one before the `:` and one "
               "after, so no rule is asked: both ids are always there",
               [(T + "00-about.md", TASK_LABELS, THREAD_ROWS + TASK_LABELS),
                (P + "archive.md", "touches: [task.l.project,", "touches: [task.l.project, task.l.thread-project,"),
                (P + "archive.md", ARCHIVE_RIPPLE,
                 "| project.archive~task.l.thread-project | task.l.thread-project | keep | each task keeps the project in "
                 "its thread key | project.archive.r.tasks-stay | today | see project.archive.r.tasks-stay |\n"
                 + ARCHIVE_RIPPLE)], []))
# #294: the book has no key that marks a send to a person, so no check asks who-receives. The writer card and
# reviewer pass 5 ask it. The clean book holds the shape the old K100 listed: project.archive and task.complete
# answer their outside case (they stop a waiting reminder) and send no person anything, so they have no who-receives
# row. A chat app's panel drag, or a rule that says "nothing leaves the app", is the same shape.
# #294: the sample's who-receives answer is a one-way decision that a person made. K84 holds it to a person: the
# same decision picked by an agent is refused. (Before, the sample named a two-way decision about one reminder or
# daily ones, and an agent's own pick passed.)
EXTRA_FAULTS.append(("K84", "the decision of who receives a reminder is the agent's own pick",
                     [(DEC_TO_ASSIGNEE, "decided_by: product owner", "decided_by: agent (its own pick)")]))
# #284: no check counts a refusal's examples: the book has no key that says a call goes ahead, and a count listed
# nearly every refusal of a real book. The writer card and reviewer pass 7b ask for the example. The sample book's
# project.create.x.named and project.x.member-allowed show it.
MEMBER_ALLOWED = """
```example
id: project.x.member-allowed
rules: [project.r.who-may]
case: who-may
states: []
given:
  - Ana's role holds `project.write`
when: Ana archives project P1
then:
  - P1 is archived
  - read back: the project list shows P1 as archived
proof: none
```
"""
PASSES.append(("#284: a who-may rule with only the call it refuses is listed by no check",
               [(P + "00-about.md", MEMBER_ALLOWED, ""),
                (P + "00-about.md", "examples: [project.x.outsider-refused, project.x.member-allowed]",
                 "examples: [project.x.outsider-refused]")], []))
CODE_ONLY = 'app:server/tasks.py "Tasks live in one project."'

# #251: a rule sets a choice field to a value the field does not list, so every write with it is refused.
# The task gets a status field that allows only Open and Done, and Add a task sets it.
STATUS_FIELD = ("| task.f.status | status | `status` | choice: Open, Done | yes | no | n/a: not an id | "
                "whether the work is finished | app:server/tasks.py \"done\" |\n")
REMINDER_SET = "set its reminder state to due, so the reminder job picks it up."


def task_starts_at(value):
    return [(T + "00-about.md", "| task.f.reminder-state |", STATUS_FIELD + "| task.f.reminder-state |"),
            (T + "create.md", "task.f.labels, task.f.reminder-state]", "task.f.labels, task.f.reminder-state, task.f.status]"),
            (T + "create.md", "uses: [task.f.due-at, task.f.reminder-state]", "uses: [task.f.due-at, task.f.reminder-state, task.f.status]"),
            (T + "create.md", REMINDER_SET, "set its reminder state to due. A new task starts at status " + value + ".")]


FAULTS["K93"] = task_starts_at("Waiting")
EXTRA_FAULTS.append(("K93", "an example says a new task's status is a value the field does not list",
                     task_starts_at("Open") + [(T + "create.md", "  - the reminder state of T1 is due\n",
                                                 "  - the reminder state of T1 is due\n  - the status of T1 is Waiting\n")]))
PASSES.append(("K93: a rule and its example set the status to a value the field lists",
               task_starts_at("Open") + [(T + "create.md", "  - the reminder state of T1 is due\n",
                                          "  - the reminder state of T1 is due\n  - the status of T1 is Open\n")], []))


def rule_on_complete(slug, title, sentence, source=CODE_ONLY, status="today", questions="[]", more=""):
    """One whole rule and its example on the Mark done page."""
    rule = (f"#### task.complete.r.{slug} · {title}\n{sentence}\n\n"
            f"```rule\nid: task.complete.r.{slug}\nears: state\nuses: [task.f.done]\ncases: []\nstates: []\n"
            f"status: {status}\ndecision: none\nquestions: {questions}\n{more}examples: [task.complete.x.{slug}]\n"
            f"proofs: []\nsources:\n  - {source}\n```\n\n")
    example = (f"```example\nid: task.complete.x.{slug}\nrules: [task.complete.r.{slug}]\ngiven:\n  - a done task T1\n"
               f"when: Ana opens the task board\nthen:\n  - the board shows T1\n  - read back: the task board, opened again, shows T1\nproof: none\n```\n\n")
    return (T + "complete.md", "## 3. Examples\n\n", rule + "## 3. Examples\n\n" + example)


def said(words):
    return f"**While** a task is done, **the system shall** {words}."


def helps(text, name="help.md"):
    """A page of the reference product, and the source that quotes it."""
    return (f"NEW:../sample-src/pm/{name}", f"{text}\n", ""), f'mk:{name} "{text}"'


LAST_30, QUOTE_30 = helps("Done tasks stay for the last 30 days.")
LAST_30_WORD, QUOTE_30_WORD = helps("Done tasks stay for the last thirty days.")
MANY, QUOTE_MANY = helps("A board holds up to 1,000 cards.")
NO_NUMBER, QUOTE_NO_NUMBER = helps("Done tasks stay on the board for a while.")
MENU, QUOTE_MENU = helps("Mark done sits in the task's actions menu.")
REPORT_FAULTS += [
    ("R22", "a rule says 3 and its quote says 30",
     FLOOR + [LAST_30, rule_on_complete("keep", "Done tasks stay", said("keep it for the last 3 days"), QUOTE_30, status="decided")]),
    ("R26", "a title says 3 and its sentence says 30",
     FLOOR + [LAST_30, rule_on_complete("keep", "Done tasks stay 3 days", said("keep it for the last 30 days"), QUOTE_30, status="decided")]),
]
# #214: a no-code app keeps its pages where the reader does not read them, so the inventory gives Mark done
# no screen start. The reader says so in gaps.screens_not_read, and the book's own control row is the start.
PAGES_NOT_READ = ("INVENTORY-GAPS", "screens_not_read",
                  ["be:entities/e_interface/taskboard_4.json: a no-code app's pages are not read"])
NO_COMPLETE_START = [("INVENTORY-SET", "actions", ("task.complete", "started_from", [])),
                     ("INVENTORY-DEL", "screen_controls", "screen.task-board.mark-done")]
# the task board is the no-code page: the reader found nothing on it, so it did not read it
BOARD_NOT_READ = NO_COMPLETE_START + [PAGES_NOT_READ,
                                      ("INVENTORY-DEL", "screen_controls", "screen.task-board.add-task"),
                                      ("INVENTORY-DEL", "screen_controls", "screen.task-board.export")]
EXTRA_FAULTS += [
    ("INV1", "the reader read every screen, gives Mark done's action no start, and the page names the book's control",
     NO_COMPLETE_START),
    # a code app that also holds one no-code page: the reader read the task board (it found Add task there),
    # so its Mark done row must still match the code, whatever other page the reader did not read
    ("INV1", "one no-code page is not read, and the page's start is a control row on a screen the reader did read",
     NO_COMPLETE_START + [PAGES_NOT_READ]),
    ("INV1", "the reader did not read the screens, and the page names a start that is no control row of the book",
     BOARD_NOT_READ + [(T + "complete.md", "started_from: [screen.task-board.mark-done]",
                        "started_from: [screen.ghost.done]")]),
]
PASSES += [
    ("#214: the reader did not read a no-code app's pages, and the page's start is a control row of the book",
     BOARD_NOT_READ, ["R48"]),
    # another kind of app: a game's daily reward runs on a timer, not a screen. The reader gives that start,
    # so nothing leans on the book's controls, and R49 lists nothing
    ("#214: with the screens not read, an action a timer starts is not listed as started only by the book",
     [PAGES_NOT_READ], ["R49"]),
]
REPORT_FAULTS += [
    ("R49", "the reader did not read the screens, and Mark done's action starts only from the book's control row",
     BOARD_NOT_READ),
    ("R48", "one no-code page is not read, and a control row on a screen the reader did read is not in the code",
     NO_COMPLETE_START + [PAGES_NOT_READ]),
]
FIG_ROW = ("README.md", "| pm | ../sample-src/pm |\n", "| pm | ../sample-src/pm |\n| fig | ../sample-src/pm |\n")
FRAME = ("NEW:../sample-src/pm/f.md", "Filter\nKeep for 30 days\n", "")
FIG_ONLY = [("decisions/dec.2026-01-20.pm-is-the-reference.md", "reference: [pm]", "reference: [pm, fig]"),
            FIG_ROW]
MARK_DONE = 'app:web/TaskBoard.tsx "Mark done"'
MARK_DONE_OURS = "| Mark done | ours: each task card |"
FIGURE_ROW = (SC, "| n/a: the board shows cards only, no count |", "| task.complete.x.keep |")

def quote_holds(rule_words, quote_text):
    """A rule that says rule_words, on a reference page that says quote_text."""
    page, quote = helps(quote_text)
    return [page, rule_on_complete("keep", "Done tasks stay", said(rule_words), quote)]


# (what the book says, what changes after every sample row is marked, the ids K89 must list)
REFERENCE_CASES = [
    ("#158: 'has no filter', from a backend refusal", [rule_on_complete("no-filter", "A done task has no filter", said("offer no filter"))],
     ["task.complete.r.no-filter"]),
    ("#158: the same claim in other words", [rule_on_complete("lacks", "A done task lacks a filter", said("hide the filter")),
                                             rule_on_complete("no-drop", "A done task has no dropdown", said("offer no dropdown"))],
     ["task.complete.r.lacks", "task.complete.r.no-drop"]),
    ("a data check that quotes only code, with no mark, is not sorted yet",
     [rule_on_complete("columns", "A list that has no fields cannot be sent", said("refuse a task list that has no columns"))],
     ["task.complete.r.columns"]),
    ("a data check that says it is ours passes, whatever its words",
     [rule_on_complete("columns", "A list that has no fields cannot be sent", said("refuse a task list that has no columns"), more="ours: yes\n")], []),
    ("a figure row names an example, and the example's rule guesses from code", [
        rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days")), FIGURE_ROW], ["task.complete.r.keep"]),
    ("a second figure rule on one screen, which no row can name, guesses a number",
     [NO_NUMBER, rule_on_complete("second", "Done tasks stay", said("keep it for the last 30 days"), QUOTE_NO_NUMBER)], ["task.complete.r.second"]),
    ("a rule says one menu, from code", [rule_on_complete("in-menu", "Actions sit in one menu", said("put its actions in one actions menu"))],
     ["task.complete.r.in-menu"]),
    ("the rule says 3 and the quote says 30", [LAST_30, rule_on_complete("keep", "Done tasks stay", said("keep it for the last 3 days"), QUOTE_30)],
     ["task.complete.r.keep"]),
    ("the number is only in the code quote",
     [NO_NUMBER, ("NEW:../sample-src/keep.py","KEEP_DAYS = 30\n", ""),
      rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days"),
                       QUOTE_NO_NUMBER + '\n  - app:keep.py "KEEP_DAYS = 30"')], ["task.complete.r.keep"]),
    ("the quote holds the number", [LAST_30, rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days"), QUOTE_30)], []),
    ("the quote writes the number as a word", [LAST_30_WORD, rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days"), QUOTE_30_WORD)], []),
    ("the rule writes 1000 and the quote 1,000", [MANY, rule_on_complete("cap", "A board has a cap", said("stop at 1000 cards"), QUOTE_MANY)], []),
    ("a figure's 0 for an empty list is no guess", [NO_NUMBER, rule_on_complete("zero", "Empty shows 0", said("show 0 when none stay"), QUOTE_NO_NUMBER)], []),
    ("a number marked ours", [rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days"), more="ours: yes\n")], []),
    ("unknown, with its question", [rule_on_complete("no-filter", "A done task has no filter", said("offer no filter"),
                                                     status="unknown", questions="[q.done-while-sending]")], []),
    ("#182: the where cell of a control comes from code, and the book says nothing else",
     [(SC, MARK_DONE_OURS, "| Mark done | each task card |")], ["screen.task-board.mark-done"]),
    ("#182: the where cell of a screen comes from code", [(SC, "| Task board | ours: one project's page |", "| Task board | one project's page |")], ["screen.task-board"]),
    ("#182: a control quotes what the reference shows", [MENU, (SC, MARK_DONE_OURS, "| Mark done | the task's actions menu |"), (SC, MARK_DONE, MARK_DONE + " · " + QUOTE_MENU)], []),
    ("#182: a control waits on a question",
     [(SC, MARK_DONE_OURS, "| Mark done | q.done-while-sending |")], []),
    # a frame shows screens, not behaviour (SKILL.md), so it can back a control and never a rule
    ("a code quote plus a frame says 'offer no filter'",
     [FIG_ROW, FRAME, rule_on_complete("no-filter", "A done task has no filter", said("offer no filter"), CODE_ONLY + '\n  - fig:f.md "Filter"')],
     ["task.complete.r.no-filter"]),
    ("a number is held only by a frame",
     [FIG_ROW, FRAME, NO_NUMBER, rule_on_complete("keep", "Done tasks stay", said("keep it for the last 30 days"),
                                                  QUOTE_NO_NUMBER + '\n  - fig:f.md "Keep for 30 days"')], ["task.complete.r.keep"]),
    ("a frame shows where a control sits",
     [FIG_ROW, FRAME, (SC, MARK_DONE_OURS, "| Mark done | beside the filter |"), (SC, MARK_DONE, MARK_DONE + ' · fig:f.md "Filter"')], []),
    # a unit may touch a number, on either side
    ("a rule says 3d and the quote says 30 days", quote_holds("keep it for the last 3d", "Done tasks stay for the last 30 days."), ["task.complete.r.keep"]),
    ("a rule says 500ms and the quote says 100ms", quote_holds("open within 500ms", "A board opens within 100ms."), ["task.complete.r.keep"]),
    ("a rule says 3 and the quote says 3d", quote_holds("keep it for the last 3 days", "Done tasks stay for the last 3d."), []),
    ("a rule says 100ms and the quote says 100ms", quote_holds("open within 100ms", "A board opens within 100ms."), []),
    # a quote may write any number in words
    ("a rule says 50 and the quote says fifty", quote_holds("show 50 cards", "A board shows fifty cards."), []),
    ("a rule says 15 and the quote says fifteen", quote_holds("show 15 cards", "A board shows fifteen cards."), []),
    ("a rule says 100 and the quote says one hundred", quote_holds("show 100 cards", "A board shows one hundred cards."), []),
    ("a rule says 100 and the quote says a hundred", quote_holds("show 100 cards", "A board shows a hundred cards."), []),
    ("a rule says 205 and the quote says two hundred and five", quote_holds("show 205 cards", "A board shows two hundred and five cards."), []),
    ("a rule says 25 and the quote says twenty-five", quote_holds("show 25 cards", "A board shows twenty-five cards."), []),
    ("a rule says 2000 and the quote says two thousand", quote_holds("show 2000 cards", "A board shows two thousand cards."), []),
    ("a rule says 50 and the quote says fifteen", quote_holds("show 50 cards", "A board shows fifteen cards."), ["task.complete.r.keep"]),
    # a range is 2 numbers, and it does not add up
    ("a rule says 3 and the quote says two-three", quote_holds("keep it for the last 3 days", "Done tasks stay for two-three days."), []),
    ("a rule says 5 and the quote says two-three", quote_holds("keep it for the last 5 days", "Done tasks stay for two-three days."), ["task.complete.r.keep"]),
    # a number may be written short or with its scale, on either side
    ("a rule says 10k and the quote says 10,000", quote_holds("stop at 10k cards", "A board holds 10,000 cards."), []),
    ("a rule says 10,000 and the quote says 10k", quote_holds("stop at 10,000 cards", "A board holds 10k cards."), []),
    ("a rule says 10k and the quote says ten thousand", quote_holds("stop at 10k cards", "A board holds ten thousand cards."), []),
    ("a rule says 10,000 and the quote says 10 thousand", quote_holds("stop at 10,000 cards", "A board holds 10 thousand cards."), []),
    ("a rule says 5M and the quote says 5 million", quote_holds("stop at 5M cards", "A board holds 5 million cards."), []),
    ("a rule says 10k and the quote says 1,000", quote_holds("stop at 10k cards", "A board holds 1,000 cards."), ["task.complete.r.keep"]),
    # not a number at all
    ("letters that are no unit make no number", quote_holds("show the error page on a 5xx, ask for 2FA and go back to step 2a", "A board shows an error page."), []),
    ("a place in a line, a name and a code are no numbers",
     quote_holds("send the 3rd reminder through k8s", "A task gets reminders."), []),
]

# #222: the who-may rule names the owner field in uses, so it decides who may see a project. Add writes the
# project and has no rule naming that field: an edit (or add) with no rule for it can drop the people it reached.
WHO_MAY_OWNER = (P + "00-about.md", "id: project.r.who-may\nears: ubiquitous\nuses: []",
                 "id: project.r.who-may\nears: ubiquitous\nuses: [project.f.owner-name]")
FAULTS["K109"] = [WHO_MAY_OWNER]
PASSES.append(("#222: a mention list (a chat app's shape) decides who may see a record, and every writer has a rule "
               "naming it (K109)",
               [WHO_MAY_OWNER, (P + "create.md", "id: project.create.r.name-required\nears: unwanted\nuses: [project.f.name]",
                                "id: project.create.r.name-required\nears: unwanted\nuses: [project.f.name, project.f.owner-name]")],
               []))
# #247: a rule waits on the reminder state, and nothing that runs enters it: only a demo build sets it.
GATE_NO_SETTER = (T + "00-about.md", "| task.create, when the task has a due date |", "| a flag only the demo build sets |")
FAULTS["K110"] = [GATE_NO_SETTER]
EXTRA_FAULTS.append(("K110", "a refusal tells the person to finish the task first, and its rule uses an action "
                             "that is removed, so nothing offers it",
                     [("NEW:" + T + "finish.md", REMOVED_FINISH, None),
                      (T + "complete.md", "uses: [task.f.reminder-state]", "uses: [task.f.reminder-state, task.finish]")]))
PASSES.append(("#247: a state is entered by a screen control, as a game level a button unlocks (K110)",
               [(T + "00-about.md", "| task.create, when the task has a due date |",
                 "| screen.task-board.add-task, when the task has a due date |")], []))
REPORT_FAULTS += [
    ("R51", "a rule uses the due date, and no action writes it any more (#223)",
     [(T + "create.md", "writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at,",
       "writes_fields: [task.f.title, task.f.project, task.f.assignee-email,")]),
    ("R52", "on the PM-floor sample book, a scope row marked in quotes only code (#217)",
     [("part-1-work/feature-tasks.md", ' · pm:request-2026-01-10.md "A task can remind its person once when it is due."', "")]),
]


# #285: a thing nobody builds now is an out row whose reason starts "later: <when>". K111 reads only the cell's start.
FEATURES = "part-1-work/feature-tasks.md"
EXPORT_ROW = "| feat.tasks.scope.export | out | export the board | the button is there but always off |"
EXPORT_LATER = "| feat.tasks.scope.export | out | export the board | later: after feat.tasks.scope.reminders works |"
FAULTS["K111"] = [(FEATURES, EXPORT_ROW, "| feat.tasks.scope.export | out | export the board | later: |")]
EXTRA_FAULTS.append(("K111", "an in row says it is built later",
                     [(FEATURES, "| feat.tasks.scope.reminders | in | one reminder email per due task | people forget due dates |",
                       "| feat.tasks.scope.reminders | in | one reminder email per due task | later: phase 2 |")]))
REPORT_FAULTS.append(("R53", "the export row is out, built after reminders work (#285)", [(FEATURES, EXPORT_ROW, EXPORT_LATER)]))
PASSES += [
    ("#285: an out row says when it is built (K111)", [(FEATURES, EXPORT_ROW, EXPORT_LATER)], []),
    # a game: the level editor waits for season 2; a reason that only speaks of later, with no mark, is a plain reason
    ("#285: a game's level editor waits for season 2, and an out reason that says 'later' in its words is no mark (K111)",
     [(FEATURES, EXPORT_ROW, "| feat.tasks.scope.export | out | build your own levels | later: season 2 |"),
      ("part-2-labels/feature-labels.md", "| an import job makes them |", "| we may add it later, an import job makes them |")],
     []),
]

# #278: INV1 needs one of an action's inventory starts on its page. INV5 asks for every one: here the inventory
# also starts Archive from the task board's menu (a screen named after tasks), and the page names only the list.
SECOND_START = ("INVENTORY-SET", "actions", ("project.archive", "started_from",
                [{"ref": "screen.project-list.archive"}, {"ref": "screen.task-board.archive-project"}]))
FAULTS["INV5"] = [SECOND_START]
PASSES += [
    ("#278: the page names both starts the inventory gives (INV5)",
     [SECOND_START, (P + "archive.md", "started_from: [screen.project-list.archive]",
                     "started_from: [screen.project-list.archive, screen.task-board.archive-project]")], []),
    ("#278: the page drops the second start with a reason (INV5)",
     [SECOND_START, (P + "archive.md", "started_from: [screen.project-list.archive]",
                     "started_from: [screen.project-list.archive]\nnot_started_from:\n"
                     "  - screen.task-board.archive-project: the menu item only opens the project list, "
                     "\"goTo('/projects')\"")], []),
]


def mark_every_row_ours(book):
    """A sorted target book: each sample rule, screen and control says only our app has it."""
    for folder, _, names in os.walk(book):
        for name in names:
            if not name.endswith(".md"):
                continue
            p = os.path.join(folder, name)
            with open(p) as f:
                text = f.read()
            done = re.sub(r"(```rule\n(?:(?!```).*\n)*?status: (?:today|decided)\n)", r"\1ours: yes\n", text)
            if name == "index.md" and os.path.basename(folder) == "screens":
                done = re.sub(r'^(\| screen\.[^|]*\|[^|]*\| )([^|]*\|[^\n]*" \|)$', r"\1ours: \2", done, flags=re.M)
            if done != text:
                with open(p, "w") as f:
                    f.write(done)


# make-decisions keeps one pick's own quote, or "silent: <why>", under `reference:`. Neither is a floor: they do not make
# a PM-only book a target book, and a rule under such a decision need not quote an alias of that name (K46).
ONE_PICK = (DEC_PATH, "may_change_if: people often miss due dates", "may_change_if: people often miss due dates\nreference: {}")
ONE_PICK_VALUES = [("a pm: quote", 'pm:answers.md "yes, one email may still go"'),
                   ("silent:", "silent: what the reference does when two reminders go at once"),
                   ("the word silent", "silent"),
                   ("a docs quote", 'mk:help.md "A task gets reminders."')]


def test_reference_book():
    """K89 asks each row to say where it comes from, and reads no words. The first version read a word list and named rows."""
    errs = []
    for name, edits, want in [("a sorted book", [], [])] + REFERENCE_CASES:
        tmp, book, inv = copy_book()
        try:
            mark_every_row_ours(book)
            err = apply(name, book, inv, FLOOR + edits)
            if err:
                errs.append(err)
                continue
            build.build(book)
            res = check.run(book, inv)
            got = [i.split()[0] for i in res["K89"]["items"]]
            others = {k: v for k, v in blocking_counts(res).items() if v and k != "K89"}
            ok = got == want and not others
            print(f"K89   {'ok' if ok else 'WRONG'}   {name}")
            if not ok:
                errs.append(f"K89 on '{name}': wanted {want}, got {res['K89']['items'][:4]}; other checks fired: {others}")
        finally:
            shutil.rmtree(tmp)
    pm_only = [("a book whose only reference is the PM team has no reference product", []),
               ("a floor of frames only has no product behind its rules", FIG_ONLY)]
    pm_only += [(f"a PM-only book with one decision that holds {what} under reference:",
                 [(ONE_PICK[0], ONE_PICK[1], ONE_PICK[2].format(value))]) for what, value in ONE_PICK_VALUES]
    for name, faults in pm_only:
        counts, err = plant(name, faults, rebuild=True)
        fired = err or {k: v for k, v in counts.items() if v and check_is_blocking(k)}
        print(f"K89   {'ok' if not fired else 'WRONG'}   {name}")
        if fired:
            errs.append(f"K89 on '{name}': {fired}")
    # an answered question is no wait: K89 asks the row again, and K90 says to carry the answer in
    tmp, book, inv = copy_book()
    try:
        mark_every_row_ours(book)
        err = apply("answered", book, inv, FLOOR + [(SC, MARK_DONE_OURS, f"| Mark done | {ANSWERED_Q} |")])
        build.build(book)
        res = check.run(book, inv)
        got = {c: [i.split()[0] for i in res[c]["items"]] for c in ("K89", "K90") if c in res}
        want = ["screen.task-board.mark-done"]
        print(f"K89   {'ok' if not err and got == {'K89': want, 'K90': want} else 'WRONG'}   a control names an answered question")
        if err or got != {"K89": want, "K90": want}:
            errs.append(f"a control names an answered question: wanted K89 and K90 on {want}, got {got} {err or ''}")
    finally:
        shutil.rmtree(tmp)
    return errs


def test_number_reader():
    """Each number whole, with or without a unit, and written in digits or in words."""
    cases = [("last 3 days", ["3"]), ("last 3d", ["3"]), ("500ms", ["500"]), ("4.5min", ["4.5"]), ("1,000 cards", ["1000"]),
             ("10-20 rows", ["10", "20"]), ("50%", ["50"]), ("the 3rd and 21st", []), ("k8s and mp3", []), ("3f2a and 1a2b", []),
             ("ends at 3.", ["3"]),
             ("10k", ["10000"]), ("10K", ["10000"]), ("1.5k", ["1500"]), ("5M", ["5000000"]), ("5m", ["5"]), ("5MB", ["5"]), ("60fps", ["60"]),
             ("10 thousand", ["10000"]), ("2.5 million", ["2500000"]), ("5xx", []), ("step 2a", []), ("2FA and 3D", []), ("step 1.2a", []),
             ("8am", ["8"])]
    words = [("fifty cards", "50 cards"), ("Fifteen", "15"), ("one hundred", "100"), ("a hundred", "100"), ("twenty-five", "25"),
             ("two hundred and five", "205"), ("two thousand", "2000"), ("ninety nine", "99"), ("one or two", "1 or 2"),
             ("two-three days", "2-3 days"), ("one two three", "1 2 3"), ("ten twenty", "10 20"), ("twenty thirty", "20 30"),
             ("two hundred thousand", "200000"), ("two thousand and five", "2005"), ("two million three hundred thousand five", "2300005"),
             ("a task and one label", "a task and 1 label"), ("someone", "someone"), ("often", "often")]
    errs = [f"numbers_in({t!r}) gave {check.numbers_in(t)}, wanted {w}" for t, w in cases if check.numbers_in(t) != w]
    errs += [f"number_words_as_digits({t!r}) gave {check.number_words_as_digits(t)!r}, wanted {w!r}"
             for t, w in words if check.number_words_as_digits(t) != w]
    print(f"nums  {'ok' if not errs else 'WRONG'}   each number, whole")
    return errs


def copy_book():
    if not BUILT_FIX:  # built once, then copied: a build makes the same files in any folder
        built = os.path.join(tempfile.mkdtemp(), "fixtures")
        shutil.copytree(FIX, built)   # copy sample-src too, so the relative source alias still works
        build.build(os.path.join(built, "sample-book"))
        BUILT_FIX.append(built)
    tmp = tempfile.mkdtemp()
    dst = os.path.join(tmp, "fixtures")
    shutil.copytree(BUILT_FIX[0], dst)
    book = os.path.join(dst, "sample-book")
    with open(os.path.join(dst, "inventory.json")) as f:
        inv = json.load(f)
    return tmp, book, inv


BUILT_FIX = []


def blocking_counts(res):
    return {k: len(r["items"]) for k, r in res.items() if r["blocking"] and not r.get("skipped")}


def test_self_tests():
    errs = []
    for name in ("ids.py", "prose.py"):
        r = run_script([sys.executable, os.path.join(HERE, name)], capture_output=True, text=True)
        if r.returncode != 0:
            errs.append(f"{name} self test failed: {r.stdout[-300:]}{r.stderr[-300:]}")
    return errs


def test_templates():
    errs = []
    names = sorted(n for n in os.listdir(TEMPLATES) if n.endswith(".md")) if os.path.isdir(TEMPLATES) else []
    if not names:
        return [f"no templates in {TEMPLATES}"]
    for n in names:
        with open(os.path.join(TEMPLATES, n)) as f:
            t = f.read()
        fm = md.front_matter(t)
        if not fm or not all(fm.get(k) for k in ("id", "kind", "status")):
            errs.append(f"template {n}: front matter needs id, kind and status")
            continue
        bad = []
        shape_of_page(n, t, fm, fm["kind"], bad)
        errs += [f"template {b}" for b in bad]
        if fm["kind"] == "front":
            from parse import front_heading_gaps
            B = {"pages": {n: fm}, "files": {n: t}}
            errs += [f"template {b}" for b in front_heading_gaps(B)]
    return errs


def test_clean():
    tmp, book, inv = copy_book()
    try:
        res = check.run(book, inv)
        bad = {k: v for k, v in blocking_counts(res).items() if v}
        errs = [f"clean sample book fails {k} ({v}): {res[k]['items'][:3]}" for k, v in bad.items()]
        # accepted: a history row copies a personal field, and a conflict row with an open question names it.
        # F2 lets it pass, and R14 keeps it visible.
        if not any(i.startswith("project.history.log copies project.f.owner-name") for i in res["R14"]["items"]):
            errs.append(f"R14 does not list project.history.log copying project.f.owner-name: {res['R14']['items']}")
        skipped = [k for k, r in check.run(book, None, build_check=False).items() if r.get("skipped")]
        if sorted(skipped) != sorted([c for c, _ in check.INV_CHECKS] + [c for c, _ in check.INV_REPORTS]
                                     + [c for c, _ in check.DONE_CHECKS]):
            errs.append(f"without an inventory and --done these checks say skipped: {skipped}")
        # project keeps a personal field (owner name) with no time limit and no erase: R28 lists it
        if [i.split()[0] for i in res["R28"]["items"]] != ["project"]:
            errs.append(f"R28 should list only project: {res['R28']['items']}")
        # a rule that waits on a question is not confirmed: R20 lists it
        if not any(i.startswith("task.remind.r.mail-fails unknown") for i in res["R20"]["items"]):
            errs.append(f"R20 does not list task.remind.r.mail-fails: {res['R20']['items']}")
        # with --done: the open one-way door blocks; the door the PM answered in sample-src/pm/answers.md does not
        done = check.run(book, inv, build_check=False, done=True)
        d1 = done["D1"]["items"]
        if [i.split()[0] for i in d1] != ["q.project-history-personal"]:
            errs.append(f"with --done, D1 should list only q.project-history-personal: {d1}")
        if done["D2"]["items"] or done["D3"]["items"]:
            errs.append(f"with --done, D2 and D3 should be 0: {done['D2']['items']} {done['D3']['items']}")
        if done["D4"]["items"]:
            errs.append(f"with --done, D4 should be 0 on the sample book: {done['D4']['items']}")
        # an empty book (no thing pages, no action pages) is never done
        empty = tempfile.mkdtemp()
        try:
            with open(os.path.join(empty, "README.md"), "w") as f:
                f.write("# Empty book\n")
            d4 = check.run(empty, None, build_check=False, done=True, only={"D4"})["D4"]["items"]
            if len(d4) != 2:
                errs.append(f"with --done, D4 should list 2 items on an empty book: {d4}")
        finally:
            shutil.rmtree(empty)
        return errs, res
    finally:
        shutil.rmtree(tmp)


def apply(cid, book, inv, faults):
    """Make each change in the book or the inventory. Returns an error, or None."""
    for where, old, new in faults:
        if where in ("NO-INVENTORY", "DONE"):
            continue
        if where == "EMPTY-BOOK":
            # every part folder goes, so the book has no thing pages and no action pages left
            for name in os.listdir(book):
                if name.startswith("part-") and os.path.isdir(os.path.join(book, name)):
                    shutil.rmtree(os.path.join(book, name))
            continue
        if where.startswith("SPEC:"):
            # beside the book, in <book>-work/pm, where K61 looks for incoming specifications
            d = os.path.join(os.path.dirname(book.rstrip(os.sep)),
                             os.path.basename(book.rstrip(os.sep)) + "-work", "pm")
            os.makedirs(d, exist_ok=True)
            with open(os.path.join(d, where[5:]), "w") as f:
                f.write(old)
            continue
        if where.startswith("GAPS:"):
            # beside the book, in <book>-work/gaps, where scan-gaps keeps its rows
            p = os.path.join(os.path.dirname(book.rstrip(os.sep)),
                             os.path.basename(book.rstrip(os.sep)) + "-work", "gaps", where[5:])
            os.makedirs(os.path.dirname(p), exist_ok=True)
            with open(p, "w") as f:
                f.write(old)
            continue
        if where.startswith("MOVE:"):
            os.makedirs(os.path.dirname(os.path.join(book, old)), exist_ok=True)
            shutil.move(os.path.join(book, where[5:]), os.path.join(book, old))
            continue
        if where.startswith("DELETE:"):
            os.remove(os.path.join(book, where[7:]))
            continue
        if where.startswith("NEW:"):
            os.makedirs(os.path.dirname(os.path.join(book, where[4:])), exist_ok=True)
            with open(os.path.join(book, where[4:]), "w") as f:
                f.write(old)
            continue
        if where == "INVENTORY":
            inv.setdefault(old, []).append(new)
            continue
        if where == "INVENTORY-GAPS":
            inv.setdefault("gaps", {})[old] = new
            continue
        if where == "INVENTORY-DEL":
            inv[old] = [r for r in inv.get(old, []) if r.get("id") != new]
            continue
        if where == "INVENTORY-SET":
            rid, key, value = new
            rows = [r for r in inv.get(old, []) if r.get("id") == rid]
            if not rows:
                return f"{cid}: could not plant, no inventory {old} row {rid}"
            rows[0][key] = value
            continue
        p = os.path.join(book, where)
        with open(p) as f:
            t = f.read()
        if old not in t:
            return f"{cid}: could not plant, text not found in {where}: {old[:60]!r}"
        with open(p, "w") as f:
            f.write(t.replace(old, new, 1))
    return None


def plant(cid, faults, rebuild=False):
    tmp, book, inv = copy_book()
    try:
        err = apply(cid, book, inv, faults)
        if err:
            return None, err
        if rebuild:
            build.build(book)
        res = check.run(book, None if NO_INVENTORY in faults else inv, done=DONE in faults)
        return {k: len(r["items"]) for k, r in res.items() if not r.get("skipped")} if rebuild else blocking_counts(res), None
    finally:
        shutil.rmtree(tmp)


def test_passes():
    errs = []
    for name, faults, reports in PASSES:
        counts, err = plant(name, faults, rebuild=True)
        if err:
            errs.append(err)
            print(f"pass  NOT PLANTED   {name}")
            continue
        fired = sorted(k for k, v in counts.items() if v and (k in reports or check_is_blocking(k)))
        print(f"pass  {'ok' if not fired else 'FIRED ' + ', '.join(fired)}   {name}")
        if fired:
            errs.append(f"accepted change fired {fired}: {name}")
    return errs


def test_reports(clean):
    errs = []
    for cid, name, faults in REPORT_FAULTS:
        if clean[cid]["items"]:
            errs.append(f"clean sample book already lists {cid}: {clean[cid]['items'][:3]}")
        counts, err = plant(cid, faults, rebuild=True)
        if err:
            errs.append(err)
            print(f"{cid:5} NOT PLANTED   {name}")
            continue
        ok = counts.get(cid, 0) > 0
        print(f"{cid:5} {'listed' if ok else 'MISSED'}   {name}")
        if not ok:
            errs.append(f"{cid} did not list: {name}")
    return errs


# A read-only item that 2 others call, as the reader writes it: it has no page yet.
CALLED_READ = {"id": "task.overdue", "thing": "task", "verb": "read", "only_reads": True, "automation": "overdue-check",
               "automation_name": "Overdue check", "source": "app:server/reminders.py \"def overdue\"",
               "started_from": [{"kind": "automation", "ref": "send-reminders"}, {"kind": "automation", "ref": "project-digest"}]}


def test_called_reads():
    """#207: a called read-only item with no page is named and blocks nothing. One with a not-written reason or
    no known caller is not named. Once it has a page, K77 asks that page's empty-input case."""
    errs = []

    def run(faults):
        tmp, book, inv = copy_book()
        try:
            err = apply("called-read", book, inv, faults)
            if err:
                errs.append(err)
                return {}
            build.build(book)
            return check.run(book, inv)
        finally:
            shutil.rmtree(tmp)

    def expect(ok, what):
        print(f"R40   {'ok' if ok else 'WRONG'}   {what}")
        if not ok:
            errs.append(f"#207: {what}")

    add_row = ("INVENTORY", "actions", CALLED_READ)
    res = run([add_row])
    expect(res["R40"]["items"] == ["task.overdue"], "a called read-only item with no page is named")
    expect(not [k for k, v in blocking_counts(res).items() if v], "naming it blocks nothing")

    not_written = ("part-0-front/features.md", "| label.create | make labels |",
                   "| task.overdue | see overdue tasks | not-written: only a helper for reminders |\n| label.create | make labels |")
    expect(not run([add_row, not_written])["R40"]["items"], "one with a not-written reason is not named")
    no_caller = ("INVENTORY", "actions", dict(CALLED_READ, id="task.unused", started_from=[]))
    expect(not run([no_caller])["R40"]["items"], "one with no known caller is not named")

    with open(os.path.join(BOOK, T + "remind.md")) as f:
        page = f.read()
    page = page.replace("task.remind", "task.overdue").replace("verb: domain", "verb: read")
    page = re.sub(r"^\| task\.overdue\.k\.empty-input \|.*\n", "", page, flags=re.M)
    res = run([add_row, ("NEW:" + T + "overdue.md", page, None)])
    expect("task.overdue" not in res["R40"]["items"], "once it has a page it is not named")
    expect("task.overdue.k.empty-input missing" in res["K77"]["items"], "K77 asks the new page's empty-input case")

    no_table = {"automation": "blank-rule", "name": "Blank rule"}
    tmp, book, inv = copy_book()
    try:
        inv["gaps"] = {"called_reads_with_no_thing": [no_table]}
        items = check.run(book, inv)["R40"]["items"]
        expect(len(items) == 1 and "Blank rule" in items[0], "a called read-only item with no table to hold its row is named")
    finally:
        shutil.rmtree(tmp)
    return errs


def check_is_blocking(cid):
    return not cid.startswith("R")


def test_narrow():
    """The planted test for #756: a narrow run (--changed) must report the same result for a planted
    fault on the changed page as the whole-book run does, and must not report a fault that lives on a
    page the change never touches and nothing links to.

    K28 is planted on task/remind.md (the changed page); K02 is planted on label/00-about.md, a page
    with no id in common with task/remind.md either way (checked by hand: neither page names an id the
    other defines). A narrow run scoped to task/remind.md must still list K28 in full, and must drop K02.
    This fails on the code before #756, which has no `changed_pages` parameter on check.run at all."""
    tmp, book, inv = copy_book()
    try:
        err = apply("narrow", book, inv, FAULTS["K28"] + FAULTS["K02"])
        if err:
            return [err]
        full = check.run(book, inv, build_check=False)
        narrow = check.run(book, inv, build_check=False, changed_pages=["part-1-work/task/remind.md"])
        errs = []
        if not full["K28"]["items"]:
            errs.append("K28 fault was not planted (the full run lists nothing)")
        if not full["K02"]["items"]:
            errs.append("K02 fault was not planted (the full run lists nothing)")
        if sorted(narrow["K28"]["items"]) != sorted(full["K28"]["items"]):
            errs.append(f"narrow run does not match the full run for K28: "
                        f"narrow={narrow['K28']['items']} full={full['K28']['items']}")
        if narrow["K02"]["items"]:
            errs.append(f"narrow run reports K02 from an untouched page: {narrow['K02']['items']}")
        print(f"narrow {'ok' if not errs else 'FAILED'}   --changed task/remind.md keeps K28, drops K02 "
              "(an untouched, unlinked page)")
    finally:
        shutil.rmtree(tmp)
    # #219: a changed page that copies a sentence of a page the change never touched is still reported by K42
    tmp, book, inv = copy_book()
    try:
        err = apply("narrow K42", book, inv, FAULTS["K42"])
        if err:
            return errs + [err]
        narrow = check.run(book, inv, build_check=False, changed_pages=["part-0-front/overview.md"])
        ok = bool(narrow["K42"]["items"])
        print(f"narrow {'ok' if ok else 'FAILED'}   --changed overview.md: K42 lists its copy of an unchanged page")
        if not ok:
            errs.append("narrow run to overview.md does not list its K42 copy of an unchanged page")
        return errs
    finally:
        shutil.rmtree(tmp)


def test_show_every_blocking_item():
    """#219: a check that blocks prints every item, even without --full, so a CI log hides none of them.
    A report still prints one line."""
    import io
    items = [f"task.f.x{i} has a blank cell" for i in range(7)]
    res = {"K06": {"name": "n", "blocking": True, "items": items},
           "R99": {"name": "n", "blocking": False, "items": list(items)}}
    out = io.StringIO()
    check.show(res, stream=out)
    text = out.getvalue()
    errs = [f"show() hides blocking item {i!r}" for i in items if f"    {i}" not in text]
    if len(text.splitlines()) != 1 + len(items) + 1:
        errs.append(f"show() should print the K06 line, its 7 items, and one R99 line: {text!r}")
    print(f"show  {'ok' if not errs else 'FAILED'}   a blocking check prints all 7 items; a report prints one line")
    return errs


def test_answer_pages_never_call_an_answered_question_open():
    """#216: build.py wrote 'open: q.x' and 'Open question:' for every question a rule names, answered or not,
    so the answer pages said an answered question was open. They now say answered."""
    tmp, book, inv = copy_book()
    errs = []
    try:
        build.build(book)
        B = parse(book)
        done = [q for q, d in B["questions"].items() if d.get("status") == "answered"]
        for name in sorted(os.listdir(os.path.join(book, "answers"))):
            with open(os.path.join(book, "answers", name)) as f:
                text = f.read()
            for q in done:
                ask = B["questions"][q].get("ask", "")
                if re.search(r"open: [^.\n]*" + re.escape(q), text) or ("Open question: " + ask) in text \
                        or f"Not decided: [{q}]" in text:
                    errs.append(f"answers/{name} calls {q} open, and it is answered")
        if not done:
            errs.append("the sample book has no answered question to test with")
    finally:
        shutil.rmtree(tmp)
    print(f"build {'ok' if not errs else 'FAILED'}   answer pages call an answered question answered, never open")
    return errs


def test_grid_lists_each_pair_once():
    """#212: an end-of-life action that changes a link into its thing has a ripple row too. grid.md listed that
    pair twice, once as 'end-of-life, link in' and once as 'touches', so its count of required pairs was high."""
    tmp, book, inv = copy_book()
    try:
        with open(os.path.join(book, "generated", "grid.md")) as f:
            rows = [md.split_row(ln) for ln in f.read().splitlines() if ln.startswith("| ") and not ln.startswith("| action ")]
    finally:
        shutil.rmtree(tmp)
    pairs = [(r[0], r[1]) for r in rows if len(r) > 1]
    twice = sorted({p for p in pairs if pairs.count(p) > 1})
    print(f"build {'ok' if pairs and not twice else 'FAILED'}   grid.md lists each action and link pair once")
    return [f"grid.md lists these pairs twice: {twice}"] if twice else ([] if pairs else ["grid.md has no pairs"])


def test_pipe_in_a_quote_is_named():
    """#216: a quote that holds a raw | splits its cell. K06 said only 'wrong number of cells'; it now names the pipe."""
    tmp, book, inv = copy_book()
    try:
        err = apply("pipe", book, inv, [(T + "00-about.md", 'app:server/tasks.py "Tasks live in one project."',
                                         'app:server/tasks.py "a | b"')])
        items = check.run(book, inv, build_check=False, only={"K06"})["K06"]["items"]
    finally:
        shutil.rmtree(tmp)
    ok = not err and any("quoted source holds a |" in i for i in items)
    print(f"pipe  {'ok' if ok else 'FAILED'}   K06 names the raw | inside a quote")
    return [] if ok else [f"K06 does not name the raw | inside a quote: {err or items}"]


def test_r34_reads_the_deployed_definition():
    """#218: R34 read deployedVersion, a count of deployments, as the deployed definition. An export whose
    deploymentState.workflowVersion equals its version is not ahead, whatever deployedVersion says.
    deployedVersion 1 is below version 3, so the old reading reports this export as ahead."""
    tmp, book, inv = copy_book()
    try:
        err = apply("R34", book, inv, [(T + "remind.md", 'app:server/reminders.py "sent"',
                                        'app:server/reminder_job.json "store.mark_reminded"'),
                                       ("../sample-src/server/reminder_job.json",
                                        '"deployedVersion": 7,\n  "deploymentState": {"workflowVersion": 2}',
                                        '"deployedVersion": 1,\n  "deploymentState": {"workflowVersion": 3}')])
        items = check.run(book, inv, build_check=False, only={"R34"})["R34"]["items"]
    finally:
        shutil.rmtree(tmp)
    ok = not err and not items
    print(f"R34   {'ok' if ok else 'FAILED'}   deployedVersion 1 is a count; workflowVersion 3 = version 3 is not ahead")
    return [] if ok else [f"R34 on an export that is not ahead: {err or items}"]


# #218: a thing no link joins to the label: its `name` column is a number, the label's is text
REPORT_PAGE = ("NEW:part-3-reports/report/00-about.md",
               "---\nid: report\nkind: thing\ntitle: Report\nstatus: draft\n---\n\n# Report\n\n## 2. Fields\n"
               "| id | name | stored as | type | required | personal | holds ids of | meaning | source |\n"
               "|---|---|---|---|---|---|---|---|---|\n"
               "| report.f.name | name | `name` | number | yes | no | n/a: not an id | the report's number | "
               "app:server/tasks.py \"title\" |\n", None)


def test_unlinked_things_share_a_column_name():
    """#218: K62 read a shared column name as one stored value. Two things no link joins hold 2 values that
    happen to share a name: K62 lets them differ. Once a link joins them, K62 asks them to agree."""
    errs = []
    for name, faults, want in [("no link joins report and label", [REPORT_PAGE], 0),
                               ("a link joins report and label",
                                [REPORT_PAGE, (L + "00-about.md", "| label.f.color | color |",
                                               "| label.f.color | color |")], None)]:
        tmp, book, inv = copy_book()
        try:
            err = apply("K62", book, inv, faults)
            if want is None:   # join them: the report stores a label id
                with open(os.path.join(book, "part-3-reports/report/00-about.md"), "a") as f:
                    f.write("\n## 6. Links it stores\n| id | to | stored at | how many | enforced by | depends on | "
                            "if target deleted | if target archived | if target merged | if holder copied | source |\n"
                            "|---|---|---|---|---|---|---|---|---|---|---|\n| report.l.label | label | `label_id` | one | "
                            "nothing | id only | keep | keep | keep | keep | app:server/tasks.py \"title\" |\n")
            items = check.run(book, inv, build_check=False, only={"K62"})["K62"]["items"]
        finally:
            shutil.rmtree(tmp)
        got = [i for i in items if "`name`" in i]
        ok = not err and (not got if want == 0 else bool(got))
        print(f"K62   {'ok' if ok else 'FAILED'}   {name}: {'passes' if want == 0 else 'blocks'}")
        if not ok:
            errs.append(f"K62 {name}: {err or got}")
    return errs


def test_quote_into_an_older_saved_version_is_moved():
    """#218: a re-export raised a file's version number (sweep_1.json -> sweep_2.json), and K24 called every quote
    into the old file stale. It names the newest saved version and the script that moves the quotes."""
    tmp, book, inv = copy_book()
    try:
        err = apply("K24", book, inv, [("NEW:../sample-src/server/sweep_2.json", '{"code": "store.mark_reminded"}\n', None),
                                       (T + "remind.md", 'app:server/reminders.py "sent"',
                                        'app:server/sweep_1.json "store.mark_reminded"')])
        items = check.run(book, inv, build_check=False, only={"K24"})["K24"]["items"]
    finally:
        shutil.rmtree(tmp)
    ok = not err and any("moved to app:server/sweep_2.json" in i for i in items)
    print(f"K24   {'ok' if ok else 'FAILED'}   a quote into sweep_1.json, when only sweep_2.json is saved, is reported moved")
    return [] if ok else [f"K24 does not say the quote moved: {err or items}"]


def test_r50_lists_rows_whose_source_changed():
    """#203: a refresh moved quotes into a newer file. Every row that quotes it is listed, biggest change first,
    until it is marked read. A row whose source did not change is never listed."""
    errs = []
    tmp, book, inv = copy_book()
    try:
        work = book + "-work"
        os.makedirs(work, exist_ok=True)
        changes = {"changes": {"app:server/reminders.py": {"was": "app:server/reminders_old.py", "lines_changed": 3},
                               "app:server/projects.py": {"was": "app:server/projects_old.py", "lines_changed": 40}},
                   "read": [{"row": "task.c.can-remind", "source": "app:server/reminders.py"}]}
        with open(os.path.join(work, "source-changes.json"), "w") as f:
            json.dump(changes, f)
        items = check.run(book, inv, build_check=False, only={"R50"})["R50"]["items"]
        rows = [i.split()[0] for i in items]
        if "task.r.reminder-to-assignee" not in rows:
            errs.append(f"R50 does not list a rule quoting a changed source: {items[:3]}")
        if "task.c.can-remind" in rows:
            errs.append("R50 lists a row already marked read")
        if any("server/tasks.py" in i for i in items):
            errs.append("R50 lists a row whose source did not change")
        if not items or "app:server/projects.py" not in items[0]:
            errs.append(f"R50 does not put the biggest change first: {items[:2]}")
        print(f"R50   {'listed' if not errs else 'MISSED'}   rows quoting a changed source, biggest first, read ones left out")
    finally:
        shutil.rmtree(tmp)
    return errs


def test_replaced_decision_needs_no_rows():
    """#215: a decision a newer one replaces keeps no rows of its own. D2 blocked --done on it for ever, and R16
    listed it; both skip it now."""
    tmp, book, inv = copy_book()
    try:
        err = apply("replaced", book, inv, [DEC_REPLACES, RULE_TO_NEW,
                                            (DEC_PATH, "changes: [task.remind.r.send-once]", "changes: []")])
        build.build(book)
        res = check.run(book, inv, build_check=False, done=True, only={"D2", "R16"})
    finally:
        shutil.rmtree(tmp)
    got = res["D2"]["items"] + res["R16"]["items"]
    ok = not err and not got
    print(f"D2    {'ok' if ok else 'FAILED'}   a replaced decision with no rows of its own passes D2 and R16")
    return [] if ok else [f"a replaced decision: {err or got}"]


def test_r01_reads_the_proofs_page():
    """#286: a rule is proved by a row of proofs.md, never by a key of its own block. R01 read the rule block's
    `proofs: []`, which nothing fills, so it listed every rule, proved or not, and a decided rule with no proof row
    looked like every other one."""
    tmp, book, inv = copy_book()
    try:
        build.build(book)
        got = check.run(book, inv, build_check=False, only={"R01"})["R01"]["items"]
    finally:
        shutil.rmtree(tmp)
    errs = []
    if "task.remind.r.send-once" in got:
        errs.append("R01 lists task.remind.r.send-once, which proof.remind-once proves")
    if "task.complete.r.cancel-reminder" not in got:
        errs.append("R01 does not list task.complete.r.cancel-reminder, which no proof row proves")
    print(f"R01   {'ok' if not errs else 'FAILED'}   R01 lists the rules no proofs.md row proves, and only those")
    return errs


def test_cases_table_and_code_agree():
    """#265: CASES.md is the one list of case kinds. A kind asked always needs only its row there; a kind asked on a
    condition needs code too. parse.py refuses to load when the table names a condition no code reads."""
    errs = []
    if parse_py.cases_disagree(parse_py.CASES):
        errs.append(f"CASES.md and parse.py disagree on {parse_py.cases_disagree(parse_py.CASES)}")
    planted = parse_py.CASES + [("undo-window", "action", "it can be undone", "K26")]
    if parse_py.cases_disagree(planted) != ["undo-window (K26)"]:
        errs.append(f"a kind asked on a condition with no code: {parse_py.cases_disagree(planted)}")
    moved = [(c, of, when, "K77" if c == "read-cap" else chk) for c, of, when, chk in parse_py.CASES]
    if parse_py.cases_disagree(moved) != ["read-cap (K82)"]:
        errs.append(f"a kind whose row names another check than its code: {parse_py.cases_disagree(moved)}")
    print(f"cases {'ok' if not errs else 'FAILED'}   CASES.md and the code that asks each kind agree")
    return errs


def test_narrow_page_with_no_id():
    """A fault whose text names an out-of-scope page but no id (a prose source fault:
    "<page>:<line> : quote not in ...") is dropped from a narrow run; one on an in-scope page is kept,
    and one that names neither a page nor an id is kept."""
    files = {"part-1-work/task/remind.md": "", "part-1-work/label/00-about.md": ""}
    scope = {"part-1-work/task/remind.md"}
    other = "part-1-work/label/00-about.md:12 : quote not in fe:x.ts: words"
    mine = "part-1-work/task/remind.md:3 : quote not in fe:x.ts: words"
    errs = []
    if check.in_scope_item(other, scope, {}, files):
        errs.append("narrow run keeps a no-id fault from an out-of-scope page")
    if not check.in_scope_item(mine, scope, {}, files):
        errs.append("narrow run drops a no-id fault on the changed page")
    if not check.in_scope_item("check-crashed: KeyError: x", scope, {}, files):
        errs.append("narrow run drops a fault it cannot place")
    print(f"narrow {'ok' if not errs else 'FAILED'}   a no-id fault on an untouched page is dropped")
    return errs


def test_narrow_code_change():
    """The planted test for #799: a change to a quoted code line alone, with no page changed, must fail
    the narrow run (--changed-since), because the page that quotes that file is in scope. Before the
    fix, --changed-since listed only book pages, so a code-only change narrowed to nothing and passed."""
    tmp, book, inv = copy_book()
    try:
        repo = os.path.dirname(book)
        git = ["git", "-c", "user.name=t", "-c", "user.email=t@t", "-C", repo]
        subprocess.run(git + ["init", "-q"], check=True)
        subprocess.run(git + ["add", "-A"], check=True)
        subprocess.run(git + ["commit", "-qm", "base"], check=True)
        code = os.path.join(repo, "sample-src", "web", "LabelAdmin.tsx")
        with open(code) as f:
            text = f.read()
        if "export function LabelAdmin" not in text:
            return ["LabelAdmin.tsx no longer holds the quoted line; pick another quote"]
        with open(code, "w") as f:
            f.write(text.replace("export function LabelAdmin", "export function LabelsAdmin"))
        errs = []
        if check.main([book, "--changed-since", "HEAD", "--only", "K24"]) != 1:
            errs.append("a code-only change that breaks a quote passed the --changed-since run")
        print(f"narrow {'ok' if not errs else 'FAILED'}   --changed-since fails a code-only change "
              "that breaks a quote")
        return errs
    finally:
        shutil.rmtree(tmp)


def test_known_faults():
    """A check listed in known-faults.json warns while its count is at or below the listed count. An unlisted
    check still blocks, and so does a listed check above its count. A full run that sees a listed check at 0
    takes it off the list, so it blocks for good. A list of items (the old shape) stops the run."""
    tmp, book, inv = copy_book()
    errs = []
    try:
        def edit(rel, old, new):
            path = os.path.join(book, rel)
            with open(path) as f:
                text = f.read()
            if old not in text:
                errs.append(f"known-faults test: {rel} no longer holds {old!r}")
            with open(path, "w") as f:
                f.write(text.replace(old, new, 1))

        def cli(*args):
            r = run_script([sys.executable, os.path.join(HERE, "check.py"), book, *args],
                               capture_output=True, text=True)
            return r.returncode, r.stdout + r.stderr

        (where, old, new), = FAULTS["K22"]
        edit(where, old, new)
        count = len(check.run(book, inv)["K22"]["items"])
        if cli()[0] != 1:
            errs.append("the planted K22 fault did not block before it was listed")
        if cli("--write-known", "K22")[0] != 0 or check.read_known(book) != {"K22": count}:
            errs.append(f"--write-known K22 did not list K22 with its count, {count}")
        code, out = cli()
        if code != 0 or f"K22 warn {count} " not in out:
            errs.append("PLANTED FAULT: a check listed in known-faults.json still blocked, or did not warn")

        (where2, old2, new2), = FAULTS["K05"]
        edit(where2, old2, new2)
        if cli()[0] != 1:
            errs.append("PLANTED FAULT: a fault of an unlisted check passed")
        edit(where2, new2, old2)

        second = (T + "complete.md", "rules: [task.complete.r.cancel-reminder]", "rules: []")
        edit(*second)
        if len(check.run(book, inv)["K22"]["items"]) <= count:
            errs.append("known-faults test: the second planted change no longer makes a second K22 fault")
        code, out = cli()
        if code != 1 or f"K22 block {len(check.run(book, inv)['K22']['items']) - count} " not in out:
            errs.append("PLANTED FAULT: a listed check above its listed count passed, or did not block on "
                        "the extra items only")
        if cli("--write-known", "K22")[0] != 1:
            errs.append("PLANTED FAULT: --write-known raised a listed count")
        edit(second[0], second[2], second[1])

        if cli("--changed", where, "--write-known", "K22")[0] != 2:
            errs.append("--write-known ran on a narrow run")
        edit(where, new, old)
        code, out = cli()
        if code != 0 or "K22" in check.read_known(book) or "K22 reached 0" not in out:
            errs.append("a full run that saw K22 at 0 did not take it off the list")
        edit(where, old, new)
        if cli()[0] != 1:
            errs.append("PLANTED FAULT: a check that reached 0 warned again instead of blocking")
        edit(where, new, old)

        # K88 became K89. A book that listed K88 forgets it, and lists K89 as any other new check, so it warns.
        check.save_known(book, {"K88": 3})
        code, out = cli()
        if code != 0 or "K88" in check.read_known(book):
            errs.append(f"a listed id check.py no longer runs stayed on the list, or blocked: {check.read_known(book)}")
        for floor_edit in FAULTS["K89"]:
            edit(*floor_edit)
        build.build(book)
        if cli()[0] != 1:
            errs.append("PLANTED FAULT: K89 did not block a target book before it was listed")
        count = len(check.run(book, inv)["K89"]["items"])
        code, out = cli("--write-known", "K89")
        if code != 0 or check.read_known(book) != {"K89": count} or f"K89 warn {count} " not in out:
            errs.append(f"--write-known K89 did not make K89 warn with its count, {count}: {check.read_known(book)}")

        with open(os.path.join(book, check.KNOWN_FILE), "w") as f:
            json.dump({"K22": ["an item"]}, f)
        code, out = cli()
        if code != 2 or "upgrade_book.py" not in out:
            errs.append("PLANTED FAULT: a known-faults.json that lists items (the old shape) did not stop the run")
        print(f"known  {'ok' if not errs else 'FAILED'}   a listed check warns until it reaches 0, never above its count")
        return errs
    finally:
        shutil.rmtree(tmp)


LABEL_Q = "default_if_no_answer: they stay as they are\ndoor: two-way\nlevel: edge\n"


def test_levels():
    """D1 counts a one-way door only at a level open for its feature (levels.py). The labels feature
    is at depth small, so its edge questions wait: an open edge door there does not block --done,
    and the same door blocks once labels opens edge (depth full) or the door is main."""
    errs = []
    door = [(L + "00-about.md", LABEL_Q, LABEL_Q.replace("two-way", "one-way")),
            (L + "00-about.md", "options: [they stay as they are; they are deleted with the project's work]",
             "options: [they stay as they are (recommended); they are deleted with the project's work]")]
    cases = [("edge door, labels at small: waits", door, False),
             ("edge door, labels at full: blocks", door + [("part-2-labels/feature-labels.md", "depth: small", "depth: full")], True),
             ("main door, labels at small: blocks", door + [(L + "00-about.md", "door: one-way\nlevel: edge\n", "door: one-way\nlevel: main\n")], True)]
    for name, faults, want in cases:
        tmp, book, inv = copy_book()
        try:
            err = apply("levels", book, inv, faults)
            if err:
                errs.append(err)
                continue
            d1 = check.run(book, inv, build_check=False, done=True)["D1"]["items"]
            got = any(i.startswith("q.label-scope-archived ") for i in d1)
            print(f"levels {'ok' if got == want else 'FAILED'}   {name}")
            if got != want:
                errs.append(f"levels: {name}: D1 = {d1}")
        finally:
            shutil.rmtree(tmp)
    return errs


def reached_by(B, rows):
    """(rules a ticket of these gap rows reaches, questions it waits on), as the ticket scripts ask levels.py."""
    import levels
    return levels.slice_rules(B, rows), levels.slice_waits_on(B, rows)


def test_ticket_rules():
    """levels.py: a missing-action row reaches its action's main rules (11 is too big, 10 is not, edge
    rules do not count), and a ticket waits only on a one-way question nobody answered that is open for its feature."""
    import levels
    errs = []
    action_row = [{"kind": "missing-action", "book_id": "task.remind"}]
    cap = levels.TICKET_RULES_CAP
    sized = [("10 main rules fit one ticket", extra_rules(cap - 2), False),
             ("11 main rules are too big", extra_rules(cap - 1), True),
             ("edge rules do not count", extra_rules(cap - 2) + extra_rules(5, "edge"), False)]
    for name, faults, too_big in sized:
        tmp, book, inv = copy_book()
        try:
            err = apply("rules", book, inv, faults)
            if err:
                errs.append(err)
                continue
            n = len(reached_by(parse(book), action_row)[0])
            r39 = check.run(book, inv, build_check=False)["R39"]["items"]
            ok = (n > cap) == too_big and bool(r39) == too_big
            print(f"rules {'ok' if ok else 'FAILED'}   {name} ({n} reached)")
            if not ok:
                errs.append(f"ticket rules: {name}: {n} reached, R39 = {r39}")
        finally:
            shutil.rmtree(tmp)

    Q = T + "remind.md"
    one_way = (Q, "door: two-way\nlevel: edge\n", "door: one-way\nlevel: main\n")
    answered = (Q, "status: open\nanswer: none", "status: answered\nanswer: try again")
    action = {"kind": "missing-action", "book_id": "task.remind"}
    rule = {"kind": "rule-differs", "book_id": "task.remind.r.mail-fails"}
    waits = [("a main one-way question that is open: the rule waits", [one_way], rule, True),
             ("the same question, reached through its action's missing-action row", [one_way], action, True),
             ("a two-way question does not wait", [(Q, "level: edge\n", "level: main\n")], rule, False),
             ("an edge one-way question on a feature at depth full waits", [(Q, "door: two-way\n", "door: one-way\n")], rule, True),
             ("an edge one-way question on a feature at depth small does not wait",
              [(L + "00-about.md", LABEL_Q, LABEL_Q.replace("two-way", "one-way"))],
              {"kind": "rule-differs", "book_id": "label.l.source"}, False),
             ("an answered one-way question does not wait", [one_way, answered], rule, False)]
    for name, faults, row, want in waits:
        tmp, book, inv = copy_book()
        try:
            err = apply("waits", book, inv, faults)
            if err:
                errs.append(err)
                continue
            got = reached_by(parse(book), [row])[1]
            print(f"waits {'ok' if bool(got) == want else 'FAILED'}   {name}")
            if bool(got) != want:
                errs.append(f"ticket waits: {name}: waits on {got}")
        finally:
            shutil.rmtree(tmp)
    return errs


def test_open_edge():
    """open_edge.py moves a feature from small to full in both places that hold its depth; the book
    still passes, and its edge questions are then open. levels.py says when to ask."""
    import open_edge
    import levels
    errs = []
    tmp, book, inv = copy_book()
    try:
        try:
            open_edge.open_edge(book, "feat.tasks")
            errs.append("open_edge: a feature already at depth full was not refused")
        except open_edge.Refused:
            pass
        written = open_edge.open_edge(book, "feat.labels")
        B = parse(book)
        if len(written) != 2 or B["pages"]["part-2-labels/feature-labels.md"].get("depth") != "full":
            errs.append(f"open_edge: did not write the page and features.md: {written}")
        with open(os.path.join(book, "part-0-front", "features.md")) as f:
            if "| feat.labels | Labels | part-2-labels | full |" not in f.read():
                errs.append("open_edge: the features.md row still says small")
        if not levels.is_open(B, B["questions"]["q.label-source"]):
            errs.append("open_edge: the labels edge question is still closed")
        res = check.run(book, inv, build_check=False)
        fired = [k for k, r in res.items() if r["blocking"] and r["items"]]
        if fired:
            errs.append(f"open_edge: the book no longer passes: {fired}")
    finally:
        shutil.rmtree(tmp)
    depths = {"feat.labels": "small", "feat.tasks": "full"}
    cases = [("main decided, nothing built yet: edge opens before any code", {}, ["feat.labels"]),
             ("a main question still open", {"feat.labels": 1}, []),
             ("only an edge question open", {"feat.tasks": 2}, ["feat.labels"]),
             ("planted: a feature already at full is never asked", {"feat.labels": 1, "feat.tasks": 0}, [])]
    for name, open_main, want in cases:
        got = levels.features_ready_for_edge(depths, open_main)
        print(f"edge  {'ok' if got == want else 'FAILED'}   {name}")
        if got != want:
            errs.append(f"features_ready_for_edge: {name}: {got}")
    got = levels.features_main_decided(depths, {"feat.labels": 1})
    if got != ["feat.tasks"]:
        errs.append(f"features_main_decided: a feature with an open main question is not decided: {got}")
    print(f"open_edge {'ok' if not errs else 'FAILED'}   small to full in both places, the book still passes")
    return errs


def test_only():
    """--only runs the check asked for, plus (DEPENDS) the check that fills the shared list it reads,
    so the result is the same as a full run, not an empty "no fault" because its other half never ran."""
    tmp, book, inv = copy_book()
    try:
        err = apply("only", book, inv, FAULTS["F1"])
        if err:
            return [err]
        full = check.run(book, inv, build_check=False)
        errs = []
        if not full["R07"]["items"]:
            errs.append("F1's planted fault was not planted (the full run lists nothing for R07)")
        # asking for R07 alone, without F1, must still fill `joins` (expand_only adds F1 for us)
        only_r07 = check.run(book, inv, build_check=False, only=check.expand_only({"R07"}))
        if sorted(only_r07["R07"]["items"]) != sorted(full["R07"]["items"]):
            errs.append(f"--only R07 (expanded) does not match the full run: "
                        f"only={only_r07['R07']['items']} full={full['R07']['items']}")
        if only_r07.get("K01", {}).get("skip_reason") != "not requested (--only)":
            errs.append(f"--only R07 should skip an unrelated check like K01: {only_r07.get('K01')}")
        # asking for R07 the naive way, with no dependency closure, must NOT match (it would silently
        # say "no fault" instead of the real answer): proves expand_only is doing real work, not a no-op
        naive = check.run(book, inv, build_check=False, only={"R07"})
        if naive["R07"]["items"]:
            errs.append(f"--only {{'R07'}} with no closure unexpectedly found something: {naive['R07']['items']}")
        print(f"only  {'ok' if not errs else 'FAILED'}   --only R07 pulls in F1 (DEPENDS) and matches the full run")
        return errs
    finally:
        shutil.rmtree(tmp)


def test_build_missing():
    """A ripple row names a rule no page defines: the build reports it and goes on; K03 counts it."""
    tmp, book, inv = copy_book()
    try:
        err = apply("build", book, inv, [(T + "create.md", "| an archived project refuses the new task | task.create.r.project-active |",
                                          "| an archived project refuses the new task | folder.delete.r.not-empty |")])
        if err:
            return [err]
        missing = []
        try:
            build.build(book, missing=missing)
        except Exception as e:
            return [f"build crashed on a missing rule id: {type(e).__name__}: {e}"]
        errs = []
        if ("folder.delete.r.not-empty", T + "create.md") not in missing:
            errs.append(f"build did not report the missing rule id: {missing}")
        with open(os.path.join(book, "answers", "task-create.md")) as f:
            if "`folder.delete.r.not-empty` · missing" not in f.read():
                errs.append("the answer page does not show the missing rule id")
        res = check.run(book, inv, build_check=False)
        if not any("folder.delete.r.not-empty" in i for i in res["K03"]["items"]):
            errs.append("K03 did not count the missing rule id")
        print(f"build {'ok' if not errs else 'FAILED'}   a missing rule id is reported, not a crash")
        return errs
    finally:
        shutil.rmtree(tmp)


def test_ids_in_cache_safe():
    """#756's cache: ids_in is called about 2.9M times in a full check run with only ~62k distinct
    inputs, so it is cached. A caller is free to mutate the list it gets back (one even builds
    `[x] + ids_in(v)`), so a call on the same text twice must not let the first call's mutation
    leak into the second. This fails if ids_in ever starts handing back the same list object twice."""
    text = "See task.create and label.delete~task.l.labels."
    first = ids_in(text)
    first.append("not-a-real-id")
    first[0] = "tampered"
    second = ids_in(text)
    errs = []
    if second != ["task.create", "label.delete~task.l.labels"]:
        errs.append(f"ids_in cache leaked a mutation: second call returned {second}")
    print(f"cache {'ok' if not errs else 'FAILED'}   mutating one ids_in() result does not change the next call")
    return errs


def main():
    errs = test_self_tests()
    errs += test_templates()
    errs += test_known_faults()
    errs += test_number_reader()
    clean_errs, clean = test_clean()
    errs += clean_errs
    blocking = [k for k, r in clean.items() if r["blocking"]]
    missing = [k for k in blocking if k not in FAULTS]
    if missing:
        errs.append(f"no planted fault for blocking checks {missing}")
    # the clean book is not done (it keeps one open one-way door), so a done check must rise above this count
    done_base, _ = plant("done", [DONE])
    for cid, faults in FAULTS.items():
        counts, err = plant(cid, faults)
        if err:
            errs.append(err)
            print(f"{cid:5} NOT PLANTED")
            continue
        fired = sorted(k for k, v in counts.items() if v and not (DONE in faults and v <= done_base.get(k, 0)))
        ok = counts.get(cid, 0) > (done_base.get(cid, 0) if DONE in faults else 0)
        print(f"{cid:5} {'fired' if ok else 'MISSED'}   (also fired: {', '.join(k for k in fired if k != cid) or 'none'})")
        if not ok:
            errs.append(f"{cid} did not fire on its planted fault")
    for cid, name, faults in EXTRA_FAULTS:
        counts, err = plant(cid, faults)
        if err:
            errs.append(err)
            print(f"{cid:5} NOT PLANTED   {name}")
            continue
        ok = counts.get(cid, 0) > (done_base.get(cid, 0) if DONE in faults else 0)
        print(f"{cid:5} {'fired' if ok else 'MISSED'}   {name}")
        if not ok:
            errs.append(f"{cid} did not fire on: {name}")
    errs += test_reports(clean)
    errs += test_called_reads()
    errs += test_passes()
    errs += test_reference_book()
    errs += test_build_missing()
    errs += test_narrow()
    errs += test_narrow_page_with_no_id()
    errs += test_show_every_blocking_item()
    errs += test_replaced_decision_needs_no_rows()
    errs += test_r50_lists_rows_whose_source_changed()
    errs += test_r01_reads_the_proofs_page()
    errs += test_cases_table_and_code_agree()
    errs += test_quote_into_an_older_saved_version_is_moved()
    errs += test_unlinked_things_share_a_column_name()
    errs += test_r34_reads_the_deployed_definition()
    errs += test_pipe_in_a_quote_is_named()
    errs += test_answer_pages_never_call_an_answered_question_open()
    errs += test_grid_lists_each_pair_once()
    errs += test_narrow_code_change()
    errs += test_only()
    errs += test_levels()
    errs += test_ticket_rules()
    errs += test_open_edge()
    errs += test_ids_in_cache_safe()
    print()
    if errs:
        print("FAILED")
        for e in errs:
            print(" -", e)
        return 1
    print(f"ok: clean sample book passes; {len(FAULTS) + len(EXTRA_FAULTS)} planted faults, each fired its check; "
          f"{len(REPORT_FAULTS)} report cases listed; {len(PASSES)} accepted changes pass; "
          f"a missing rule id does not stop the build; templates match the checks")
    return 0


if __name__ == "__main__":
    sys.exit(main())
