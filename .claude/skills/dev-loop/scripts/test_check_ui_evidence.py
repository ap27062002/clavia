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
EVIDENCE_HEAD = "| row | address | expected | seen | result | attachment |\n|---|---|---|---|---|---|\n"
GOOD_RUN = "| proof.untag | http://localhost:5173/labels | no Urgent tag | the board shows T1 and T2 with no Urgent tag | pass | atlas:1 |\n"


def run(rows, evidence=None, *extra):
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
        open(os.path.join(sdir, "evidence.md"), "w").write("## Screen\n\n" + evidence)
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

print("all check_ui_evidence tests passed")
