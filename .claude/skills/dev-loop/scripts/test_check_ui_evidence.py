#!/usr/bin/env python3
"""Planted faults for check_ui_evidence.py, on the Taskboard sample app. Run: python3 test_check_ui_evidence.py"""
import contextlib
import io
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_ui_evidence  # noqa: E402

HEAD = "| id | rule | address | input | expected | message | branch |\n|---|---|---|---|---|---|---|\n"
IMPORT_ROWS = (
    "| ui.1 | widget.import.r.result | /widgets/import | a file of 3 good rows | 3 widgets added | import result | all ok |\n"
    "| ui.2 | widget.import.r.result | /widgets/import | 2 good rows, 1 with no name | 2 widgets added. Not added: row 3 (Name is empty) | import result | some failed |\n"
    "| ui.3 | widget.import.r.result | /widgets/import | 3 rows that all exist already | No widgets added. 3 widgets updated | import result | all failed |\n"
)
EVIDENCE_HEAD = "| row | address | expected | seen | result | attachment |\n|---|---|---|---|---|---|\n"
EVIDENCE = (
    "| ui.1 | http://localhost:5173/widgets/import | 3 widgets added | 3 widgets added | pass | atlas:1 |\n"
    "| ui.2 | http://localhost:5173/widgets/import | ... | 2 widgets added. Not added: row 3 (Name is empty) | pass | atlas:2 |\n"
    "| ui.3 | http://localhost:5173/widgets/import | ... | No widgets added. 3 widgets updated | pass | atlas:3 |\n"
)


def run(rows=None, evidence=None, *extra):
    d = tempfile.mkdtemp()
    if rows is not None:
        open(os.path.join(d, "screen-rows.md"), "w").write("## Screen rows\n\n" + rows)
    if evidence is not None:
        open(os.path.join(d, "evidence.md"), "w").write("## Screen\n\n" + evidence)
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        code = check_ui_evidence.main(["--slice-dir", d, *extra])
    return code, out.getvalue()


code, out = run(HEAD + IMPORT_ROWS, EVIDENCE_HEAD + EVIDENCE)
assert code == 0, out
print("ok    three runs of a built message, each from an address with its text recorded, pass")

code, out = run(HEAD + IMPORT_ROWS.splitlines(True)[0], EVIDENCE_HEAD + EVIDENCE.splitlines(True)[0])
assert code == 1 and "'some failed'" in out and "'all failed'" in out, out
print("ok    planted: a built message run only where every item works is refused, naming both missing runs")

code, out = run(HEAD + "| ui.4 | widget.list.r.empty | the widget list | no widgets | No widgets yet | | |\n", None, "--rows-only")
assert code == 1 and "ui.4: no start address" in out, out
print("ok    planted: a screen row with no start address is refused before the build")

code, out = run(HEAD + "| ui.4 | widget.list.r.empty | /widgets | no widgets | No widgets yet | | |\n", None, "--rows-only")
assert code == 0, out
print("ok    the same row with an address passes before the build")

no_seen = EVIDENCE.replace("| 3 widgets added | 3 widgets added | pass", "| 3 widgets added |  | pass")
code, out = run(HEAD + IMPORT_ROWS, EVIDENCE_HEAD + no_seen)
assert code == 1 and "ui.1: evidence.md records no text the screen showed" in out, out
print("ok    planted: a pass with no text seen on the screen is refused")

no_address = EVIDENCE.replace("| ui.3 | http://localhost:5173/widgets/import |", "| ui.3 | |")
code, out = run(HEAD + IMPORT_ROWS, EVIDENCE_HEAD + no_address)
assert code == 1 and "ui.3: evidence.md records no address" in out, out
print("ok    planted: a run with no start address recorded is refused")

wrong_text = EVIDENCE.replace("| No widgets added. 3 widgets updated | pass", "| Nobody was added | pass")
code, out = run(HEAD + IMPORT_ROWS, EVIDENCE_HEAD + wrong_text)
assert code == 1 and "ui.3: recorded pass, but the text seen does not hold the expected text" in out, out
print("ok    planted: a pass whose seen text is not the expected text is refused")

code, out = run(HEAD + IMPORT_ROWS, EVIDENCE_HEAD + EVIDENCE.splitlines(True)[0])
assert code == 1 and "ui.2: no run in evidence.md" in out, out
print("ok    planted: a screen row with no run in evidence.md is refused")

code, out = run(None, None)
assert code == 1 and "no screen-rows.md" in out, out
print("ok    planted: a screen change with no screen rows is refused")

print("all check_ui_evidence tests passed")
