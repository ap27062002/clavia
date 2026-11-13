#!/usr/bin/env python3
"""Planted faults for check_ui_evidence.py, on the Taskboard sample book. Run: python3 test_check_ui_evidence.py

The slice's rows come from the book's proofs page (prove's slice_proofs); evidence.md is keyed by proof id."""
import contextlib
import io
import os
import shutil
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import check_ui_evidence  # noqa: E402

SAMPLE_BOOK = os.path.join(os.path.dirname(os.path.dirname(HERE)), "write-prd", "book", "scripts", "fixtures", "sample-book")
ROW = ('| {pid} | {proves} | "tasks T1 and T2 carry Urgent" | "actor.member Ben opens screen.label-admin and presses Delete on Urgent" | '
       '"{expected}" | {oracle} | {status} | not run | none yet | n/a: written from the book |')
SCREEN = ROW.format(pid="proof.untag", proves="label.delete.r.untag", status="agreed", oracle="screen, stored",
                    expected="screen: the board shows T1 and T2 with no Urgent tag; stored: 0 task rows name Urgent; fail if: T3 loses Later")
STORED = ROW.format(pid="proof.untag-stored", proves="label.delete.r.untag", status="agreed", oracle="stored",
                    expected="stored: 0 task rows name Urgent; fail if: T3 loses Later")
EVIDENCE_HEAD = "| row | address | expected | seen | backend call | result | attachment |\n|---|---|---|---|---|---|---|\n"
GOOD_RUN = ("| proof.untag | http://localhost:5173/labels | no Urgent tag | the board shows T1 and T2 with no Urgent tag | "
            "GET /api/labels 200 | pass | atlas:1 |\n")
OLD_HEAD = "| row | address | expected | seen | result | attachment |\n|---|---|---|---|---|---|\n"
OLD_RUN = GOOD_RUN.replace("GET /api/labels 200 | ", "")
STATE_HEAD = "\n## States\n\n| state | what | first | second | seen | result |\n|---|---|---|---|---|---|\n"
NO_SELECTOR = "| selector | none: the labels page has no switcher | - | - | - | - |\n"
NO_FIRST_USE = "| first use | none: the change reads no key that can be empty | - | - | - | - |\n"
SWITCHED = "| selector | board switcher | Home board | Work board | the list held only Work labels after the switch | pass |\n"
NEVER_SWITCHED = "| selector | board switcher | Home board | - | the list held Home labels | pass |\n"
SAME_VALUE = "| selector | board switcher | Home board | home board | the list held Home labels | pass |\n"
FIRST_COMMENT = "| first use | task id in the cancel guard | first comment, no id yet | second comment, id set | both comments saved | pass |\n"
LATER_ONLY = "| first use | task id in the cancel guard | - | second comment, id set | the second comment saved | pass |\n"


def run(rows, evidence=None, *extra, states=NO_SELECTOR + NO_FIRST_USE):
    root = tempfile.mkdtemp(prefix="ui-evidence-test-")
    book = os.path.join(root, "book")
    shutil.copytree(SAMPLE_BOOK, book)
    page = os.path.join(book, "proofs.md")
    head, sep, tail = open(page).read().partition("\n## Screen states")
    open(page, "w").write(head.rstrip("\n") + "\n" + "\n".join(rows) + "\n" + sep + tail)
    sdir = os.path.join(root, "work", "slices", "slice.label-delete")
    os.makedirs(sdir)
    open(os.path.join(sdir, "chg.md"), "w").write(
        "---\nslice: slice.label-delete\n---\n```change\nid: chg.2026-11-03.label-delete\n"
        "added: []\nchanged: [label.delete.r.untag]\nremoved: []\ndecisions: []\n```\n")
    if evidence is not None:
        open(os.path.join(sdir, "evidence.md"), "w").write("## Screen\n\n" + evidence + (STATE_HEAD + states if states else ""))
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = check_ui_evidence.main(["--book", book, "--slice-dir", sdir, *extra])
    return code, out.getvalue()


code, out = run([SCREEN, STORED], EVIDENCE_HEAD + GOOD_RUN)
assert code == 0, out
print("ok    a screen row with a run that has an address and the screen text passes; a stored row needs no run here")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("http://localhost:5173/labels", ""))
assert code == 1 and "proof.untag: evidence.md records no address" in out, out
print("ok    planted: a run with no start address is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("http://localhost:5173/labels", "/labels"))
assert code == 0, out
print("ok    a /path is an address too")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("the board shows T1 and T2 with no Urgent tag", "Urgent still shows on T1"))
assert code == 1 and "proof.untag: recorded pass, but the text seen does not hold the screen: part" in out, out
print("ok    planted: a pass whose seen text is not the screen: part is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("the board shows T1 and T2 with no Urgent tag",
                                                           "Urgent still shows on T1").replace("| pass |", "| fail |"))
assert code == 0, out
print("ok    a fail may show other text")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("the board shows T1 and T2 with no Urgent tag", ""))
assert code == 1 and "proof.untag: evidence.md records no text the screen showed" in out, out
print("ok    planted: a run with no text seen is refused")

code, out = run([SCREEN], EVIDENCE_HEAD)
assert code == 1 and "proof.untag: no run in evidence.md" in out, out
print("ok    planted: a screen row with no run is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("proof.untag", "ui.1"))
assert code == 1 and "proof.untag: no run in evidence.md" in out, out
print("ok    planted: a run keyed by an old screen-row id, not the proof id, does not count")

code, out = run([SCREEN], None)
assert code == 1 and "no evidence.md" in out, out
print("ok    planted: a screen change with no evidence.md is refused")

code, out = run([SCREEN, ROW.format(pid="proof.untag-more", proves="label.delete.r.untag", status="draft", oracle="screen",
                                    expected="screen: x; fail if: y")], EVIDENCE_HEAD + GOOD_RUN)
assert code == 1 and "proof.untag-more: not agreed yet" in out, out
print("ok    planted: a draft row of the slice means the ticket waits for the proofs step")

code, out = run([], None, "--before-build")
assert code == 1 and "label.delete.r.untag: no agreed row proves it" in out, out
print("ok    planted: a rule with no agreed row stops the ticket before the build")

code, out = run([STORED], EVIDENCE_HEAD + GOOD_RUN)
assert code == 1 and "no agreed row with a screen: part" in out, out
print("ok    planted: a screen check over rows that have no screen: part is refused, not passed with nothing checked")

code, out = run([STORED], None, "--before-build")
assert code == 0, out
print("ok    before the build, agreed rows pass for a ticket with no screen, and no evidence.md is needed")

# #125: a page has a switcher, and a read wired to a fixed value passes every run that never moves it.
code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=None)
assert code == 1 and "selector: evidence.md's state table has no row" in out and "first use: evidence.md's state table has no row" in out, out
print("ok    planted: evidence with no state table fails, naming both states")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NEVER_SWITCHED + NO_FIRST_USE)
assert code == 1 and "selector board switcher: only one run recorded; switch it" in out, out
print("ok    planted: a page with a switcher, tested on one value, fails")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=SAME_VALUE + NO_FIRST_USE)
assert code == 1 and "selector board switcher: only one run recorded" in out, out
print("ok    planted: the same value written twice is not a switch")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=SWITCHED + NO_FIRST_USE)
assert code == 0, out
print("ok    a switcher moved to a second value and checked again passes")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=SWITCHED.replace("| pass |", "| fail |") + NO_FIRST_USE)
assert code == 1 and "selector board switcher: did not pass" in out, out
print("ok    planted: a read that did not follow the switch fails the check")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=SWITCHED.replace("the list held only Work labels after the switch", "") + NO_FIRST_USE)
assert code == 1 and "selector board switcher: evidence.md records nothing seen" in out, out
print("ok    planted: a switch with no text seen fails")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states="| selector | none: | - | - | - | - |\n" + NO_FIRST_USE)
assert code == 1 and "selector: `none:` needs its reason" in out, out
print("ok    planted: `none:` with no reason fails")

# #111: a guard that needs a non-empty id, tested only on a later message, never met the first one.
code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NO_SELECTOR + LATER_ONLY)
assert code == 1 and "first use task id in the cancel guard: only one run recorded; run it once before the key exists" in out, out
print("ok    planted: a guard on an id, tested only on a later message, is reported as missing its first case")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NO_SELECTOR + FIRST_COMMENT.replace("first comment, no id yet", "none"))
assert code == 0, out
print("ok    planted: `none` in first is a run (the key has no value yet), not a missing one")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NO_SELECTOR + FIRST_COMMENT.replace("first comment, no id yet", "none").replace("second comment, id set", "None"))
assert code == 1 and "only one run recorded" in out, out
print("ok    planted: `none` in both is one run")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NO_SELECTOR + FIRST_COMMENT.replace("both comments saved", "none"))
assert code == 1 and "records nothing seen" in out, out
print("ok    planted: `none` in seen is still nothing seen")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, states=NO_SELECTOR + FIRST_COMMENT)
assert code == 0, out
print("ok    a guard run once before the key exists and once after passes")

code, out = run([SCREEN], OLD_HEAD + OLD_RUN, "--done", states=None)
assert code == 0 and "no state table" in out and "no backend call column" in out, out
print("ok    planted: the re-check of a ticket that closed before the state table passes, and says so")

code, out = run([SCREEN], OLD_HEAD + OLD_RUN.replace("http://localhost:5173/labels", ""), "--done", states=None)
assert code == 1 and "records no address" in out, out
print("ok    the re-check still checks the rest of the old evidence")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN, "--done", states="| selector | workspace | Europe | Europe | seen | pass |\n")
assert code == 1 and "only one run recorded" in out, out
print("ok    the re-check still checks a state table that is there")

# #249: the browser check could not start here. It ends blocked, never passed or skipped.
CANNOT_START = "| proof.untag | - | no Urgent tag | cannot start: the dev server refused the sign-in | - | blocked | none |\n"
code, out = run([SCREEN], EVIDENCE_HEAD + CANNOT_START)
assert code == 3 and "BLOCKED proof.untag: the browser check could not run: cannot start" in out and "Dev Blocked" in out, out
print("ok    planted: a screen row whose browser check cannot start ends blocked (exit 3), with its reason")

code, out = run([SCREEN], EVIDENCE_HEAD + CANNOT_START.replace("| blocked |", "| skipped |").replace("| - |", "| /labels |"))
assert code == 1 and "result 'skipped' is not pass, fail or blocked" in out, out
print("ok    planted: a browser check written down as skipped is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + CANNOT_START.replace("cannot start: the dev server refused the sign-in", ""))
assert code == 3 and "does not say why" in out, out
print("ok    planted: a blocked row with no reason is still blocked, and says the reason is missing")

# #164: Taskboard's dev server started with a mock switch on its command line (VITE_MOCK_CALLABLES=1 npx vite).
# No env file shows it, and the mock makes no call to the backend. The board still showed its controls, so
# the run passed while the live app hid one. Only a live run has a backend call to copy.
MOCK_RUN = GOOD_RUN.replace("GET /api/labels 200", "-")
code, out = run([SCREEN], EVIDENCE_HEAD + MOCK_RUN)
assert code == 1 and "proof.untag: recorded pass, but `backend call` shows no call to the backend" in out, out
print("ok    planted: a pass on mock data, which makes no backend call, is refused")

code, out = run([SCREEN], OLD_HEAD + OLD_RUN)
assert code == 1 and "evidence.md uses the old screen table with no `backend call` column; re-run the browser check" in out, out
assert "mock" not in out, out
print("ok    planted: the old screen table with no backend call column is refused, and says so, not mock data")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", "the board loaded"))
assert code == 1 and "is not a method and a URL or /path" in out, out
print("ok    planted: a backend call told in words, not copied from the network list, is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", "GET http://localhost:5173/labels/ 200"))
assert code == 1 and "the page's own address" in out, out
print("ok    planted: the page's own load is not a backend call")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200",
                                                           "POST https://taskboard.uat.example.com/api/v1/labels/search 200"))
assert code == 0, out
print("ok    a call to the backend host, as a full URL, passes")

code, out = run([SCREEN], EVIDENCE_HEAD + MOCK_RUN.replace("the board shows T1 and T2 with no Urgent tag",
                                                           "Urgent still shows on T1").replace("| pass |", "| fail |"))
assert code == 0, out
print("ok    a fail needs no backend call")

# A row whose book expected part reads or writes no stored data (a theme switch) runs in the browser alone.
CLIENT = ROW.format(pid="proof.untag", proves="label.delete.r.untag", status="agreed", oracle="screen",
                    expected="screen: the board turns dark; fail if: the board stays light")
CLIENT_RUN = "| proof.untag | http://localhost:5173/labels | dark | the board turns dark | {call} | pass | atlas:1 |\n"
code, out = run([CLIENT], EVIDENCE_HEAD + CLIENT_RUN.format(call="-"))
assert code == 0, out
code, out = run([CLIENT], EVIDENCE_HEAD + CLIENT_RUN.format(call="none: client only"))
assert code == 0, out
print("ok    planted: a client-only pass needs no backend call; - or none: <reason> is fine")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", "none: client only"))
assert code == 1 and "reads or writes stored data" in out, out
print("ok    planted: none: is refused for a row that reads or writes stored data")

for failed in ("GET /api/labels 500", "POST /api/labels 403"):
    code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", failed))
    assert code == 1 and "failed" in out, (failed, out)
print("ok    planted: a call that failed (4xx or 5xx) is refused")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", "GET https://api.example.com/labels 200"))
assert code == 0, out
print("ok    planted: a call to the backend on another host, with the page's path, passes")

for call in ("WS wss://taskboard.example.com/socket 101", "WSS wss://taskboard.example.com/socket", "HEAD /api/labels 200"):
    code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", call))
    assert code == 0, (call, out)
print("ok    planted: a WebSocket and a HEAD call are backend calls")

code, out = run([SCREEN], EVIDENCE_HEAD + GOOD_RUN.replace("GET /api/labels 200", "OPTIONS /api/labels 204"))
assert code == 1 and "OPTIONS" in out and "preflight" in out, out
print("ok    planted: OPTIONS alone is refused, and the message says why")

print("all check_ui_evidence tests passed")
